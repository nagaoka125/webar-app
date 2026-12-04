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
    name: "スポットA",
    description: "1つ目のスタンプを獲得できます。",
    latitude: 34.7025,
    longitude: 135.4959,
    image: "/assets/sakai_image/daisen.jpg",
    stampId: "stamp-01",
  },
  {
    id: "spot-002",
    name: "スポットB",
    description: "2つ目のスタンプを獲得できます。",
    latitude: 34.7050,
    longitude: 135.5000,
    image: "/assets/sakai_image/risho.jpeg",
    stampId: "stamp-02",
  },
  {
    id: "spot-003",
    name: "スポットC",
    description: "3つ目のスタンプを獲得できます。",
    latitude: 34.6990,
    longitude: 135.5030,
    image: "/assets/sakai_image/sakaitodai.jpg",
    stampId: "stamp-03",
  },
  {
    id: "spot-004",
    name: "スポットD",
    description: "4つ目のスポットです。",
    latitude: 34.7060,
    longitude: 135.5010,
    image: "/assets/sakai_image/tsubocha.png",
  },
  {
    id: "spot-005",
    name: "スポットE",
    description: "5つ目のスポットです。",
    latitude: 34.6970,
    longitude: 135.4990,
    image: "/assets/sakai_image/dolphin.png",
  },
  {
    id: "spot-006",
    name: "スポットF",
    description: "6つ目のスポットです。",
    latitude: 34.7080,
    longitude: 135.5070,
    image: "/assets/sakai_image/sakaidenshokan.png",
  },
];
