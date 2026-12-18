// hiding api key, decided to move here so it isn't global
const myKey = config.MyAPIKey

// creating variables
const ipSearch = document.getElementById('ip-search')
const ipAddress = document.getElementById('ip-address')
const ipLocation = document.getElementById('ip-location')
const ipTimezone = document.getElementById('ip-timezone')
const ipISP = document.getElementById('ip-isp')
const btn = document.getElementById('icon-btn')

// map window display
const map = L.map('map').setView([39.9526, -75.1652], 13) 

// map data, generation with maptiler cloud —— cloud.maptiler.com/maps/streets-v4/
L.tileLayer(`https://api.maptiler.com/maps/streets-v4/256/{z}/{x}/{y}.png?key=${myKey}`, {
    maxZoom: 19,
    attribution: '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>',
}).addTo(map)

// add marker
const marker = L.marker([39.9526, -75.1652]).addTo(map)

// move marker to location
function moveMapMarker(lat, lng) {
    const newCoords = [lat, lng]
    map.setView(newCoords, 14) // pans map window
    marker.setLatlng(newCoords) // resets marker
}

// displaying results **found a cool shorthand way to write ipAddress.textContent = ipAddress.textContent + data.ip
function displayResults(data) {
    const location = data.location
    const locationParts = [
        location.city,
        location.region,
        location.country,
        location.postalCode
    ].filter(Boolean)

    ipAddress.textContent = data.ip || 'Unavailable'
    ipLocation.textContent = locationParts.join(', ') || 'Unavailable'
    ipTimezone.textContent = location.timezone ? `UTC ${location.timezone}` : 'Unavailable'
    ipISP.textContent = data.isp || 'Unavailable'

    let lat = data.latitude
    let lng = data.longitude

    mapArea(lat, lng)
}

// add api url
const apiUrl = `https://geo.ipify.org/api/v2/country?apiKey=${myKey}&ipAddress=${ipSearch.value}`

// fetch api ip geolocation data
async function getIPData(searchQuery = "", isDomain = false) {

    // adding search term
    if(searchQuery) {
        const param = isDomain ? "domain" : "ipAddress"
        url += `&${param} = ${searchQuery}`
    }
    
    // Run when the pages loads
    window.addEventListener("DOMContentLoaded", async() => {
        const data = await getIPData()
        displayResults(data)
    })
    
    // wiring the button to event listen
    btn.addEventListener('click', (event) => {
        event.preventDefault()
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                if(data.ip !== undefined){
                    displayResults(data)
                } else {
                    alert("Enter a valid IP address.")
                }
            },
            ipAddress.textContent = "",
            ipLocation.textContent = "",
            ipTimezone.textContent = "",
            ipISP.textContent = ""
        )
    })

    const response = await fetch(apiUrl)
    const data = await response.json()
    return data;
}

