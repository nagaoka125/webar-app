export type Character = {
  id: string;
  name: string;
  location: string;
  description: string;
  icon: string;
  stampId: string;
  chatUrl: string;
};

export const CHARACTERS: Character[] = [
  {
    id: "chara-01",
    name: "古墳",
    location: "仁徳天皇陵古墳",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "",
    stampId: "stamp-01",
    chatUrl: "",
  },
  {
    id: "chara-02",
    name: "茶の魔人",
    location: "利休屋敷跡",
    description: "堺に根ざした茶の心と「わびさび」の精神を伝える茶人。穏やかな物腰で、おもてなしの知恵を教えてくれます。",
    icon: "🍵",
    stampId: "stamp-02",
    chatUrl: "/chat?character=千利休",
  },
  {
    id: "chara-03",
    name: "よさあき",
    location: "さかい利晶の杜",
    description: "堺出身の歌人。詩情豊かな言葉とともに、故郷の海、街並み、美味しい和菓子の魅力を案内します。",
    icon: "✒️",
    stampId: "stamp-03",
    chatUrl: "/chat?character=与謝野晶子",
  },
  {
    id: "chara-04",
    name: "灯台君",
    location: "旧堺灯台・堺旧港",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "",
    stampId: "stamp-04",
    chatUrl: "",
  },
  {
    id: "chara-05",
    name: "イルカ",
    location: "ドルフィンドーム・堺旧港",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "🐬",
    stampId: "stamp-05",
    chatUrl: "/chat?character=イルカ",
  },
  {
    id: "chara-06",
    name: "鉄砲鍛冶職人",
    location: "鉄砲鍛冶屋敷",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "",
    stampId: "stamp-06",
    chatUrl: "",
  },
  {
    id: "chara-07",
    name: "ちゃのみん",
    location: "つぼ市製茶本舗",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "",
    stampId: "stamp-07",
    chatUrl: "",
  },
  {
    id: "chara-08",
    name: "包丁",
    location: "堺伝承館",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "🔪",
    stampId: "stamp-08",
    chatUrl: "",
  },
];
