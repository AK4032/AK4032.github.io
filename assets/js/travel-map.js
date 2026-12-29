const mapBox = document.querySelector('#travel-map');
const trips = JSON.parse(document.querySelector('#trips').textContent);
const tripButtons = document.querySelector('.trip-buttons');
mapBox.hidden = tripButtons.hidden = false;

const map = L.map(mapBox, {
    scrollWheelZoom: false,
    // One-finger drags should scroll the page on phones. Pinching still moves the map.
    dragging: !L.Browser.mobile,
});

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
}).addTo(map);

function popup(stop) {
    const box = document.createElement('div');
    const name = document.createElement('strong');
    const link = document.createElement('a');
    name.textContent = stop.name;
    link.textContent = `Read ${stop.date}`;
    link.href = `#${stop.diary}`;
    box.append(name, link);
    return box;
}

const all = L.latLngBounds();
for (const trip of trips) {
    trip.bounds = L.latLngBounds();
    trip.stops.forEach((stop, i) => {
        const marker = L.marker([stop.lat, stop.lng], {
            icon: L.divIcon({className: 'pin', html: String(i + 1), iconSize: [26, 26]}),
            title: stop.name,
            riseOnHover: true,
        });
        marker.bindPopup(popup(stop)).addTo(map);
        trip.bounds.extend(marker.getLatLng());
    });
    all.extend(trip.bounds);

    if (trip.route) {
        fetch(mapBox.dataset.routes + trip.route)
            .then(response => response.ok ? response.json() : Promise.reject(response.status))
            .then(points => L.polyline(points, {className: 'route', interactive: false}).addTo(map))
            .catch(error => console.warn(`Could not draw the ${trip.name} route`, error));
    }
}

function show(button) {
    const trip = trips[button.dataset.trip];
    map.closePopup();
    map.fitBounds(trip ? trip.bounds : all, {padding: [30, 30], maxZoom: 12});
    for (const other of tripButtons.children) other.setAttribute('aria-pressed', other === button);
}
tripButtons.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (button) show(button);
});
show(tripButtons.firstElementChild);
