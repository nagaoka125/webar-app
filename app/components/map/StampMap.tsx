"use client";

import dynamic from "next/dynamic";
import { useState, useEffect, useRef } from "react";
import { STAMPS } from "@/lib/stamps";
import type { StampSpot } from "@/lib/spots";
import { useCollectedStamps } from "@/hooks/useCollectedStamps";

const MapContent = dynamic(
  () => import("./MapContent"),
  {
    ssr: false,
    loading: () => <p>地図を読み込んでいます...</p>,
  }
);

type TravelMode = "walk" | "bike";

type RoutePreview = {
  spot: StampSpot;
  distanceMeters: number;
  durationMinutes: number;
  isLoading?: boolean;
};

type LastRoutedLocation = {
  spotId: string;
  position: [number, number];
};

const ROUTE_REFRESH_DISTANCE_METERS = 25;

type RouteResult = {
  coordinates: [number, number][];
  distanceMeters: number;
  durationSeconds: number;
};

type RouteCandidate = {
  geometry?: {
    coordinates: [number, number][];
  };
  distance?: number;
  duration?: number;
  legs?: Array<{
    steps?: Array<{
      name?: string;
      ref?: string;
      speed?: number;
      distance?: number;
      maneuver?: {
        type?: string;
        modifier?: string;
      };
    }>;
  }>;
};

const buildRouteResult = (route: RouteCandidate): RouteResult => {
  const coordinates = route.geometry?.coordinates.map(
    ([lon, lat]: [number, number]) => [lat, lon] as [number, number]
  ) ?? [];

  return {
    coordinates,
    distanceMeters: route.distance ?? 0,
    durationSeconds: route.duration ?? 0,
  };
};

const findBestRoute = async (
  mode: TravelMode,
  from: [number, number],
  to: [number, number]
): Promise<RouteResult> => {
  const [fromLat, fromLon] = from;
  const [toLat, toLon] = to;

  // 移動手段に応じて接続先を切り替える
  const server =
    mode === "bike"
      ? "routed-bike"
      : "routed-foot";

  const url =
    `https://routing.openstreetmap.de/${server}` +
    `/route/v1/driving/` +
    `${fromLon},${fromLat};${toLon},${toLat}` +
    `?geometries=geojson` +
    `&overview=full` +
    `&steps=true` +
    `&alternatives=true`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("経路の取得に失敗しました");
  }

  const data = await response.json();

  if (data.code !== "Ok" || !data.routes?.length) {
    throw new Error(
      data.message ?? "経路が見つかりませんでした"
    );
  }

  // OSRMが返す推奨ルートを使用
  const route = data.routes[0];

  return buildRouteResult(route);
};

const fetchRoute = async (
  mode: TravelMode,
  from: [number, number],
  to: [number, number]
): Promise<RouteResult> => {
  return findBestRoute(mode, from, to);
};

const getDistanceMeters = (
  from: [number, number],
  to: [number, number]
) => {
  const toRadians = (value: number) => (value * Math.PI) / 180;
  const earthRadius = 6371000;

  const lat1 = toRadians(from[0]);
  const lon1 = toRadians(from[1]);
  const lat2 = toRadians(to[0]);
  const lon2 = toRadians(to[1]);

  const deltaLat = lat2 - lat1;
  const deltaLon = lon2 - lon1;

  const a =
    Math.sin(deltaLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(deltaLon / 2) ** 2;

  return 2 * earthRadius * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const formatDistance = (meters: number) => {
  if (meters >= 1000) {
    return `${(meters / 1000).toFixed(1)} km`;
  }

  return `${Math.round(meters)} m`;
};

const formatDuration = (minutes: number) => `${minutes} 分`;

const getModeLabel = (mode: TravelMode) => {
  if (mode === "bike") return "自転車";
  return "徒歩";
};

export default function StampMap() {
  const { collectedIds, ready } = useCollectedStamps();

  const [position, setPosition] =
    useState<[number, number] | null>(null);
  const [recenterVersion, setRecenterVersion] = useState(0);

  const [selectedSpot, setSelectedSpot] =
    useState<StampSpot | null>(null);

  const [routePreview, setRoutePreview] =
    useState<RoutePreview | null>(null);

  const [showRoute, setShowRoute] = useState(false);
  const [displayedRoute, setDisplayedRoute] = useState<{
    distanceMeters: number;
    durationMinutes: number;
    mode: TravelMode;
  } | null>(null);
  const [routeCoordinates, setRouteCoordinates] =
    useState<[number, number][] | null>(null);
  const [travelMode, setTravelMode] =
    useState<TravelMode>("bike");
  const lastRoutedLocationRef = useRef<LastRoutedLocation | null>(null);
  const routeRequestIdRef = useRef(0);

  const collectedCount = collectedIds.length;

  const progress = STAMPS.length
    ? Math.round(
        (collectedCount / STAMPS.length) * 100
      )
    : 0;

  useEffect(() => {
    if (!navigator.geolocation) {
      console.error("位置情報に対応していません");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        setPosition([
          pos.coords.latitude,
          pos.coords.longitude,
        ]);
      },
      (error) => {
        console.error("現在地の取得に失敗しました:", error);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 15000,
      }
    );
    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  const getCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([
          pos.coords.latitude,
          pos.coords.longitude,
        ]);
        setRecenterVersion((version) => version + 1);
      },
      () => {
        alert("現在地を取得できませんでした");
      }
    );
  };

  const prepareRoutePreview = async (spot: StampSpot, mode: TravelMode=travelMode) => {
    if (!position) {
      alert("現在地が取得できていないため、経路を表示できません。");
      return;
    }

    setSelectedSpot(spot);
    setRoutePreview({
      spot,
      distanceMeters: 0,
      durationMinutes: 0,
      isLoading: true,
    });
    setShowRoute(false);
    const requestId = ++routeRequestIdRef.current;
    lastRoutedLocationRef.current = {
      spotId: spot.id,
      position,
    };

    try {
      const result = await fetchRoute(
        mode,
        position,
        [spot.latitude, spot.longitude]
      );

      if (requestId !== routeRequestIdRef.current) return;

      setRoutePreview({
        spot,
        distanceMeters: result.distanceMeters,
        durationMinutes: Math.max(
          1,
          Math.round(result.durationSeconds / 60)
        ),
      });
      setDisplayedRoute({
        distanceMeters: result.distanceMeters,
        durationMinutes: Math.max(1, Math.round(result.durationSeconds / 60)),
        mode,
      });
      setRouteCoordinates(result.coordinates);
    } catch (error) {
      console.error(error);
      const fallbackDistance = getDistanceMeters(
        position,
        [spot.latitude, spot.longitude]
      );

      if (requestId !== routeRequestIdRef.current) return;

      setRoutePreview({
        spot,
        distanceMeters: fallbackDistance,
        durationMinutes: Math.max(
          1,
          Math.round(fallbackDistance / (mode === "bike" ? 180 : 80))
        ),
      });
      setDisplayedRoute({
        distanceMeters: fallbackDistance,
        durationMinutes: Math.max(
          1,
          Math.round(fallbackDistance / (mode === "bike" ? 180 : 80))
        ),
        mode,
      });
      setRouteCoordinates([
        position,
        [spot.latitude, spot.longitude],
      ]);
    }
  };

  useEffect(() => {
    if (!showRoute || !selectedSpot || !position) return;

    const lastRoutedLocation = lastRoutedLocationRef.current;
    const movedEnough =
      !lastRoutedLocation ||
      lastRoutedLocation.spotId !== selectedSpot.id ||
      getDistanceMeters(lastRoutedLocation.position, position) >=
        ROUTE_REFRESH_DISTANCE_METERS;

    if (!movedEnough) return;

    const destination: [number, number] = [
      selectedSpot.latitude,
      selectedSpot.longitude,
    ];
    const requestId = ++routeRequestIdRef.current;
    lastRoutedLocationRef.current = {
      spotId: selectedSpot.id,
      position,
    };

    const refreshRoute = async () => {
      try {
        const result = await fetchRoute(travelMode, position, destination);
        if (requestId !== routeRequestIdRef.current) return;

        setRouteCoordinates(result.coordinates);
        setDisplayedRoute({
          distanceMeters: result.distanceMeters,
          durationMinutes: Math.max(
            1,
            Math.round(result.durationSeconds / 60)
          ),
          mode: travelMode,
        });
      } catch (error) {
        console.error("現在地からの経路更新に失敗しました:", error);
        if (requestId !== routeRequestIdRef.current) return;

        const fallbackDistance = getDistanceMeters(position, destination);
        setRouteCoordinates([position, destination]);
        setDisplayedRoute({
          distanceMeters: fallbackDistance,
          durationMinutes: Math.max(
            1,
            Math.round(fallbackDistance / (travelMode === "bike" ? 180 : 80))
          ),
          mode: travelMode,
        });
      }
    };

    void refreshRoute();
  }, [position, selectedSpot, showRoute, travelMode]);

  const confirmRouteDisplay = () => {
    if (!routePreview) return;

    setShowRoute(true);
    setRoutePreview(null);
  };

  const closeRoutePreview = () => {
    routeRequestIdRef.current += 1;
    lastRoutedLocationRef.current = null;
    setRoutePreview(null);
    setShowRoute(false);
    setSelectedSpot(null);
    setRouteCoordinates(null);
    setDisplayedRoute(null);
  };

  const openGoogleMapsRoute = (spot: StampSpot) => {
    const origin = position
      ? `&origin=${position[0]},${position[1]}`
      : "";

    const mode = travelMode === "bike" ? "bicycling" : "walking";
    const url =
      `https://www.google.com/maps/dir/?api=1` +
      `&destination=${spot.latitude},${spot.longitude}` +
      `${origin}&travelmode=${mode}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (!ready) {
    return <p>読み込み中...</p>;
  }

  return (
    <main className="stamp-map-page">
      <div className="map-container">
        <header className="map-header">
          <div>
            <h2>スタンプラリー</h2>
            <p>
              {collectedCount} / {STAMPS.length} 個獲得
            </p>
          </div>

          <div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span>{progress}%</span>
          </div>
        </header>

        <MapContent
          collectedIds={collectedIds}
          position={position}
          selectedSpot={selectedSpot}
          showRoute={showRoute}
          routeCoordinates={routeCoordinates}
          recenterVersion={recenterVersion}
          onSelectSpot={prepareRoutePreview}
        />

        <button
          className="current-location-button"
          onClick={getCurrentLocation}
        >
          📍 現在地
        </button>

        {selectedSpot && showRoute && displayedRoute && (
          <div className="map-route-summary" aria-live="polite">
            <div className="route-stat-row">
              <span>距離</span>
              <strong>{formatDistance(displayedRoute.distanceMeters)}</strong>
            </div>
            <div className="route-stat-row">
              <span>{getModeLabel(displayedRoute.mode)}時間</span>
              <strong>{formatDuration(displayedRoute.durationMinutes)}</strong>
            </div>
          </div>
        )}
      </div>

      {routePreview && (
        <div className="route-confirm-overlay">
          <div className="route-confirm-modal">
            <h3>経路を表示しますか？</h3>

            <div className="route-confirm-content">
              <p className="route-confirm-label">
                {routePreview.spot.name}
              </p>

              <div className="route-mode-select-wrap">
                <label htmlFor="travel-mode">移動手段</label>
                <select
                  id="travel-mode"
                  value={travelMode}
                  onChange={(e) => {
                    const nextMode = e.target.value as TravelMode;
                    setTravelMode(nextMode);
                    prepareRoutePreview(routePreview.spot, nextMode);
                  }}
                >
                  <option value="bike">自転車</option>
                  <option value="walk">徒歩</option>
                </select>
              </div>

              <div className="route-stat-row">
                <span>距離</span>
                <strong>
                  {routePreview.isLoading
                    ? "計算中..."
                    : formatDistance(routePreview.distanceMeters)}
                </strong>
              </div>

              <div className="route-stat-row">
                <span>{getModeLabel(travelMode)}時間</span>
                <strong>
                  {routePreview.isLoading
                    ? "計算中..."
                    : formatDuration(routePreview.durationMinutes)}
                </strong>
              </div>
            </div>

            <div className="route-confirm-actions">
              <button
                className="route-cancel-button"
                onClick={() => setRoutePreview(null)}
              >
                キャンセル
              </button>

              <button
                className="route-accept-button"
                onClick={confirmRouteDisplay}
                disabled={routePreview.isLoading}
              >
                {routePreview.isLoading ? "計算中..." : "経路を表示"}
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedSpot && !routePreview && (
        <div className="spot-detail">
          <button
            className="close-button"
            onClick={closeRoutePreview}
          >
            ×
          </button>

          <h3>{selectedSpot.name}</h3>

          <p>{selectedSpot.description}</p>

          <p>
            {selectedSpot.stampId && collectedIds.includes(selectedSpot.stampId)
              ? "✓ スタンプ獲得済み"
              : selectedSpot.stampId
                ? "★ スタンプ未獲得"
                : "スタンプ対象外のスポット"}
          </p>

          <button
            className="route-button"
            onClick={() => prepareRoutePreview(selectedSpot)}
          >
            🗺 {getModeLabel(travelMode)}で経路を表示
          </button>

          <button
            className="route-button alt"
            onClick={() => openGoogleMapsRoute(selectedSpot)}
          >
            🚶 Googleマップで開く
          </button>
        </div>
      )}
    </main>
  );
}
