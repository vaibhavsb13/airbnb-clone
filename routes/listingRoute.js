require("dotenv").config({ quiet: false });
const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const Listing = require("../models/listings");
const { listingSchema } = require("../schema");
const ExpressError = require("../utils/expressError");
const { validateListing, isLoggedIn, isOwner } = require("../middlewares");
const listingControls = require("../controllers/listingControls");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

router.route("/").get(wrapAsync(listingControls.homePage)).post(
  isLoggedIn,
  upload.single("image"),
  validateListing,
  wrapAsync(listingControls.createListingAction),
  // upload.single("image"),
  // (req, res) => {
  //   console.log(req.body);
  //   console.log(req.file);
  //   res.send("ok");
  // },
);

router.get("/new", isLoggedIn, listingControls.createListingPage);

router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingControls.editListingPage),
);

router
  .route("/:id")
  .get(wrapAsync(listingControls.showListingPage))
  .put(
    isLoggedIn,
    isOwner,
    upload.single("image"),
    validateListing,
    wrapAsync(listingControls.editListingAction),
  )
  .delete(isLoggedIn, isOwner, wrapAsync(listingControls.deleteListingAction));

module.exports = router;
