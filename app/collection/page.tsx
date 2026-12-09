"use client";

import { useState } from "react";
import StampPage from "@/app/stamp/page";
import CharactersPage from "@/app/characters/page";

export default function CollectionPage() {
  const [activeView, setActiveView] = useState<"stamps" | "characters">("stamps");

  return (
    <main className="collection-page">
      <div className="collection-tabs" role="tablist" aria-label="コレクション表示">
        <button
          type="button"
          role="tab"
          id="collection-tab-stamps"
          aria-selected={activeView === "stamps"}
          aria-controls="collection-panel"
          className={activeView === "stamps" ? "collection-tab active" : "collection-tab"}
          onClick={() => setActiveView("stamps")}
        >
          スタンプ帳
        </button>
        <button
          type="button"
          role="tab"
          id="collection-tab-characters"
          aria-selected={activeView === "characters"}
          aria-controls="collection-panel"
          className={activeView === "characters" ? "collection-tab active" : "collection-tab"}
          onClick={() => setActiveView("characters")}
        >
          キャラ図鑑
        </button>
      </div>

      <div id="collection-panel" role="tabpanel" aria-labelledby={activeView === "stamps" ? "collection-tab-stamps" : "collection-tab-characters"}>
        {activeView === "stamps" ? <StampPage /> : <CharactersPage />}
      </div>
    </main>
  );
}
