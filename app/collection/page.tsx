import Link from "next/link";

export default function CollectionPage() {
  return (
    <main className="collection-page">
      <div className="collection-heading">
        <div className="section-badge">
          <span className="badge-ja">コレクション</span>
          <span className="badge-en">Collection</span>
        </div>
      </div>

      <div className="collection-menu">
        <Link href="/stamp" className="collection-big-card">
          <div className="collection-icon stamp-icon" aria-hidden="true">
            <span>●</span>
          </div>
          <div className="collection-card-text">
            <strong>スタンプ帳</strong>
            <span>stamp book</span>
          </div>
        </Link>

        <Link href="/characters" className="collection-big-card">
          <div className="collection-icon character-icon" aria-hidden="true">
            <span>🗺️</span>
          </div>
          <div className="collection-card-text">
            <strong>キャラ図鑑</strong>
            <span>Character Guide</span>
          </div>
        </Link>
      </div>
    </main>
  );
}
