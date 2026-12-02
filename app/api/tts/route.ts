import OpenAI from "openai";

const VOICES = {
	千利休: "onyx",
	与謝野晶子: "nova",
	イルカ: "shimmer",
} as const;

export async function POST(request: Request) {
	try {
		const body = (await request.json()) as {
			character?: keyof typeof VOICES;
			text?: string;
		};

		if (!body.character || !(body.character in VOICES)) {
			return Response.json(
				{ error: "存在しないキャラクターです。" },
				{ status: 400 },
			);
		}

		if (!body.text?.trim()) {
			return Response.json(
				{ error: "読み上げる文章がありません。" },
				{ status: 400 },
			);
		}

		const apiKey = process.env.OPENAI_API_KEY;
		if (!apiKey) {
			return Response.json(
				{ error: "サーバーにOPENAI_API_KEYが設定されていません。" },
				{ status: 500 },
			);
		}

		const openai = new OpenAI({ apiKey });
		const speech = await openai.audio.speech.create({
			model: "tts-1",
			voice: VOICES[body.character],
			input: body.text.slice(0, 4096),
			response_format: "mp3",
			 speed: 1,
		});

		const audio = Buffer.from(await speech.arrayBuffer());

		return new Response(audio, {
			headers: {
				"Content-Type": "audio/mpeg",
				"Cache-Control": "private, max-age=300",
			},
		});
	} catch (error) {
		console.error("OpenAI TTS error:", error);

		if (error instanceof OpenAI.AuthenticationError) {
			return Response.json(
				{ error: "OpenAIのAPIキーが無効です。" },
				{ status: 401 },
			);
		}

		if (error instanceof OpenAI.RateLimitError) {
			return Response.json(
				{ error: "OpenAIの利用上限またはレート制限に達しました。" },
				{ status: 429 },
			);
		}

		return Response.json(
			{ error: "音声の生成中にエラーが発生しました。" },
			{ status: 500 },
		);
	}
}
