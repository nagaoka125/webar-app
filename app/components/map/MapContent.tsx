"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  Polyline,
  useMap,
} from "react-leaflet";

import { useEffect, useRef } from "react";
import L from "leaflet";
import { stampSpots } from "@/lib/spots";
import type { StampSpot } from "@/lib/spots";

const createSpotIcon = (image: string, collected: boolean) =>
  L.divIcon({
    className: "spot-photo-marker",
    html: `<span class="spot-photo-marker__frame"><img src="${image}" alt="" />${
      collected ? '<span class="spot-photo-marker__collected">✓</span>' : ""
    }</span>`,
    iconSize: [48, 48],
    iconAnchor: [24, 24],
  });

type Props = {
  collectedIds: string[];
  position: [number, number] | null;
  selectedSpot: StampSpot | null;
  showRoute: boolean;
  routeCoordinates: [number, number][] | null;
  recenterVersion: number;
  onSelectSpot: (spot: StampSpot) => void;
};

function MapController({
  position,
  selectedSpot,
  recenterVersion,
}: {
  position: [number, number] | null;
  selectedSpot: StampSpot | null;
  recenterVersion: number;
}) {
  const map = useMap();
  const centeredOnInitialPosition = useRef(false);
  const previousSpotId = useRef<string | null>(null);
  const previousRecenterVersion = useRef(recenterVersion);

  useEffect(() => {
    if (recenterVersion !== previousRecenterVersion.current) {
      previousRecenterVersion.current = recenterVersion;
      if (position) {
        centeredOnInitialPosition.current = true;
        map.flyTo(position, Math.max(map.getZoom(), 16));
      }
      return;
    }

    if (selectedSpot) {
      if (previousSpotId.current !== selectedSpot.id) {
        previousSpotId.current = selectedSpot.id;
        map.flyTo([selectedSpot.latitude, selectedSpot.longitude], 17);
      }
      return;
    }

    previousSpotId.current = null;

    if (position && !centeredOnInitialPosition.current) {
      centeredOnInitialPosition.current = true;
      map.flyTo(position, 16);
    }
  }, [position, selectedSpot, recenterVersion, map]);

  return null;
}

export default function MapContent({
  collectedIds,
  position,
  selectedSpot,
  showRoute,
  routeCoordinates,
  recenterVersion,
  onSelectSpot,
}: Props) {
  return (
    <MapContainer
      center={[34.7025, 135.4959]}
      zoom={15}
      zoomControl={false}
      style={{
        height: "100%",
        width: "100%",
      }}
    >
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <MapController
        position={position}
        selectedSpot={selectedSpot}
        recenterVersion={recenterVersion}
      />

      {position && (
        <CircleMarker
          center={position}
          radius={10}
          pathOptions={{
            color: "#ffffff",
            weight: 3,
            fillColor: "#2563eb",
            fillOpacity: 1,
          }}
        >
          <Popup>現在地</Popup>
        </CircleMarker>
      )}

      {selectedSpot && position && showRoute && routeCoordinates?.length && (
        <Polyline
          positions={routeCoordinates}
          pathOptions={{
            color: "#2563eb",
            weight: 5,
            opacity: 1,
            dashArray: "",
          }}
        />
      )}

      {/*
        全スポットを表示
      */}
      {stampSpots.map((spot) => {
        const collected = spot.stampId
          ? collectedIds.includes(spot.stampId)
          : false;

        return (
          <Marker
            key={spot.id}
            position={[spot.latitude, spot.longitude]}
            icon={createSpotIcon(spot.image, collected)}
            eventHandlers={{
              click: () => onSelectSpot(spot),
            }}
          >
            <Popup>
              <strong>{spot.name}</strong>
              <p>{spot.stampId ? (collected ? "✓ 獲得済み" : "★ 未獲得") : "スポット"}</p>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}
