// map window display
const map = L.map('map', {
    center: [51.505, -0.09],
    zoom: 13
}) 

// map data, generation with maptiler cloud —— cloud.maptiler.com/maps/streets-v4/
L.tileLayer('https://api.maptiler.com/maps/streets-v4/256/{z}/{x}/{y}.png?key=rDehFu1wbxbkk9mez0QK', {
    attribution: '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>',
}).addTo(map)

// add marker
const marker = L.marker([51.5, -0.09]).addTo(map)