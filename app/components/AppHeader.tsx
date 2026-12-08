"use client";

import Link from "next/link";
import { useState } from "react";

export default function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="app-header">
        <Link href="/" className="header-title" aria-label="堺観光ARアプリのホームへ">
          <h1>堺観光ARアプリ</h1>
          <span>Sakai Tourism AR App</span>
        </Link>

        <button
          type="button"
          className="hamburger-btn"
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </header>

      <div
        className={`drawer-overlay ${menuOpen ? "active" : ""}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <nav
        className={`drawer-menu ${menuOpen ? "active" : ""}`}
        aria-label="メニュー"
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="close-btn"
          aria-label="メニューを閉じる"
          onClick={closeMenu}
        >
          ✕
        </button>

        <ul className="drawer-nav-list">
          <li>
            <Link href="/" onClick={closeMenu}>ホーム</Link>
          </li>
          <li>
            <Link href="/webar?autostart=1" onClick={closeMenu}>カメラ起動</Link>
          </li>
          <li>
            <Link href="/map" onClick={closeMenu}>マップ</Link>
          </li>
          <li>
            <Link href="/chat" onClick={closeMenu}>AIチャット</Link>
          </li>
          <li>
            <Link href="/collection" onClick={closeMenu}>図鑑・コレクション</Link>
          </li>
          <li>
            <Link href="/rewards" onClick={closeMenu}>景品交換</Link>
          </li>
          <li>
            <p>お知らせ</p>
          </li>
          <li>
            <p>ニュース</p>
          </li>
          <li>
            <p>お問い合わせ</p>
          </li>
        </ul>
      </nav>
    </>
  );
}
