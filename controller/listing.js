const { default: axios } = require("axios");
const Listing = require("../models/listing");


//index route
module.exports.showAllListings = async(req, res)=>{
  let listing = await Listing.find();
  // console.log(allListing)
  res.render("listing/index.ejs", {listing})
}

module.exports.getNewListing = (req, res)=>{
  res.render("listing/new.ejs")
}

//show route

module.exports.showListing = async(req, res)=>{
  let {id} = req.params
 
  let listing = await Listing.findById(id).populate({path: "reviews", populate: {path: "author"}}).populate("owner");
  if(!listing){
    req.flash("error", "listing you are looking for does not exit")
    return res.redirect("/listings")
  }
  // console.log(listing)
  res.render("listing/show.ejs", {listing})
}

//add route

module.exports.addNewListing = async(req, res)=>{
  let {location} = req.body.listing
    const geoResponse = await axios.get("https://nominatim.openstreetmap.org/search", {
      params: {
        q: location,
        format: "json",
        limit: 1
      },
      headers: {
        "User-Agent": "wanderstay-nodejs-app"
      }
    });
    let lat = geoResponse.data[0].lat
    let lon = geoResponse.data[0].lon
    let listing = req.body.listing;
    let path = req.file.path;
    let filename = req.file.filename
    let newListing = new Listing(listing);
    newListing.owner = req.user
    newListing.image.url = path
    newListing.image.filename = filename
    newListing.geometry = {type: "Point", coordinates: [lon, lat]};
    await newListing.save();
    console.log(newListing)
    req.flash("success", "new listing  added")
    res.redirect("/listings")

}

//edit route
module.exports.editListing = async(req, res)=>{
  let {id} = req.params;
  let listing = await Listing.findById(id)
  if(!listing){
    req.flash("error", "listing you want to edit for does not exit")
    return res.redirect("/listings")
  }
  let originalurl = listing.image.url
  originalurl = originalurl.replace("/upload", ("/upload/w_500/h_150"))
  res.render("listing/edit.ejs", {listing, originalurl})
}

//update route

module.exports.updateListing = async(req, res)=>{
  let {id} = req.params;
  let listing = req.body.listing
  let updatedListing = await Listing.findByIdAndUpdate(id, {...listing});
  if(typeof req.file != "undefined"){
    let path = req.file.path;
  let filename = req.file.filename;
  updatedListing.image.url = path,
  updatedListing.image.filename = filename
  updatedListing.save();
  }
  req.flash("success", "listing updated")
  res.redirect(`/listings/${id}`)
  
  
}

//destroy route

module.exports.deleteListing = async(req, res)=>{
  let {id} = req.params;
  let listing = await Listing.findByIdAndDelete(id);
  req.flash("success", "listing deleted")
  res.redirect("/listings")

}

//filter
module.exports.getFilterListing = async(req, res)=>{
    let {category} = req.params
    const formattedCategory = category.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase());
    let listing = await Listing.find({category: {$regex: formattedCategory, $options: "i"}})
     if(listing.length == 0){
        req.flash("error", "No listings found for that category.");
        return res.redirect("/listings")
    }
    res.render("listing/index.ejs", {listing})
    
}

//search
module.exports.getSearchListing = async(req, res)=>{
    let {search} = req.query
    let listing = await Listing.find({location: {$regex: search, $options: "i" }});
    if(listing.length == 0){
        req.flash("error", "No listings found for that location.");
        return res.redirect("/listings")
    }
    res.render("listing/index.ejs", {listing})
    


}