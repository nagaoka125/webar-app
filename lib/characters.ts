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
    name: "千利休",
    location: "堺旧港・さかい利晶の杜",
    description: "堺に根ざした茶の心と「わびさび」の精神を伝える茶人。穏やかな物腰で、おもてなしの知恵を教えてくれます。",
    icon: "🍵",
    stampId: "stamp-01",
    chatUrl: "/chat?character=千利休",
  },
  {
    id: "chara-02",
    name: "与謝野晶子",
    location: "堺の町・実家のあった老舗のまち",
    description: "堺出身の歌人。詩情豊かな言葉とともに、故郷の海、街並み、美味しい和菓子の魅力を案内します。",
    icon: "✒️",
    stampId: "stamp-02",
    chatUrl: "/chat?character=与謝野晶子",
  },
  {
    id: "chara-03",
    name: "イルカ",
    location: "ドルフィンドーム・堺旧港",
    description: "堺の海と港が大好きなイルカの妖精。元気いっぱいで、自転車で巡る堺のおすすめスポットを案内します。",
    icon: "🐬",
    stampId: "stamp-03",
    chatUrl: "/chat?character=イルカ",
  },
];
