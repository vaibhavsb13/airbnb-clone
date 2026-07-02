const map = L.map("map").setView([coordinates[1], coordinates[0]], 13);

L.tileLayer(
  `https://maps.geoapify.com/v1/tile/osm-carto/{z}/{x}/{y}.png?apiKey=${api_key}`,
  {
    attribution: "&copy; OpenStreetMap contributors",
  },
).addTo(map);

// const homeIcon = L.icon({
//   iconUrl:
//     "/images/airbnb-a-icon-vector-logo-airbnb-logo-vector-115628719165xnp0e2zd1.png",
//   iconSize: [30, 30],
//   iconAnchor: [15, 30],
//   popupAnchor: [0, -30],
// });

// L.marker([coordinates[1], coordinates[0]], {
//   icon: homeIcon,
// })
//   .addTo(map)
//   .bindPopup(title)
//   .openPopup();

const normalIcon = L.icon({
  iconUrl:
    "/images/airbnb-a-icon-vector-logo-airbnb-logo-vector-115628719165xnp0e2zd1.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -30],
});

const hoverIcon = L.icon({
  iconUrl: "/images/airbnb-icon1720733840.logowik.com.webp",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -30],
});

const marker = L.marker([coordinates[1], coordinates[0]], {
  icon: normalIcon,
})
  .addTo(map)
  .bindPopup(title)
  .openPopup();

marker.on("mouseover", () => {
  marker.setIcon(hoverIcon);
});

marker.on("mouseout", () => {
  marker.setIcon(normalIcon);
});
