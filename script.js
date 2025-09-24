// Ativar animações AOS
AOS.init({
  duration: 1000,
  once: true
});

// Criar mapa Leaflet
var map = L.map('map').setView([-15.77972, -47.92972], 4); // Brasil centralizado

// Adicionar camada do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Marcadores de exemplo
L.marker([-30.0346, -51.2177]).addTo(map).bindPopup('Porto Alegre - RS');
L.marker([-23.5505, -46.6333]).addTo(map).bindPopup('São Paulo - SP');
L.marker([-8.0476, -34.8770]).addTo(map).bindPopup('Recife - PE');
