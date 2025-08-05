
const express = require("express");
const router = express.Router()
const asyncWrap = require("../utils/asyncWrap")
const {isLoggedIn, isOwner, validateListing} = require("../middleware")
const controller = require("../controller/listing")
const multer  = require('multer')
const {storage} = require("../cloudConfig");
const upload = multer({ storage })

//index route and add route
router.route("/").get(asyncWrap(controller.showAllListings))
.post(isLoggedIn,upload.single('listing[image]'), validateListing,asyncWrap(controller.addNewListing))

router.get("/new",isLoggedIn,controller.getNewListing)

// trending filters route
router.get("/category/:category",asyncWrap(controller.getFilterListing))

//search
router.get("/search",asyncWrap(controller.getSearchListing))

//edit route
router.get("/:id/edit",isLoggedIn,isOwner, asyncWrap(controller.editListing))

//show route, update route, delete route
router.route("/:id").get( asyncWrap(controller.showListing)).put(isLoggedIn, isOwner ,upload.single('listing[image]'),validateListing, asyncWrap(controller.updateListing)).delete(isLoggedIn,isOwner, asyncWrap(controller.deleteListing))





module.exports = router