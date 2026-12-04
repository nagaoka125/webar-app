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
    name: "スタンプ 1",
    image: "/assets/stamps/stamp-01.jpg",
    description: "最初に見つけた記念スタンプ",
    stampId: "stamp-01",
    label: "ターゲット 1",
    targetSrc: "/assets/targets/targets.mind",
    modelSrc: "/assets/models/model.glb",
  },
  {
    id: "stamp-02",
    name: "スタンプ 2",
    image: "/assets/stamps/stamp-02.jpg",
    description: "2つ目の記念スタンプ",
    stampId: "stamp-02",
    label: "ターゲット 2",
    targetSrc: "/assets/targets/targets02.mind",
    modelSrc: "/assets/models/model04.glb",
  },
  {
    id: "stamp-03",
    name: "スタンプ 3",
    image: "/assets/stamps/stamp-03.jpg",
    description: "3つ目の記念スタンプ",
    stampId: "stamp-03",
    label: "ターゲット 3",
    targetSrc: "/assets/targets/targets03.mind",
    modelSrc: "/assets/models/model05.glb",
  },
  {
    id: "stamp-04",
    name: "スタンプ 4",
    image: "/assets/stamps/stamp-04.jpg",
    description: "4つ目の記念スタンプ",
    stampId: "stamp-04",
    label: "ターゲット 4",
    targetSrc: "/assets/targets/targets04.mind",
    modelSrc: "/assets/models/model04.glb",
  },
  {
    id: "stamp-05",
    name: "スタンプ 5",
    image: "/assets/stamps/stamp-05.jpg",
    description: "5つ目の記念スタンプ",
    stampId: "stamp-05",
    label: "ターゲット 5",
    targetSrc: "/assets/targets/targets05.mind",
    modelSrc: "/assets/models/model05.glb",
  },
  {
    id: "stamp-06",
    name: "スタンプ 6",
    image: "/assets/stamps/stamp-06.jpg",
    description: "6つ目の記念スタンプ",
    stampId: "stamp-06",
    label: "ターゲット 6",
    targetSrc: "/assets/targets/targets06.mind",
    modelSrc: "/assets/models/model06.glb",
  },
];

export const TARGET_CONFIGS: Stamp[] = STAMPS;
export const STAMP_STORAGE_KEY = "webar-owned-stamps";
