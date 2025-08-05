const express = require("express");
const Listing = require("../models/listing")
const asyncWrap = require("../utils/asyncWrap")
const Review = require("../models/review")
const controller = require("../controller/review")

const { isLoggedIn, isAuthor, validateReview } = require("../middleware");
const router = express.Router({mergeParams: true})


//add review route

router.post("/",isLoggedIn,validateReview, asyncWrap(controller.addReview))


//delete review route
router.delete("/:reviewId",isLoggedIn,isAuthor,controller.deleteReview )

module.exports = router