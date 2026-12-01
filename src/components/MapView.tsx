import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

// Real MapLibre map on OpenFreeMap tiles — the same tile source production's
// Outzide/Mapz surface uses (tiles.openfreemap.org). The light basemap is
// darkened with a canvas filter so markers (DOM) stay true-colored.
// No Leaflet anywhere — per the map skill's engine rule.
export default function MapView({
  center = [-122.6784, 45.5152],
  zoom = 11,
  labels = true,
  interactive = true,
  className,
  onReady,
  attribution = "bottom-right",
}: {
  center?: [number, number];
  zoom?: number;
  labels?: boolean;
  interactive?: boolean;
  className?: string;
  onReady?: (map: maplibregl.Map) => void;
  attribution?: "bottom-right" | "top-left";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const readyRef = useRef(onReady);
  readyRef.current = onReady;
  const mapRef = useRef<maplibregl.Map | null>(null);
  const loadedRef = useRef(false);
  const labelsRef = useRef(labels);
  labelsRef.current = labels;

  const applyLabels = (map: maplibregl.Map, show: boolean) => {
    for (const layer of map.getStyle().layers || []) {
      if (layer.type === "symbol") {
        map.setLayoutProperty(layer.id, "visibility", show ? "visible" : "none");
      }
    }
  };

  useEffect(() => {
    if (!ref.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      center,
      zoom,
      interactive,
      attributionControl: false,
      fadeDuration: 0,
    });
    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      attribution === "top-left" ? "top-left" : "bottom-right"
    );
    mapRef.current = map;
    // Darken from the first painted frame, not only after full load —
    // otherwise tiles flash light while the style is still loading.
    map.getCanvas().style.filter =
      "invert(0.92) hue-rotate(185deg) saturate(0.5) brightness(0.92) contrast(1.05)";
    map.on("load", () => {
      loadedRef.current = true;
      applyLabels(map, labelsRef.current);
      readyRef.current?.(map);
    });
    return () => {
      loadedRef.current = false;
      mapRef.current = null;
      map.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Label visibility follows the prop (ZayDark hides every place label).
  useEffect(() => {
    if (mapRef.current && loadedRef.current) applyLabels(mapRef.current, labels);
  }, [labels]);

  return <div ref={ref} className={className} style={{ position: "absolute", inset: 0, background: "var(--z-black)" }} />;
}
