const mongoose = require("mongoose");
const sampleListings = require("./sampleListings");
const Listing = require("../models/listings");
const User = require("../models/users");
const sampleUsers = require("./sampleUsers");
const axios = require("axios");
require("dotenv").config();

async function seedDB() {
  await mongoose.connect(
    "mongodb+srv://Vaibhav:Ich2ZmXMxYS5N4zC@cluster0.gwf0qf3.mongodb.net/airbnb?retryWrites=true&w=majority",
  );
  await Listing.deleteMany({});
  await User.deleteMany({});

  for (let user of sampleUsers) {
    await User.register(
      { ...user, unhashedPass: user.password },
      user.password,
    );
  }
  // await Listing.insertMany(sampleListings);
  // const randomUser = await User.findOne();

  for (let listing of sampleListings) {
    const randomUser = await User.aggregate([{ $sample: { size: 1 } }]);
    const address = encodeURIComponent(listing.location);

    const url = `https://api.geoapify.com/v1/geocode/search?text=${address}&apiKey=${process.env.GEOAPIFY_API_KEY}`;

    const response = await axios.get(url);

    const geometry = response.data.features[0].geometry;
    const created = await Listing.create({
      ...listing,
      owner: randomUser[0]._id,
      geometry: geometry,
    });
  }

  console.log("Database was initialized");
  mongoose.connection.close();
}

seedDB();
