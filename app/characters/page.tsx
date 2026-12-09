"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { CHARACTERS } from "@/lib/characters";
import { STAMP_STORAGE_KEY, STAMPS } from "@/lib/stamps";

export default function CharactersPage() {
  const [ownedStamps] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];

    try {
      const parsed: unknown = JSON.parse(window.localStorage.getItem(STAMP_STORAGE_KEY) ?? "[]");
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === "string" && STAMPS.some((stamp) => stamp.stampId === id))
        : [];
    } catch {
      return [];
    }
  });

  return (
    <section className="character-guide-page">
      <div className="character-guide-heading">
        <div>
          <span className="character-guide-kicker">Collection</span>
          <h1>キャラ図鑑</h1>
        </div>
      </div>

      <p className="character-guide-intro">スタンプを集めて、堺を案内してくれるキャラクターを解放しよう。</p>

      <div className="character-guide-list">
        {CHARACTERS.map((character) => {
          const unlocked = ownedStamps.includes(character.stampId);

          return (
            <article className="character-guide-card" key={character.id}>
              <div className="character-card-top">
                <div className="character-left-column">
                  <div className={`character-image-box ${unlocked ? "" : "locked"}`}>
                    {unlocked ? (
                      character.image ? (
                        <Image
                          className="character-portrait"
                          src={character.image}
                          alt={character.name}
                          width={320}
                          height={320}
                        />
                      ) : (
                        <span className="character-image-missing">画像未登録</span>
                      )
                    ) : (
                      <strong>?</strong>
                    )}
                  </div>
                  <div className="character-location">
                    <small>会える場所</small>
                    {unlocked ? character.location : "未解放"}
                  </div>
                </div>

                <div className="character-card-content">
                  <div className="character-name-row">
                    <h2>{unlocked ? character.name : "？？？"}</h2>
                    <span className={unlocked ? "character-status unlocked" : "character-status"}>
                      {unlocked ? "解放済み" : "未獲得"}
                    </span>
                  </div>
                  <p>
                    {unlocked
                      ? character.description
                      : "どんなキャラクターなんだろう？ 対応するスタンプを探しに行こう！"}
                  </p>
                </div>
              </div>

              <div className="character-action-row">
                {unlocked ? (
                  <>
                    <Link href={character.chatUrl} className="character-action-button">
                      <span>チャット</span>
                      <small>Chat</small>
                    </Link>
                    <Link href="/webar?autostart=1" className="character-action-button">
                      <span>一緒にカメラ</span>
                      <small>Take a picture</small>
                    </Link>
                  </>
                ) : (
                  <>
                    <button type="button" className="character-action-button disabled" disabled>チャット</button>
                    <button type="button" className="character-action-button disabled" disabled>一緒にカメラ</button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
