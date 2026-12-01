# Portland fallback geography

The bundled WGS84 GeoJSON comes from the U.S. Census Bureau’s [TIGERweb Physical Features service](https://tigerweb.geo.census.gov/arcgis/rest/services/TIGERweb/tigerWMS_PhysicalFeatures/MapServer). This is the January 1, 2026 vintage, retrieved November 29, 2026. The map uses feature geometry only. The [TIGER/Line technical documentation, section 1](https://www2.census.gov/geo/pdfs/maps-data/data/tiger/tgrshp2023/TGRSHP2023_TechDoc.pdf) describes public use and attribution.

| Feature | Service layer | Selection | Extent |
| --- | --- | --- | --- |
| Major waterways | 12, Areal Hydrography | `AREAWATER >= 75000` | Metro |
| Highways | 1, Primary Roads | All intersecting features | Metro |
| Arterials | 3, Secondary Roads | All intersecting features | Metro |
| Selected local streets | 5, Local Roads | `MTFCC = 'S1400'` | Central Portland |

Metro bounds are west −122.90, south 45.35, east −122.38, north 45.68. The central Portland bounds are west −122.71, south 45.487, east −122.625, north 45.555. The Census queries used EPSG:4326 and maximum angular offsets of 0.00005°, 0.00012°, 0.00008° and 0.00004° respectively. GDAL repaired water rings and clipped each layer to its stated extent. The file contains 38 source water features and geometry from 63 primary road, 267 secondary road and 1,594 local road records. Coordinate precision is five to six decimal places.

Coverage ends at those boundaries. This simplified geography supports orientation during an outage. It has no addresses, live conditions or turn-by-turn routing.
