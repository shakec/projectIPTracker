# IP *don't* C U | IP Address Tracker

url: [Project IP Address Tracker](https://shakec.github.io/projectIPTracker/)

This project although really fun was stressful; jumping right into the deep end of API was not the business but I did learn a thing or two. I feel more and more like an engineer as I stare at documentation, though I must admit, I did not immediately understand how [IPify](https://geo.ipify.org/) initially fit into this project, more on this later. I chose the IP Tracker because I thought it would be a good challenge with an okay amount of difficulty, but I needed more help than I was prepared for. I had to look at videos to get my barrings with using Leaflet and IPify. So, here are a few of my insights and challenges, with each step:

## HTML
The html, very straight forward, I'm feeling like an ace at the file structure—going in adding all the necessary containers with semantic html—it's starting to feel like second nature. I went into the file they provided, made a copy (so that I didn't affect the original—just in case) and then knowing that I would use tailwind or bootstrap, immediately started rearranging and creating the necessary id's and classes. I of course made strategic decisions based on the mock they provided, which I hesitated a bit, wondering if I should have paid for pro for the chance at the Figma file (I did not do it).

Now, the CDNs though... I got tripped up a bit at this point, after I got the file set up. Looking at the Leaflet API, I searched google a bit and then went to trusty ol' YouTube and I found a great reference: [Leaflet Tutorial 1: Create a map with a marker using JavaScript](https://youtu.be/wVnimcQsuwk?si=AvzF869n4k3S4in1) by MapTiler, which is where I got the link for my cool looking map—I think I had the best looking map 😁. This tutorial helped me find the CDN for the html file because I didn't know what I was looking at, at first, even though this was the easier part of my journey. Even though the creator put it all inside the html file, it was still helpful to know the syntax for the js.

## CSS
Firstly, I wasn't planning on using any css because I wanted the styling to be quick and effortless; but there was a lot of effort... more than I planned. I started out with tailwind, but quickly moved to bootstrap because I didn't initially think I wanted all that customization—I was shortsighted; too hasty. Styling got complicated. At first, the map wasn't showing, and after some time I found that it was because I didn't give my map section `section id="map-display"` a size... I gave myself the whole first day with css and I'm happy for that.

There is a gap between the top half with the image and the map section. I struggled with the z-index and getting the "info card" (`section id=floating-info`) to position above both. Also in that section the grid wasn't gridding, and the submit button I jimmy-rigged it to be on the same line as the input. I thought about using a form but decided against it only to realize closer to the end of the project that I needed it to style with more control.

Tuesday was over, and I missed my goal to be done with styling. Wednesday, I have to make something shake with JS and the API.

I came back to it Thursday night to Friday morning. There was a point where I asked copilot to help me with my map displaying and when it answered it changed out a lot of my code. I had to delete a lot of it and go back to what I had before it happened but it changed all of my files. I did a bootleg save by copying all of my code and stashing it in a textEdit doc just in case something weird happend. Happy I did that.

## JavaScript
Started off in good shape:
- created my variables with `getElementById()` the easy part
- set up the map variable `const map = L.map('map').setView([*here I copied some random info that ended up in London*])` which the YT vid helped me through
- added the `L.tileLayer({...}).addTo(map)` which originally had my API key from IPify because I didn't know that the one from MapTiler was a real key or the one that I needed to use here. Before I found out that it was, my map had disappeared and I couldn't find the reason. It wasn't until many code later, and reaching out to Terrell for help that I found that I was not using the right key—by this time I had learned that I can hide my key by creating a config or env file... I chose the config.js to store it. I needed help with all of it but creating my `function mapArea(lat, lng){}` and `function displayResults(data){}` I needed help with the most (you will see the many revisions) Terrell and google helped me out a lot.

I also tried a get request because I liked how Paul did it and thought it would be an easy way to fetch the api needed from IPify:
`fetch('adding my api here')
    .then(response => response.json())
    .then(data => console.log("Fetched data: ", data))
    .catch(error => console.error("Fetch error:", error))`
but this was not the ideal way to do it, which led me to the async function, which I wanted to avoid, not sure why, but I did.
  
### API Leaflet
At the start of the project, once I got rolling, I attempted using their beta release, 2.0, but this was not working for me. I did not give myself the time to understand it, so I switched to the stable release which I believe was easier to follow, for me. I stared at
`L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png?{foo}', {foo: 'bar', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'}).addTo(map);
`
for a while until the YT vid explained that this is what I needed to move forward. I really don't think I fully understood/understand the documentation but I hope to look at it more closely because there is so much there. Will be useful for something in the future.

### MapTiler
MapTiler `cloud.maptiler.com` was a breeze to use especially with their tutorial... I should have continued watching, I probably wouldn't have had as much issues. And once I realized the api key from here goes into the L.tileLayer, it clicked like I needed the map to display and in order to do that, the code has to fetch my key from the map, 🤦🏾‍♂️ it hit me late but I got it.

### IPify
This is what made me pull my hair out. There isn't a lot of textual content to go off of here. I needed more explanation of how to use it and there wasn't any youtube videos for me to watch to get an understanding. But, just like mapTiler, I know now what to do and where it's supposed to go.
