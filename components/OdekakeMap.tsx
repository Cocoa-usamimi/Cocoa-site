"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import { odekakeSpots, yokohamaCourse } from "@/content/odekake";

export default function OdekakeMap() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;
      if (cancelled || !ref.current) return;

      map = L.map(ref.current, { scrollWheelZoom: false });

      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      const pinIcon = L.divIcon({
        className: "map-pin-wrap",
        html: '<div class="map-pin">♥</div>',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
        popupAnchor: [0, -14],
      });

      const bounds = L.latLngBounds([]);
      for (const spot of odekakeSpots) {
        const marker = L.marker([spot.lat, spot.lng], { icon: pinIcon }).addTo(map);
        marker.bindPopup(
          `<strong>${spot.name}</strong><br><span class="map-popup-date">${spot.date}「${spot.day}」</span><br>${spot.note}`
        );
        bounds.extend([spot.lat, spot.lng]);
      }

      L.polyline(yokohamaCourse, {
        color: "#d96b93",
        weight: 3,
        dashArray: "6 6",
        opacity: 0.8,
      }).addTo(map);

      map.fitBounds(bounds.pad(0.15));
    })();

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, []);

  return <div ref={ref} className="map-canvas" aria-label="おでかけ地図" />;
}
