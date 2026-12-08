"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { STAMP_STORAGE_KEY, STAMPS } from "@/lib/stamps";

const REWARD_COUPON_STORAGE_KEY = "webar-reward-coupons";
const STAMPS_PER_COUPON = 3;

const couponOffers = [
  {
    id: "komorebi-cafe",
    category: "カフェ",
    name: "喫茶A",
    benefit: "ドリンクを1杯ご注文で100円引き",
    terms: "お会計700円以上で利用できます。",
    icon: "☕",
  },
  {
    id: "machiya-dining",
    category: "和食・飲食店",
    name: "B定食屋",
    benefit: "定食ご注文でソフトドリンク1杯無料",
    terms: "お食事1品につき1枚利用できます。",
    icon: "🍱",
  },
  {
    id: "cofun-sweets",
    category: "甘味処・カフェ",
    name: "甘味C",
    benefit: "甘味メニューを50円引き",
    terms: "店内飲食で利用できます。",
    icon: "🍡",
  },
] as const;

type CouponOffer = (typeof couponOffers)[number];

type IssuedCoupon = {
  id: string;
  storeId: CouponOffer["id"];
  storeName: string;
  benefit: string;
  code: string;
  issuedAt: string;
};

const isIssuedCoupon = (value: unknown): value is IssuedCoupon => {
  if (!value || typeof value !== "object") return false;
  const coupon = value as Partial<IssuedCoupon>;
  return (
    typeof coupon.id === "string" &&
    couponOffers.some((offer) => offer.id === coupon.storeId) &&
    typeof coupon.storeName === "string" &&
    typeof coupon.benefit === "string" &&
    typeof coupon.code === "string" &&
    typeof coupon.issuedAt === "string"
  );
};

const createIssuedCoupon = (offer: CouponOffer): IssuedCoupon => {
  const randomBytes = new Uint8Array(4);
  crypto.getRandomValues(randomBytes);
  const codeSuffix = Array.from(randomBytes, (byte) =>
    byte.toString(16).padStart(2, "0")
  ).join("").toUpperCase();
  const issuedAt = new Date();

  return {
    id: `${issuedAt.getTime()}-${codeSuffix}`,
    storeId: offer.id,
    storeName: offer.name,
    benefit: offer.benefit,
    code: `SAKAI-${codeSuffix}`,
    issuedAt: issuedAt.toISOString(),
  };
};

export default function RewardsPage() {
  const [ownedStampCount, setOwnedStampCount] = useState(0);
  const [issuedCoupons, setIssuedCoupons] = useState<IssuedCoupon[]>([]);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loadRewardData = () => {
      try {
        const savedStamps = localStorage.getItem(STAMP_STORAGE_KEY);
        const parsedStamps: unknown = savedStamps
          ? JSON.parse(savedStamps)
          : [];
        const validStamps = Array.isArray(parsedStamps)
          ? parsedStamps.filter(
              (id): id is string =>
                typeof id === "string" &&
                STAMPS.some((stamp) => stamp.stampId === id)
            )
          : [];
        setOwnedStampCount(new Set(validStamps).size);

        const savedCoupons = localStorage.getItem(REWARD_COUPON_STORAGE_KEY);
        const parsedCoupons: unknown = savedCoupons
          ? JSON.parse(savedCoupons)
          : [];
        setIssuedCoupons(
          Array.isArray(parsedCoupons) ? parsedCoupons.filter(isIssuedCoupon) : []
        );
      } catch (error) {
        console.error("景品情報の読み込みに失敗しました:", error);
        setOwnedStampCount(0);
        setIssuedCoupons([]);
      } finally {
        setReady(true);
      }
    };

    loadRewardData();
    window.addEventListener("storage", loadRewardData);
    return () => window.removeEventListener("storage", loadRewardData);
  }, []);

  const availableCouponCount = Math.max(
    0,
    Math.floor(ownedStampCount / STAMPS_PER_COUPON) - issuedCoupons.length
  );

  const issueCoupon = (offer: CouponOffer) => {
    if (availableCouponCount < 1) return;

    const coupon = createIssuedCoupon(offer);
    const nextCoupons = [coupon, ...issuedCoupons];

    try {
      localStorage.setItem(
        REWARD_COUPON_STORAGE_KEY,
        JSON.stringify(nextCoupons)
      );
      setIssuedCoupons(nextCoupons);
      setMessage(`${offer.name}のクーポンを発行しました。`);
    } catch (error) {
      console.error("クーポンの保存に失敗しました:", error);
      setMessage("クーポンを発行できませんでした。もう一度お試しください。");
    }
  };

  if (!ready) {
    return <main className="rewards-page">景品情報を読み込んでいます...</main>;
  }

  return (
    <main className="rewards-page">
      <header className="rewards-heading">
        <div>
          <span className="rewards-kicker">STAMP REWARDS</span>
          <h1>景品交換</h1>
        </div>
        <Link href="/stamp" className="rewards-stamp-link">
          スタンプ帳
        </Link>
      </header>

      <section className="rewards-progress-card" aria-label="クーポン交換状況">
        <p className="rewards-progress-label">スタンプを3個集めるごとにクーポン1枚</p>
        <div className="rewards-progress-values">
          <strong>{ownedStampCount} / {STAMPS.length} 個</strong>
          <span>発行可能 {availableCouponCount} 枚</span>
        </div>
        <div
          className="rewards-progress-track"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={STAMPS.length}
          aria-valuenow={ownedStampCount}
          aria-label="獲得したスタンプ数"
        >
          <div
            className="rewards-progress-fill"
            style={{ width: `${(ownedStampCount / STAMPS.length) * 100}%` }}
          />
        </div>
        <p className="rewards-progress-note">
          {availableCouponCount > 0
            ? "交換したい提携店舗を選んでください。"
            : ownedStampCount >= STAMPS_PER_COUPON &&
                ownedStampCount % STAMPS_PER_COUPON === 0
              ? "獲得済みスタンプ分のクーポンは発行済みです。"
              : `あと${STAMPS_PER_COUPON - (ownedStampCount % STAMPS_PER_COUPON)}個集めると交換できます。`}
        </p>
      </section>

      {message && <p className="rewards-message" role="status">{message}</p>}

      <section className="reward-store-section" aria-labelledby="reward-store-heading">
        <div className="reward-section-heading">
          <div>
            <span className="rewards-kicker">PARTNER STORES</span>
            <h2 id="reward-store-heading">提携店舗のクーポン</h2>
          </div>
          <span className="reward-demo-badge">仮店舗</span>
        </div>

        <div className="reward-store-list">
          {couponOffers.map((offer) => (
            <article className="reward-store-card" key={offer.id}>
              <div className="reward-store-icon" aria-hidden="true">{offer.icon}</div>
              <div className="reward-store-copy">
                <span className="reward-store-category">{offer.category}</span>
                <h3>{offer.name}</h3>
                <p className="reward-benefit">{offer.benefit}</p>
                <p className="reward-terms">{offer.terms}</p>
              </div>
              <button
                type="button"
                className="reward-issue-button"
                onClick={() => issueCoupon(offer)}
                disabled={availableCouponCount < 1}
              >
                クーポンを発行
              </button>
            </article>
          ))}
        </div>
      </section>

      <section className="issued-coupon-section" aria-labelledby="issued-coupon-heading">
        <div className="reward-section-heading">
          <div>
            <span className="rewards-kicker">MY COUPONS</span>
            <h2 id="issued-coupon-heading">発行済みクーポン</h2>
          </div>
          <span className="issued-coupon-count">{issuedCoupons.length}枚</span>
        </div>

        {issuedCoupons.length > 0 ? (
          <div className="issued-coupon-list">
            {issuedCoupons.map((coupon) => (
              <article className="issued-coupon-card" key={coupon.id}>
                <div>
                  <span className="reward-store-category">{coupon.storeName}</span>
                  <h3>{coupon.benefit}</h3>
                  <p>クーポンコード</p>
                  <strong className="coupon-code">{coupon.code}</strong>
                </div>
                <time dateTime={coupon.issuedAt}>
                  {new Date(coupon.issuedAt).toLocaleDateString("ja-JP")} 発行
                </time>
              </article>
            ))}
          </div>
        ) : (
          <p className="no-issued-coupons">発行済みクーポンはありません。</p>
        )}
      </section>

      <p className="rewards-demo-note">
        ※このページは仮実装です。店舗名・クーポン内容は仮のもので、実店舗では利用できません。
      </p>
    </main>
  );
}
