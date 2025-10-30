# OSRM Data

Place the extracted OSRM data bundle for Tunisia in this directory before running `docker compose`.
The API container expects the file `tunisia.osrm` to be present at runtime. You can generate it by
following the official OSRM documentation:

```
mkdir -p osrm
cd osrm
wget https://download.geofabrik.de/africa/tunisia-latest.osm.pbf
docker run -t -v $PWD:/data ghcr.io/project-osrm/osrm-backend osrm-extract -p /opt/car.lua /data/tunisia-latest.osm.pbf
docker run -t -v $PWD:/data ghcr.io/project-osrm/osrm-backend osrm-partition /data/tunisia-latest.osrm
docker run -t -v $PWD:/data ghcr.io/project-osrm/osrm-backend osrm-customize /data/tunisia-latest.osrm
mv tunisia-latest.osrm tunisia.osrm
```
