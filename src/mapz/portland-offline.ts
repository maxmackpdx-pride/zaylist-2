import type { StyleSpecification } from "maplibre-gl";

export const PORTLAND_OFFLINE_SOURCE = "portland-offline";
export const PORTLAND_OFFLINE_NOTICE = "Limited Portland map · Streets in central Portland only";

// Coordinates are WGS84, ordered west, south, east, north.
export const PORTLAND_OFFLINE_BOUNDS = [-122.90, 45.35, -122.38, 45.68] as const;

export function portlandOfflineStyle(): StyleSpecification {
  // No symbol layers, external sprites or glyphs. ZayDark's no-label rule also
  // applies when the camera leaves the area covered by the bundled geometry.
  return {
    version: 8,
    name: "Portland limited offline map",
    sources: {
      [PORTLAND_OFFLINE_SOURCE]: {
        type: "geojson",
        data: `${import.meta.env.BASE_URL}mapz-offline/portland.geojson`,
        attribution: '<a href="https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/tigerWMS_PhysicalFeatures/MapServer">U.S. Census Bureau, TIGERweb 2026</a>',
      },
    },
    layers: [
      { id: "offline-ground", type: "background", paint: { "background-color": "#14181d" } },
      {
        id: "offline-water", type: "fill", source: PORTLAND_OFFLINE_SOURCE,
        filter: ["==", ["get", "kind"], "water"],
        paint: { "fill-color": "#285267" },
      },
      {
        id: "offline-streets", type: "line", source: PORTLAND_OFFLINE_SOURCE, minzoom: 11,
        filter: ["==", ["get", "kind"], "street"],
        paint: {
          "line-color": "#535c69",
          "line-width": ["interpolate", ["linear"], ["zoom"], 11, 0.5, 15, 1.6, 19, 3.5],
        },
      },
      {
        id: "offline-arterials", type: "line", source: PORTLAND_OFFLINE_SOURCE,
        filter: ["==", ["get", "kind"], "arterial"],
        paint: {
          "line-color": "#78838e",
          "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.5, 12, 1.1, 16, 2.4],
        },
      },
      {
        id: "offline-highways", type: "line", source: PORTLAND_OFFLINE_SOURCE,
        filter: ["==", ["get", "kind"], "highway"],
        paint: {
          "line-color": "#a8afba",
          "line-width": ["interpolate", ["linear"], ["zoom"], 8, 0.8, 12, 1.9, 16, 3.2],
        },
      },
    ],
  };
}
