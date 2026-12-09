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
    description: "仁徳天皇陵古墳の大きさと歴史を感じられる場所です。",
    latitude: 34.56098890981042,
    longitude: 135.4853425216465,
    image: "/assets/sakai_image/daisen.jpg",
    stampId: "stamp-01",
  },
  {
    id: "spot-002",
    name: "千利休屋敷跡",
    description: "茶人・千利休ゆかりの屋敷跡です。",
    latitude: 34.57585690768536,
    longitude: 135.47069010942855,
    image: "/assets/sakai_image/rikyu.png",
    stampId: "stamp-02",
  },
  {
    id: "spot-003",
    name: "さかい利晶の杜",
    description: "堺の歴史・文化の魅力を発信する文化観光施設です。",
    latitude: 34.576036192263345, 
    longitude: 135.47027715942193,
    image: "/assets/sakai_image/risho.jpeg",
    stampId: "stamp-03",
  },
  {
    id: "spot-004",
    name: "旧堺灯台",
    description: "堺旧港に立つ歴史ある灯台です。",
    latitude: 34.583684105421014, 
    longitude: 135.45900365672085,
    image: "/assets/sakai_image/sakaitodai.jpg",
  },
  {
    id: "spot-005",
    name: "ドルフィンドーム",
    description: "イルカとのふれあい体験ができるスポットです。",
    latitude: 34.58112045453893, 
    longitude: 135.4638872175595,
    image: "/assets/sakai_image/dolphin.png",
  },
  {
    id: "spot-006",
    name: "鉄砲鍛冶屋敷",
    description: "堺の鉄加工の歴史を体感することができます。",
    latitude: 34.59112110763955, 
    longitude: 135.4829746818911,
    image: "/assets/sakai_image/teppou.png",
  },
  {
    id: "spot-007",
    name: "茶寮 つぼ市製茶本舗",
    description: "堺創業の老舗のお茶屋が町屋を改装して作り上げた日本茶カフェです。",
    latitude: 34.585134997237176, 
    longitude: 135.48045522940652,
    image: "/assets/sakai_image/tsubocha.png",
  },
  {
    id: "spot-008",
    name: "堺伝承館",
    description: "堺の刃物づくりの歴史を紹介する施設です。",
    latitude: 34.58288215067569, 
    longitude: 135.47740250614044,
    image: "/assets/sakai_image/sakaidenshokan.png",
  },
];
