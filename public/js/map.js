
  const map = new maplibregl.Map({
    container: 'map', // ID of the map div
    style: 'https://tiles.stadiamaps.com/styles/osm_bright.json', // Open-source tile style
    center: listing.geometry.coordinates, // Longitude, Latitude (Kolkata)
    zoom: 8
  });

  // Optional: Add zoom and rotation controls
  map.addControl(new maplibregl.NavigationControl());

  new maplibregl.Marker({color: "red"})
  .setLngLat(listing.geometry.coordinates)
  .setPopup(new maplibregl.Popup({offset: 20}).setHTML(`<h5>${listing.location}</h5><p>Exact location will be provided after booking</p>`))
  .addTo(map);

  
