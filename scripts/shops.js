let locations = [];
const output = document.querySelector('#output');

function haversineMiles(lat1, lon1, lat2, lon2) {
    const R = 3958.7613; // Earth radius in miles
    const toRad = d => d * Math.PI / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

async function getLocations() {
    const res = await fetch('./public/data/locations.json');

    if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
    }

    locations = await res.json();
}

function geoFindMe() {
    if (!navigator.geolocation) {
        output.textContent = 'Geolocation is not supported by your browser.';
        return;
    }

    output.textContent = 'Locating...';

    navigator.geolocation.getCurrentPosition(success, error);
}

function success(position) {
    const userLat = position.coords.latitude;
    const userLon = position.coords.longitude;

    const nearbyLocations = locations.map(location => {
        const distance = haversineMiles(
            userLat,
            userLon,
            Number(location.latitude),
            Number(location.longitude)
        );

        return {
            ...location,
            distance
        };
    });

    nearbyLocations.sort((a, b) => a.distance - b.distance);

    // Line 57-58 written by AI. Promt: How do I go through a page and remove specfic class everywhere
    document.querySelectorAll('.closestLocation').forEach(el => {
        el.classList.remove('closestLocation');
    });

    const closest = nearbyLocations[0];
    const closestLocation = closest ? document.getElementById(closest.id) : null;

    if (closestLocation) {
        closestLocation.classList.add('closestLocation');
    }
}

function error(err) {
    output.textContent = `Unable to retrieve your location: ${err.message}`;
}

getLocations().catch(error => {
    console.error('Failed to load locations:', error);
    output.textContent = 'Unable to load shop locations.';
});
