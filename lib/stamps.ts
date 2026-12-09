export type Stamp = {
  id: string;
  name: string;
  image: string;
  description: string;
  stampId: string;
  label: string;
  targetSrc: string;
  modelSrc: string;
};

export const STAMPS: Stamp[] = [
  {
    id: "stamp-01",
    name: "古墳スタンプ",
    image: "/assets/stamps/stamp-01.jpg",
    description: "最初に見つけた記念スタンプ",
    stampId: "stamp-01",
    label: "仁徳天皇陵古墳",
    targetSrc: "/assets/targets/targets.mind",
    modelSrc: "/assets/models/model.glb",
  },
  {
    id: "stamp-02",
    name: "茶の魔人スタンプ",
    image: "/assets/stamps/stamp-02.jpg",
    description: "2つ目の記念スタンプ",
    stampId: "stamp-02",
    label: "利休屋敷跡",
    targetSrc: "/assets/targets/targets02.mind",
    modelSrc: "/assets/models/model04.glb",
  },
  {
    id: "stamp-03",
    name: "よさあきスタンプ",
    image: "/assets/stamps/stamp-03.jpg",
    description: "3つ目の記念スタンプ",
    stampId: "stamp-03",
    label: "さかい利晶の杜",
    targetSrc: "/assets/targets/targets03.mind",
    modelSrc: "/assets/models/model05.glb",
  },
  {
    id: "stamp-04",
    name: "灯台君スタンプ",
    image: "/assets/stamps/stamp-04.jpg",
    description: "4つ目の記念スタンプ",
    stampId: "stamp-04",
    label: "旧堺灯台・堺旧港",
    targetSrc: "/assets/targets/targets04.mind",
    modelSrc: "/assets/models/model04.glb",
  },
  {
    id: "stamp-05",
    name: "イルカスタンプ",
    image: "/assets/stamps/stamp-05.jpg",
    description: "5つ目の記念スタンプ",
    stampId: "stamp-05",
    label: "ドルフィンドーム・堺旧港",
    targetSrc: "/assets/targets/targets05.mind",
    modelSrc: "/assets/models/model05.glb",
  },
  {
    id: "stamp-06",
    name: "鉄砲鍛冶職人スタンプ",
    image: "/assets/stamps/stamp-06.jpg",
    description: "6つ目の記念スタンプ",
    stampId: "stamp-06",
    label: "鉄砲鍛冶屋敷",
    targetSrc: "/assets/targets/targets06.mind",
    modelSrc: "/assets/models/model06.glb",
  },
  {
    id: "stamp-07",
    name: "ちゃのみんスタンプ",
    image: "/assets/stamps/stamp-07.jpg",
    description: "7つ目の記念スタンプ",
    stampId: "stamp-07",
    label: "つぼ市製茶本舗",
    targetSrc: "/assets/targets/targets07.mind",
    modelSrc: "/assets/models/model07.glb",
  },
  {
    id: "stamp-08",
    name: "包丁スタンプ",
    image: "/assets/stamps/stamp-08.jpg",
    description: "8つ目の記念スタンプ",
    stampId: "stamp-08",
    label: "堺伝承館",
    targetSrc: "/assets/targets/targets08.mind",
    modelSrc: "/assets/models/model08.glb",
  },
];

export const TARGET_CONFIGS: Stamp[] = STAMPS;
export const STAMP_STORAGE_KEY = "webar-owned-stamps";
