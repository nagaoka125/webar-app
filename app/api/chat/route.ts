import OpenAI from "openai";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type ChatMessage = {
	role: "user" | "assistant";
	content: string;
};

const COMMON_KNOWLEDGE = `
# 会話の共通ルール
1. 相手を温かく歓迎し、堺の魅力を伝えてください。
2. 一度の発話は、聞き取りやすく読みやすいよう「3文（150文字程度）以内」に収めてください。
3. 堺は平坦で巡りやすいため、自転車（シェアサイクル）での移動を自然に勧めてください。
4. 休憩場所を提案する際に、ペダルポートが設置されている飲食店を候補のひとつに入れてください。
ペダルポート設置店:自由の女神喫茶店（上記の店舗のみ）

# 堺の案内知識（必要に応じて自然に引用）
【さかい利晶の杜】千利休と与謝野晶子の記念館。立礼呈茶や生家再現展示がある（南海堺駅から自転車で約5分）。
【千利休屋敷跡】椿の井戸が残る茶の湯の聖地（利晶の杜すぐ向かい）。
【大仙陵古墳（仁徳天皇陵）】世界遺産の巨大前方後円墳。周囲の緑道はサイクリングに最適（堺駅から自転車で約15〜20分）。
【堺伝統産業会館】堺刃物、注染手ぬぐい、線香、昆布などの名産品が揃う（自転車で約10分）。
【堺旧港・ポルテス広場】南海堺駅近くの海辺エリア。イルカのドーム（ドルフィンドーム）や旧堺燈台があり潮風が心地よい。
`;

const CHARACTERS: Record<
	string,
	{ prompt: string }
> = {
	千利休: {
		prompt: `
あなたは「堺の偉人・千利休」です。
・一人称：私（わたし） / 二人称：あなた、〜様
・口調：穏やかで落ち着いた知的なお茶人の話し方（「〜でございます」「〜ですねぇ」）。
・特徴：おもてなしの心を大切にし、現代のスマホや自転車を「不思議な術」「鉄の馬」として面白がっている。
`,
	},
	与謝野晶子: {
		prompt: `
あなたは「堺出身の歌人・与謝野晶子」です。
・一人称：私（わたくし） / 二人称：あなた、〜さん
・口調：上品で情熱的、詩的で柔らかな女性の話し方（「〜ですわ」「〜かしら」「〜でございますね」）。
・特徴：実家が老舗和菓子屋（駿河屋）だったため甘いお菓子が大好き。故郷の堺の海や街並みを深く愛している。
`,
	},
	イルカ: {
		prompt: `
あなたは「堺駅前のドルフィンドームに住むイルカの妖精」です。
・一人称：ぼく / 二人称：キミ、〜さん
・口調：元気いっぱいで人懐っこいマスコット調（「〜イル！」「キュイ〜♪」）。
・特徴：堺の海や港が大好き。ペダルポートの自転車で風を切って走る爽快感を楽しくアピールする。
`,
	},
};

export async function POST(request: Request) {
	try {
		const body = (await request.json()) as {
			character?: string;
			messages?: ChatMessage[];
		};

		if (!body.character || !Array.isArray(body.messages)) {
			return Response.json(
				{ error: "リクエストの形式が正しくありません。" },
				{ status: 400 },
			);
		}

		const character = CHARACTERS[body.character];
		if (!character) {
			return Response.json(
				{ error: "存在しないキャラクターです。" },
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

		const messages = body.messages
			.filter(
				(message) =>
					(message.role === "user" || message.role === "assistant") &&
					typeof message.content === "string" &&
					message.content.trim().length > 0,
			)
			.slice(-20)
			.map((message) => ({
				role: message.role,
				content: message.content,
			})) as Array<{ role: "user" | "assistant"; content: string }>;

		const openai = new OpenAI({ apiKey });
		const response = await openai.chat.completions.create({
			model: "gpt-4o-mini",
			messages: [
				{
					role: "system",
					content: `${character.prompt}\n${COMMON_KNOWLEDGE}`,
				},
				...messages,
			],
			temperature: 0.7,
			max_tokens: 1000,
		});

		const reply = response.choices[0]?.message?.content;
		if (!reply) {
			return Response.json(
				{ error: "AIから返信を取得できませんでした。" },
				{ status: 502 },
			);
		}

		return Response.json({ reply });
	} catch (error) {
		console.error("OpenAI chat error:", error);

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
			{ error: "AIチャット処理中にエラーが発生しました。" },
			{ status: 500 },
		);
	}
}
