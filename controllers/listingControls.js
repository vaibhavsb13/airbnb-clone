const Listing = require("../models/listings");
const ExpressError = require("../utils/expressError");
const axios = require("axios");

module.exports.homePage = async (req, res) => {
  let listings = await Listing.find({});
  // console.log(listings);
  res.render("listings/index", { listings });
};

module.exports.createListingPage = (req, res) => {
  res.render("listings/newListing");
};

module.exports.createListingAction = async (req, res) => {
  // console.log(req.body);
  let { title, description, price, location, country } = req.body;
  // if (!title || !description || !image || !price || !location || !country) {
  //   throw new ExpressError(400, "Invalid Data!");
  // }
  const address = encodeURIComponent(location);

  const url = `https://api.geoapify.com/v1/geocode/search?text=${address}&apiKey=${process.env.GEOAPIFY_API_KEY}`;

  const response = await axios.get(url);

  const coordinates = response.data.features[0].geometry.coordinates;
  const geometry = response.data.features[0].geometry;
  console.log(coordinates);
  const newListing = new Listing({
    title: title,
    description: description,
    price: price,
    location: location,
    country: country,
    owner: req.user._id,
    geometry: geometry,
  });

  if (req.file) {
    newListing.image = {
      path: req.file.path,
      filename: req.file.filename,
    };
  }

  await newListing.save();

  console.log(newListing);

  req.flash("success", "Listing Created Successfully!");
  res.redirect("/listings");
};

module.exports.showListingPage = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
      },
    })
    .populate("owner");
  // if (!listing) {
  //   throw new ExpressError(404, "Listing not found");
  // }
  if (!listing) {
    req.flash("error", "Listing Not Found!");
    return res.redirect("/listings");
  }
  res.render("listings/show", { listing });
};

module.exports.editListingPage = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  // if (!listing) {
  //   throw new ExpressError(404, "Listing not found");
  // }
  if (!listing) {
    req.flash("error", "Listing Not Found!");
    return res.redirect("/listings");
  }
  res.render("listings/editListing", { listing });
};

module.exports.editListingAction = async (req, res) => {
  let { id } = req.params;
  //   let { path, filename } = req.file;
  let { title, description, price, location, country } = req.body;
  let updatedListing = {
    title,
    description,
    price,
    location,
    country,
  };
  if (req.file) {
    updatedListing.image = {
      path: req.file.path,
      filename: req.file.filename,
    };
  }
  // console.log(title);
  // console.log(description);
  // console.log(image);
  // console.log(price);
  // console.log(location);
  // console.log(country);
  await Listing.findByIdAndUpdate(id, updatedListing, { new: true });

  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`);
};

module.exports.deleteListingAction = async (req, res) => {
  let { id } = req.params;
  let listing = await Listing.findById(id);
  if (!listing) {
    throw new ExpressError(404, "Listing not found");
  }
  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
};
