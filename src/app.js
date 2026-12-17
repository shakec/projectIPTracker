// hiding api key
const myKey = config.MyAPIKey

// creating variables
let ipSearch = document.getElementById('ip-search')
let ipAddress = document.getElementById('ip-address')
let ipLocation = document.getElementById('ip-location')
let ipTimezone = document.getElementById('ip-timezone')
let ipISP = document.getElementById('ip-isp')
const btn = document.getElementById('icon-btn')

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

// fetch api ip geolocation data
// base url: https://geo.ipify.org/api/v2/country?apiKey=at_HTjAHXgzADmwUdGUhk95FtQpqeIul&ipAddress=8.8.8.8

// wire the input to the api with a function?

const apiUrl = `https://geo.ipify.org/api/v2/country?apiKey=${myKey}&ipAddress=${ipSearch.value}`

fetch(`https://geo.ipify.org/api/v2/country?apiKey=${myKey}`)
    .then(response => response.json())
    .then(data => console.log("Fetched data: ", data))
    .catch(error => console.error("Fetch error: ", error))

// displaying results **found a cool shorthand way to write ipAddress.textContent = ipAddress.textContent + data.ip
function displayResults(data) {
    ipAddress.textContent += data.ip
    ipLocation.textContent += `${data.city}, ${data.country_name}, ${data.zipcode}`
    ipTimezone.textContent += data.time_zone.offset
    ipISP.textContent += data.isp

    let lat = data.latitude
    let long = data.longitude

    mapArea(lat, long)
}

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
    )
})
