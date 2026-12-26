"use client";

import { useEffect, useRef } from "react";
import type { ExpressionSpecification, FilterSpecification } from "@maplibre/maplibre-gl-style-spec";
import { site, type Locale } from "@/config/site";
import { trackAnalyticsEvent } from "@/config/analytics";

// Coordinates match the verified HAKU HOSTEL pin from its Google Maps place URL.
const hostelCoordinates: [number, number] = [-77.0418517, -12.1204657];

function initialView(width: number) {
  if (width < 480) {
    return { center: [-77.04055, -12.12047] as [number, number], zoom: 14.8 };
  }
  if (width < 850) {
    return { center: [-77.04065, -12.12047] as [number, number], zoom: 15 };
  }
  return { center: [-77.0408, -12.12047] as [number, number], zoom: 15.25 };
}

function styleMap(map: import("maplibre-gl").Map) {
  const localName: ["coalesce", ["get", string], ["get", string], ["get", string], ["get", string], ["get", string]] = [
    "coalesce", ["get", "name"], ["get", "name:es"], ["get", "name:latin"], ["get", "name_en"], ["get", "name:en"],
  ];
  for (const layer of map.getStyle().layers) {
    const id = layer.id.toLowerCase();
    if (layer.type === "background") map.setPaintProperty(layer.id, "background-color", "#f6f8f5");
    if (layer.type === "fill") {
      if (/^water(?:-|$)/.test(id)) map.setPaintProperty(layer.id, "fill-color", "#a8d2e4");
      else if (/park|grass|wood|forest|landcover/.test(id)) map.setPaintProperty(layer.id, "fill-color", /wood|forest/.test(id) ? "#c4dcbc" : "#d1e5ca");
      else if (/building/.test(id)) {
        map.setPaintProperty(layer.id, "fill-color", "#eef0ed");
        map.setPaintProperty(layer.id, "fill-outline-color", "#dfe4df");
      } else if (/residential|suburb/.test(id)) map.setPaintProperty(layer.id, "fill-color", "#f2f4f1");
    }
    if (layer.type === "fill-extrusion" && /building/.test(id)) {
      map.setPaintProperty(layer.id, "fill-extrusion-color", "#eef0ed");
      map.setPaintProperty(layer.id, "fill-extrusion-opacity", 0.65);
    }
    if (layer.type === "line") {
      if (/waterway/.test(id)) map.setPaintProperty(layer.id, "line-color", "#8ebdd1");
      else if (/casing/.test(id)) map.setPaintProperty(layer.id, "line-color", /primary|trunk|motorway|secondary/.test(id) ? "#c1c9c7" : "#d4d9d7");
      else if (/highway-(?:minor|secondary-tertiary|primary|trunk|motorway|link)/.test(id)) map.setPaintProperty(layer.id, "line-color", "#ffffff");
      else if (/highway-path/.test(id)) map.setPaintProperty(layer.id, "line-color", "#bdcbbf");
    }
    if (layer.type === "symbol") {
      if (/highway-name|poi|label_(?:other|village|town|city|state)|water_name|waterway_line_label/.test(id) && layer.layout?.["text-field"]) {
        map.setLayoutProperty(layer.id, "text-field", localName);
      }
      if (layer["source-layer"] === "poi" && layer.layout?.["text-field"]) {
        map.setLayoutProperty(layer.id, "text-field", [
          "case",
          ["==", ["get", "name"], "Backpacker's Family Club"],
          "Great Partners hostel",
          localName,
        ]);
      }
      if (/highway-name|poi|label_(?:other|village|town|city|state)/.test(id)) map.setPaintProperty(layer.id, "text-color", "#26343a");
      if (layer["source-layer"] === "poi") {
        const existingFilter = layer.filter;
        const duplicateHakuFilter: FilterSpecification = [
          "!",
          ["in", ["get", "name"], ["literal", ["Haku Hostel", "Haku Hostel Lima", "HAKU HOSTEL", "HAKU HOSTEL Lima"]]],
        ];
        if (existingFilter === false) continue;
        const combinedFilter: FilterSpecification = [
          "all",
          ...(Array.isArray(existingFilter) ? [existingFilter as ExpressionSpecification] : []),
          duplicateHakuFilter,
        ];
        map.setFilter(layer.id, combinedFilter);
      }
    }
  }
}

export function LocationMap({ locale }: { locale: Locale }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let disposed = false;
    let map: import("maplibre-gl").Map | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let failTimer: ReturnType<typeof setTimeout> | undefined;
    const setFallback = () => { if (!disposed) container.dataset.fallback = "true"; };

    const initialize = async () => {
      try {
        const maplibre = await import("maplibre-gl");
        if (disposed) return;
        maplibre.setWorkerUrl(new URL("/vendor/maplibre/maplibre-gl-worker.mjs", window.location.origin).href);
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl2") && !probe.getContext("webgl")) { setFallback(); return; }
        const view = initialView(container.clientWidth);
        map = new maplibre.Map({
          container,
          style: "https://tiles.openfreemap.org/styles/bright",
          center: view.center,
          zoom: view.zoom,
          attributionControl: {},
          cooperativeGestures: true,
          touchPitch: false,
        });
        if (matchMedia("(pointer: coarse)").matches) map.dragPan.disable();
        map.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");

        const markerAnchor = document.createElement("div");
        markerAnchor.className = "haku-map-marker-anchor";
        const marker = document.createElement("button");
        marker.type = "button";
        marker.className = "haku-map-marker";
        marker.setAttribute("aria-label", locale === "es" ? "HAKU HOSTEL, ver dirección" : "HAKU HOSTEL, view address");
        const photoFrame = document.createElement("span");
        photoFrame.className = "haku-map-marker-photo";
        const photo = document.createElement("img");
        photo.src = site.images.entrance;
        photo.alt = "";
        photoFrame.append(photo);
        const markerLabel = document.createElement("span");
        markerLabel.className = "haku-map-marker-label";
        markerLabel.textContent = "HAKU HOSTEL";
        marker.append(photoFrame, markerLabel);
        markerAnchor.append(marker);
        const content = document.createElement("div");
        content.className = "haku-map-popup";
        const title = document.createElement("strong");
        title.textContent = "HAKU HOSTEL";
        const address = document.createElement("p");
        address.textContent = site.address;
        content.append(title, address);
        const popup = new maplibre.Popup({ offset: 30, closeButton: true, closeOnClick: false }).setDOMContent(content);
        marker.addEventListener("click", () => popup.isOpen() ? popup.remove() : popup.setLngLat(hostelCoordinates).addTo(map!));
        new maplibre.Marker({ element: markerAnchor, anchor: "bottom" }).setLngLat(hostelCoordinates).addTo(map);

        map.on("load", () => {
          if (!map) return;
          styleMap(map);
          map.resize();
        });
        failTimer = setTimeout(() => { if (!map?.isStyleLoaded()) setFallback(); }, 12000);
        resizeObserver = new ResizeObserver(() => map?.resize());
        resizeObserver.observe(container);
      } catch {
        setFallback();
      }
    };

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        observer.disconnect();
        void initialize();
      }
    }, { rootMargin: "300px 0px" });
    observer.observe(container);
    return () => {
      disposed = true;
      observer.disconnect();
      resizeObserver?.disconnect();
      if (failTimer) clearTimeout(failTimer);
      map?.remove();
    };
  }, [locale]);

  return <div className="editorial-map" ref={containerRef} role="region" aria-label={locale === "es" ? "Mapa de ubicación de HAKU HOSTEL" : "HAKU HOSTEL location map"}>
    <div className="map-fallback"><strong>HAKU HOSTEL</strong><span>{site.address}</span><a href={site.googleMapsUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackAnalyticsEvent("directions_click", { button_location: "map_fallback" })}>{locale === "es" ? "Abrir indicaciones en Google Maps" : "Get directions in Google Maps"}</a></div>
  </div>;
}
