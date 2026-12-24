"""Builds src/data/solar.json from the WattPerWeather repository.

Usage: python scripts/build-map.py path/to/WattPerWeather
County boundaries and solar self-consumption: Generalitat de Catalunya open data (ICAEN).
"""
import json
import math
import sys
from pathlib import Path

root = Path(sys.argv[1])
features = json.loads((root / "web/public/data/comarques.geojson").read_text())["features"]
rows = json.loads((root / "backend/wpw/ingestion/etl/data/self_consumption_snapshot.json").read_text())["rows"]
rows = [r for r in rows if r["technology"] == "solar"]


def simplify(points, tolerance):
    """Douglas-Peucker."""
    if len(points) < 3:
        return points
    (x1, y1), (x2, y2) = points[0], points[-1]
    length = math.hypot(x2 - x1, y2 - y1)
    def distance(p):
        if length == 0:
            return math.hypot(p[0] - x1, p[1] - y1)
        return abs((y2 - y1) * p[0] - (x2 - x1) * p[1] + x2 * y1 - y2 * x1) / length
    index, far = max(enumerate(map(distance, points[1:-1]), 1), key=lambda item: item[1])
    if far <= tolerance:
        return [points[0], points[-1]]
    return simplify(points[: index + 1], tolerance)[:-1] + simplify(points[index:], tolerance)


# Plane coordinates centred on Catalonia: 1000 units from west to east.
lon0, lat0, scale = 1.74, 41.7, 1000 / 3.17
project = lambda lon, lat: ((lon - lon0) * scale, -(lat - lat0) * scale / math.cos(math.radians(lat0)))
years = sorted({r["year"] for r in rows})
counties = []
for feature in features:
    geometry = feature["geometry"]
    polygons = geometry["coordinates"] if geometry["type"] == "MultiPolygon" else [geometry["coordinates"]]
    rings = [[project(*p) for p in polygon[0]] for polygon in polygons]
    ring = max(rings, key=len)
    ring = simplify(ring[: len(ring) // 2 + 1], 2.2)[:-1] + simplify(ring[len(ring) // 2 :], 2.2)
    total, series = 0, []
    for year in years:
        total += sum(r["capacity_mw"] for r in rows if r["county_code"] == feature["properties"]["code"] and r["year"] == year)
        series.append(round(total, 1))
    counties.append({"name": feature["properties"]["name"], "ring": [round(v) for p in ring[:-1] for v in p], "mw": series})
Path("src/data/solar.json").write_text(json.dumps({"years": years, "counties": counties}, ensure_ascii=False, separators=(",", ":")))
print(years, sum(len(c["ring"]) // 2 for c in counties), Path("src/data/solar.json").stat().st_size)
print([(y, round(sum(c["mw"][i] for c in counties))) for i, y in enumerate(years)])
print(sorted(((c["mw"][-1], c["name"]) for c in counties), reverse=True)[:6])
