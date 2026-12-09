export type StampSpot = {
  id: string;
  name: string;
  description: string;
  latitude: number;
  longitude: number;
  image: string;
  stampId?: string;
};

export const stampSpots: StampSpot[] = [
  {
    id: "spot-001",
    name: "仁徳天皇陵古墳",
    description: "1つ目のスタンプを獲得できます。",
    latitude: 34.7025,
    longitude: 135.4959,
    image: "/assets/sakai_image/daisen.jpg",
    stampId: "stamp-01",
  },
  {
    id: "spot-002",
    name: "利休屋敷跡",
    description: "2つ目のスタンプを獲得できます。",
    latitude: 34.7050,
    longitude: 135.5000,
    image: "/assets/sakai_image/rikyu.png",
    stampId: "stamp-02",
  },
  {
    id: "spot-003",
    name: "さかい利晶の杜",
    description: "3つ目のスタンプを獲得できます。",
    latitude: 34.6990,
    longitude: 135.5030,
    image: "/assets/sakai_image/risho.jpeg",
    stampId: "stamp-03",
  },
  {
    id: "spot-004",
    name: "旧堺灯台",
    description: "4つ目のスポットです。",
    latitude: 34.7060,
    longitude: 135.5010,
    image: "/assets/sakai_image/sakaitodai.jpg",
  },
  {
    id: "spot-005",
    name: "ドルフィンドーム",
    description: "5つ目のスポットです。",
    latitude: 34.6970,
    longitude: 135.4990,
    image: "/assets/sakai_image/dolphin.png",
  },
  {
    id: "spot-006",
    name: "鉄砲鍛冶屋敷",
    description: "6つ目のスポットです。",
    latitude: 34.7080,
    longitude: 135.5070,
    image: "/assets/sakai_image/teppou.png",
  },
  {
    id: "spot-007",
    name: "つぼ市製茶本舗",
    description: "7つ目のスポットです。",
    latitude: 34.9080,
    longitude: 135.5070,
    image: "/assets/sakai_image/tsubocha.png",
  },
  {
    id: "spot-008",
    name: "堺伝承館",
    description: "8つ目のスポットです。",
    latitude: 34.2080,
    longitude: 135.5070,
    image: "/assets/sakai_image/sakaidenshokan.png",
  },
];
