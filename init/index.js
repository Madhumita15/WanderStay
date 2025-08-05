const mongoose = require('mongoose');
const Listing = require("../models/listing")
const initData = require("./data");
const { default: axios } = require('axios');

main().then((res)=> console.log("connection successful")).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/WanderStay');

  
}

const initDB = async () => {
  // await Listing.deleteMany({});
  const updatedData = [];

  for (let listing of initData.data) {
    try {
      const geoResponse = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: {
          q: listing.location, // Use location from each listing
          format: "json",
          limit: 1
        },
        headers: {
          "User-Agent": "wanderstay-nodejs-app"
        }
      });

      const lat = geoResponse.data[0].lat;
      const lon = geoResponse.data[0].lon;

      const newListing = {
        ...listing,
        owner: "688ca0dbee192cb114605f92",
        geometry: {
          type: "Point",
          coordinates: [lon, lat]
        }
      };

      updatedData.push(newListing);

    } catch (err) {
      console.log(`Geocoding failed for ${listing.location}:`, err.message);
    }
  }

  let listings = await Listing.insertMany(updatedData);
  console.log(listings)
  console.log("Init data was saved");
};


initDB()



