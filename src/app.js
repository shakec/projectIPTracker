// making api keys global
const MyAPIKeyIP = globalThis.config?.MyAPIKeyIP ?? ''
const MyAPIKeyMap = globalThis.config?.MyAPIKeyMap ?? ''

// creating variables
const ipSearch = document.getElementById('ip-search')
const searchForm = document.getElementById('search-container')
const addressDisplay = document.getElementById('address-display')
const locationDisplay = document.getElementById('location-display')
const timezoneDisplay = document.getElementById('timezone-display')
const ispDisplay = document.getElementById('isp-display')

// map window display
const map = L.map('map').setView([35.2271, -80.8431], 13) 

// map data, generation with maptiler cloud —— cloud.maptiler.com/maps/streets-v4/
L.tileLayer(`https://api.maptiler.com/maps/streets-v4/256/{z}/{x}/{y}.png?key=${MyAPIKeyMap}`, {
    maxZoom: 19,
    attribution: '<a href="https://www.maptiler.com/copyright/" target="_blank">&copy; MapTiler</a> <a href="https://www.openstreetmap.org/copyright" target="_blank">&copy; OpenStreetMap contributors</a>',
}).addTo(map)

// add marker
const marker = L.marker([35.2271, -80.8431]).addTo(map)

function mapArea(lat, lng) {
    if (typeof lat !== 'number' || typeof lng !== 'number') return
    const newCoords = [lat, lng];
    map.setView(newCoords, 14); // Moves the map camera
    marker.setLatLng(newCoords); // Moves the existing pin
}

function isDomain(value) {
    return /[a-zA-Z]/.test(value) && !/^(\d{1,3}\.){3}\d{1,3}$/.test(value)
}

// displaying results **found a cool shorthand way to write ipAddress.textContent = ipAddress.textContent + data.ip
function displayResults(data) {
    const loc = data.location ?? {}
    const locationParts = [loc.city, loc.region, loc.postalCode, loc.country].filter(Boolean)
     
    addressDisplay.textContent = data.ip || 'Unavailable'
    locationDisplay.textContent = locationParts.join(', ') || 'Unavailable'
    timezoneDisplay.textContent = loc.timezone ? `UTC ${loc.timezone}` : 'Unavailable'
    ispDisplay.textContent = data.isp || 'Unavailable'
    
    mapArea(loc.lat, loc.lng)
}

async function fetchIPData(query = '') {
    const url = new URL('https://geo.ipify.org/api/v2/country,city')
    url.searchParams.set('apiKey', MyAPIKeyIP)

    // defining variable to set up a conditional to check for whitespace 
    const trimmed = query.trim()
    if (trimmed) {
        url.searchParams.set(isDomain(trimmed) ? 'domain' : 'ipAddress', trimmed)
    }
    
    // throw error if fetching fails 
    const response = await fetch(url)
    const data = await response.json()
    if (!response.ok || !data.ip) {
        throw new Error(data.messages || `The request timedout (${response.status})`)
    }
    return data
}

async function runLookup(query = '') {
    try {
        const data = await fetchIPData(query)
        displayResults(data)
    } catch (error) {
        console.error('Error: ', error)
    }
}

// switch from wiring the button event listen to the whole container
searchForm?.addEventListener('submit', (event) => {
    event.preventDefault()
    runLookup(ipSearch.value)
})

window.addEventListener('DOMContentLoaded', () => {
    map.invalidateSize()
    runLookup()
})
