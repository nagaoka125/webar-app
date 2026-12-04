import Link from "next/link";
import CameraButton from "./CameraButton";

export default function AppFooter() {
  return (
    <footer className="bottom-nav">
      <Link href="/map" className="bottom-nav-btn nav-left">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path d="M3 9.5L12 4l9 5.5v9.5L12 20l-9-5.5v-5z" />
          <path d="M12 4v16" />
          <path d="M3 9.5l9 5.5 9-5.5" />
        </svg>
        <span className="nav-label-box">
          <span className="nav-label-ja">マップ</span>
          <span className="nav-label-en">Map</span>
        </span>
      </Link>

      <div className="nav-center-camera-wrapper">
        <CameraButton className="nav-center-camera" />
      </div>

      <Link href="/collection" className="bottom-nav-btn nav-right">
        <svg
          className="nav-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M8 6h8M8 10h8M8 14h8" />
        </svg>
        <span className="nav-label-box">
          <span className="nav-label-ja">図鑑</span>
          <span className="nav-label-en">Collection</span>
        </span>
      </Link>
    </footer>
  );
}
