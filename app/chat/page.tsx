"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

const CHARACTERS = {
	千利休: {
		icon: "🍵",
		greeting:
			"ようこそ堺へお越しくださいました。私、千利休と申します。どうぞお茶でも召し上がりながら、何なりとお尋ねくだされ。",
		suggestions: [
			"🍵 美味しいお茶や和菓子が楽しめる場所は？",
			"🏯 千利休屋敷跡や椿の井戸について教えてください",
			"✨ 利休様が考える「おもてなし」の心とは？",
		],
	},
	与謝野晶子: {
		icon: "✒️",
		greeting:
			"まあ、ようこそ堺の街へいらっしゃいました。私は与謝野晶子。美しい風と歴史が息づくこの街を、ご一緒に巡りましょうね。",
		suggestions: [
			"🍡 晶子さんが好きな堺の甘いお菓子を教えて！",
			"📸 写真映えするおすすめスポットを教えて！",
			"🌸 歌を詠みたくなるような美しい風景はどこ？",
		],
	},
	イルカ: {
		icon: "🐬",
		greeting:
			"キュイ〜！堺へようこそイル！ぼくはドルフィンドームのイルカだよ。自転車に乗って、海辺や古墳へ一緒に冒険に出かけよう！",
		suggestions: [
			"🐬 ドルフィンドームってどんな場所イル？",
			"🍦 サイクリングの途中で食べられるおやつはある？",
			"🚲 自転車で巡るおすすめの観光コースは？",
		],
	},
} as const;

type CharacterName = keyof typeof CHARACTERS;
type ChatMessage = { role: "user" | "assistant"; content: string };

type ConversationStore = Record<CharacterName, ChatMessage[]>;

const CHAT_STORAGE_KEY = "sakai-tourism-chat-v1";

const createInitialConversations = (): ConversationStore => ({
	千利休: [{ role: "assistant", content: CHARACTERS["千利休"].greeting }],
	与謝野晶子: [{ role: "assistant", content: CHARACTERS["与謝野晶子"].greeting }],
	イルカ: [{ role: "assistant", content: CHARACTERS["イルカ"].greeting }],
});

export default function ChatPage() {
	const [character, setCharacter] = useState<CharacterName>(() => {
		if (typeof window === "undefined") return "千利休";
		const queryCharacter = new URLSearchParams(window.location.search).get("character");
		return queryCharacter && queryCharacter in CHARACTERS
			? queryCharacter as CharacterName
			: "千利休";
	});
	const [conversations, setConversations] = useState<ConversationStore>(
		createInitialConversations,
	);
	const [hydrated, setHydrated] = useState(false);
	const messages = conversations[character];
	const [input, setInput] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [listening, setListening] = useState(false);
	const [speakingKey, setSpeakingKey] = useState<string | null>(null);
	const bottomRef = useRef<HTMLDivElement>(null);
	const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
	const voiceBaseInputRef = useRef("");
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const audioUrlRef = useRef<string | null>(null);

	const scrollToBottom = () => {
		window.requestAnimationFrame(() => {
			bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
		});
	};

	const changeCharacter = (name: CharacterName) => {
		stopSpeech();
		setCharacter(name);
		setError("");
	};

	const sendMessage = async (text: string) => {
		const content = text.trim();
		if (!content || loading) return;

		const nextMessages: ChatMessage[] = [...messages, { role: "user", content }];
		setConversations((prev) => ({ ...prev, [character]: nextMessages }));
		scrollToBottom();

		setInput("");
		setLoading(true);
		setError("");

		try {
			const response = await fetch("/api/chat", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ character, messages: nextMessages }),
			});
			const data = (await response.json()) as { reply?: string; error?: string };

			if (!response.ok) {
				throw new Error(data.error || "チャットを取得できませんでした。");
			}
			if (!data.reply) {
				throw new Error("AIから返信がありませんでした。");
			}

			setConversations((current) => ({
				...current,
				[character]: [
					...current[character],
					{ role: "assistant", content: data.reply as string },
				],
			}));
			void playSpeech(data.reply, `${character}-${nextMessages.length}`);
			scrollToBottom();
		} catch (caughtError) {
			setError(
				caughtError instanceof Error
					? caughtError.message
					: "通信エラーが発生しました。",
			);
		} finally {
			setLoading(false);
		}
	};

	const submit = (event: FormEvent) => {
		event.preventDefault();
		void sendMessage(input);
	};

	const stopListening = () => {
		recognitionRef.current?.stop();
	};

	const startListening = () => {
		if (loading || listening) {
			stopListening();
			return;
		}

		const Recognition =
			window.SpeechRecognition || window.webkitSpeechRecognition;

		if (!Recognition) {
			setError("このブラウザは音声入力に対応していません。ChromeまたはSafariをご利用ください。");
			return;
		}

		const recognition = new Recognition();
		recognition.continuous = false;
		recognition.interimResults = true;
		recognition.lang = "ja-JP";
		voiceBaseInputRef.current = input;

		recognition.onresult = (event) => {
			let finalText = "";
			let interimText = "";

			for (let index = event.resultIndex; index < event.results.length; index += 1) {
				const result = event.results[index];
				const transcript = result[0]?.transcript || "";
				if (result.isFinal) {
					finalText += transcript;
				} else {
					interimText += transcript;
				}
			}

			const spokenText = `${finalText}${interimText}`.trim();
			const baseText = voiceBaseInputRef.current.trim();
			setInput(baseText ? `${baseText} ${spokenText}` : spokenText);
		};

		recognition.onerror = (event) => {
			if (event.error === "not-allowed") {
				setError("マイクへのアクセスが許可されていません。ブラウザ設定を確認してください。");
			} else if (event.error !== "aborted" && event.error !== "no-speech") {
				setError("音声を認識できませんでした。もう一度お試しください。");
			}
		};

		recognition.onend = () => {
			setListening(false);
			recognitionRef.current = null;
		};

		recognitionRef.current = recognition;
		setListening(true);
		setError("");

		try {
			recognition.start();
		} catch {
			setListening(false);
			setError("音声入力を開始できませんでした。");
		}
	};

	useEffect(() => {
		return () => {
			recognitionRef.current?.stop();
			audioRef.current?.pause();
			if (audioUrlRef.current) {
				URL.revokeObjectURL(audioUrlRef.current);
			}
		};
	}, []);

	useEffect(() => {
		queueMicrotask(() => {
			try {
				const raw = localStorage.getItem(CHAT_STORAGE_KEY);
				if (!raw) {
					setHydrated(true);
					return;
				}

				const stored = JSON.parse(raw) as {
					character?: CharacterName;
					conversations?: Partial<ConversationStore>;
				};
				const initial = createInitialConversations();
				const restored: ConversationStore = {
					千利休: stored.conversations?.千利休 || initial.千利休,
					与謝野晶子: stored.conversations?.与謝野晶子 || initial.与謝野晶子,
					イルカ: stored.conversations?.イルカ || initial.イルカ,
				};

				setConversations(restored);
				if (
					stored.character === "千利休" ||
					stored.character === "与謝野晶子" ||
					stored.character === "イルカ"
				) {
					setCharacter(stored.character);
				}
			} catch {
				localStorage.removeItem(CHAT_STORAGE_KEY);
			} finally {
				setHydrated(true);
			}
		});
	}, []);

	useEffect(() => {
		if (!hydrated) return;

		localStorage.setItem(
			CHAT_STORAGE_KEY,
			JSON.stringify({ character, conversations }),
		);
	}, [character, conversations, hydrated]);

	const resetConversation = () => {
		const confirmed = window.confirm(
			`${character}との会話をリセットしますか？`,
		);
		if (!confirmed) return;

		recognitionRef.current?.stop();
		stopSpeech();
		setListening(false);
		setInput("");
		setError("");
		setConversations((current) => ({
			...current,
			[character]: [
				{ role: "assistant", content: CHARACTERS[character].greeting },
			],
		}));
	};

	const stopSpeech = () => {
		if (audioRef.current) {
			audioRef.current.pause();
			audioRef.current.currentTime = 0;
			audioRef.current = null;
		}
		if (audioUrlRef.current) {
			URL.revokeObjectURL(audioUrlRef.current);
			audioUrlRef.current = null;
		}
		setSpeakingKey(null);
	};

	const playSpeech = async (text: string, key: string) => {
		if (speakingKey === key) {
			stopSpeech();
			return;
		}

		stopSpeech();
		setSpeakingKey(key);

		try {
			const response = await fetch("/api/tts", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ character, text }),
			});

			if (!response.ok) {
				const data = (await response.json()) as { error?: string };
				throw new Error(data.error || "音声を生成できませんでした。");
			}

			const blob = await response.blob();
			const url = URL.createObjectURL(blob);
			audioUrlRef.current = url;

			const audio = new Audio(url);
			audioRef.current = audio;
			audio.onended = stopSpeech;
			audio.onerror = () => {
				setError("音声を再生できませんでした。");
				stopSpeech();
			};
			await audio.play();
		} catch (caughtError) {
			setError(
				caughtError instanceof Error
					? caughtError.message
					: "音声を再生できませんでした。",
			);
			stopSpeech();
		}
	};

	return (
		<main className="chat-page">
			<section className="character-select" aria-label="キャラクター選択">
				<div className="character-options">
					{(Object.keys(CHARACTERS) as CharacterName[]).map((name) => (
						<button
							type="button"
							key={name}
							className={character === name ? "character-chip active" : "character-chip"}
							onClick={() => changeCharacter(name)}
						>
							<span>{CHARACTERS[name].icon}</span>
							{name}
						</button>
					))}
				</div>
				<button
					type="button"
					className="chat-reset-button"
					onClick={resetConversation}
					disabled={loading}
				>
					会話リセット
				</button>
			</section>

			<section className="chat-messages" aria-live="polite">
				{messages.map((message, index) => {
					const speechKey = `${character}-${index}`;
					return (
						<div key={speechKey} className={`chat-row ${message.role}`}>
							{message.role === "assistant" && (
								<span className="chat-avatar">{CHARACTERS[character].icon}</span>
							)}
							{message.role === "assistant" ? (
								<div className="assistant-bubble-wrap">
									<div className="chat-bubble">{message.content}</div>
									<button
										type="button"
										className={speakingKey === speechKey ? "tts-button playing" : "tts-button"}
										onClick={() => void playSpeech(message.content, speechKey)}
										aria-label={speakingKey === speechKey ? "読み上げを停止" : "読み上げる"}
									>
										{speakingKey === speechKey ? "■ 停止" : "🔊 読み上げ"}
									</button>
								</div>
							) : (
								<div className="chat-bubble">{message.content}</div>
							)}
						</div>
					);
				})}

				{loading && (
					<div className="chat-row assistant">
						<span className="chat-avatar">{CHARACTERS[character].icon}</span>
						<div className="chat-bubble typing">考えています…</div>
					</div>
				)}
				<div ref={bottomRef} />
			</section>

			{!loading && (
				<section className="chat-suggestions" aria-label="おすすめの質問">
					{CHARACTERS[character].suggestions.map((suggestion) => (
						<button
							type="button"
							key={suggestion}
							onClick={() => void sendMessage(suggestion)}
						>
							{suggestion}
						</button>
					))}
				</section>
			)}

			{error && <div className="chat-error">{error}</div>}

			<form className="chat-form" onSubmit={submit}>
				<input
					value={input}
					onChange={(event) => setInput(event.target.value)}
					placeholder={`${character}にお尋ねください`}
					aria-label="メッセージ"
					disabled={loading}
				/>
				<button
					type="button"
					className={listening ? "voice-button listening" : "voice-button"}
					aria-label={listening ? "音声入力を停止" : "音声入力を開始"}
					title={listening ? "音声入力を停止" : "音声入力を開始"}
					onClick={startListening}
					disabled={loading}
				>
					{listening ? "■" : "🎙"}
				</button>
				<button type="submit" disabled={loading || !input.trim()}>
					送信
				</button>
			</form>
		</main>
	);
}

type SpeechRecognitionResultLike = {
	0: { transcript: string };
	isFinal: boolean;
};

interface SpeechRecognitionEventLike extends Event {
	resultIndex: number;
	results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike extends Event {
	error: string;
}

interface SpeechRecognitionLike {
	continuous: boolean;
	interimResults: boolean;
	lang: string;
	start(): void;
	stop(): void;
	onresult: ((event: SpeechRecognitionEventLike) => void) | null;
	onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
	onend: (() => void) | null;
}

interface SpeechRecognitionConstructor {
	new (): SpeechRecognitionLike;
}

declare global {
	interface Window {
		SpeechRecognition?: SpeechRecognitionConstructor;
		webkitSpeechRecognition?: SpeechRecognitionConstructor;
	}
}
