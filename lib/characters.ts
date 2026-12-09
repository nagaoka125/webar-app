export type Character = {
  id: string;
  name: string;
  location: string;
  description: string;
  image: string | null;
  stampId: string;
  chatUrl: string;
};

export const CHARACTERS: Character[] = [
  {
    id: "chara-01",
    name: "埴輪",
    location: "仁徳天皇陵古墳",
    description: "古墳の見どころや歴史を案内します。",
    image: "/assets/character_image/model01.png",
    stampId: "stamp-01",
    chatUrl: "",
  },
  {
    id: "chara-02",
    name: "茶の魔人",
    location: "千利休屋敷跡",
    description: "堺の茶文化とおもてなしを紹介します。",
    image: "/assets/character_image/model02.png",
    stampId: "stamp-02",
    chatUrl: "/chat?character=千利休",
  },
  {
    id: "chara-03",
    name: "よさあき",
    location: "さかい利晶の杜",
    description: "与謝野晶子の歌や堺の魅力を伝えます。",
    image: "/assets/character_image/model03.png",
    stampId: "stamp-03",
    chatUrl: "/chat?character=与謝野晶子",
  },
  {
    id: "chara-04",
    name: "灯台君",
    location: "旧堺灯台・堺旧港",
    description: "旧堺灯台と港の歴史を案内します。",
    image: "/assets/character_image/model04.png",
    stampId: "stamp-04",
    chatUrl: "",
  },
  {
    id: "chara-05",
    name: "イルカ",
    location: "ドルフィンドーム・堺旧港",
    description: "イルカと堺の海辺の魅力を紹介します。",
    image: "/assets/character_image/model05.png",
    stampId: "stamp-05",
    chatUrl: "/chat?character=イルカ",
  },
  {
    id: "chara-06",
    name: "鉄砲鍛冶職人",
    location: "鉄砲鍛冶屋敷",
    description: "堺の鉄砲づくりの歴史を紹介します。",
    image: "/assets/character_image/model06.png",
    stampId: "stamp-06",
    chatUrl: "",
  },
  {
    id: "chara-07",
    name: "ちゃのみん",
    location: "茶寮 つぼ市製茶本舗",
    description: "堺のお茶のおいしさを伝えます。",
    image: "/assets/character_image/model07.png",
    stampId: "stamp-07",
    chatUrl: "",
  },
  {
    id: "chara-08",
    name: "包丁",
    location: "堺伝承館",
    description: "堺刃物の魅力や使い方を紹介します。",
    image: "/assets/character_image/model08.png",
    stampId: "stamp-08",
    chatUrl: "",
  },
];
