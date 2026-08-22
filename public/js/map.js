console.log("coordinates:", coordinates);
const lon = coordinates[0];
const lat = coordinates[1];

const map = L.map("map").setView([lat, lon], 13);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

L.marker([lat, lon])
    .addTo(map)
    .bindPopup(`
        <b>${title}</b><br>
        ₹${price}<br>
    `)
    .openPopup();