// Minimalistický styl mapy bez popisků: tmavý oceán, krémová pevnina, jemné hranice.
window.MAP_STYLE = {
  version: 8,
  sources: {
    ofm: { type: "vector", url: "https://tiles.openfreemap.org/planet" }
  },
  layers: [
    { id: "land", type: "background", paint: { "background-color": "#efe5d0" } },
    {
      id: "forest", type: "fill", source: "ofm", "source-layer": "landcover",
      filter: ["in", "class", "wood", "grass"],
      paint: { "fill-color": "#d9dfbf", "fill-opacity": 0.7 }
    },
    {
      id: "ice", type: "fill", source: "ofm", "source-layer": "landcover",
      filter: ["==", "class", "ice"],
      paint: { "fill-color": "#fbfaf6" }
    },
    {
      id: "water", type: "fill", source: "ofm", "source-layer": "water",
      paint: { "fill-color": "#16325c" }
    },
    {
      id: "borders", type: "line", source: "ofm", "source-layer": "boundary",
      filter: ["all", ["==", "admin_level", 2], ["!=", "maritime", 1]],
      paint: {
        "line-color": "#b9a98a", "line-opacity": 0.55,
        "line-width": ["interpolate", ["linear"], ["zoom"], 1, 0.4, 6, 1.2]
      }
    }
  ]
};
