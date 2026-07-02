const sampleListings = [
  {
    title: "Cozy Beachside Cottage",
    description: "A peaceful cottage near the beach with stunning sunsets.",
    image: {
      path: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      filename: "photo-1505691938895-1758d7feb511",
    },
    price: 2734,
    location: "Goa",
    country: "India",
  },
  {
    title: "Modern City Apartment",
    description: "Fully furnished apartment in the heart of the city.",
    image: {
      path: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      filename: "photo-1522708323590-d24dbb6b0267",
    },
    price: 4890,
    location: "Mumbai",
    country: "India",
  },
  {
    title: "Mountain View Villa",
    description: "Luxury villa with panoramic mountain views.",
    image: {
      path: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      filename: "photo-1501785888041-af3ef285b470",
    },
    price: 7420,
    location: "Manali",
    country: "India",
  },
  {
    title: "Paris Studio Flat",
    description: "Charming studio near Eiffel Tower.",
    image: {
      path: "https://images.unsplash.com/photo-1502673530728-f79b4cab31b1",
      filename: "photo-1502673530728-f79b4cab31b1",
    },
    price: 9100,
    location: "Paris",
    country: "France",
  },
  {
    title: "New York Loft",
    description: "Spacious loft in downtown Manhattan.",
    image: {
      path: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
      filename: "photo-1493809842364-78817add7ffb",
    },
    price: 12500,
    location: "New York",
    country: "USA",
  },
  {
    title: "Tokyo Capsule Room",
    description: "Minimalist capsule stay in the city center.",
    image: {
      path: "https://images.unsplash.com/photo-1549692520-acc6669e2f0c",
      filename: "photo-1549692520-acc6669e2f0c",
    },
    price: 5600,
    location: "Tokyo",
    country: "Japan",
  },
  {
    title: "Swiss Alps Chalet",
    description: "Wooden chalet with breathtaking alpine views.",
    image: {
      path: "https://images.unsplash.com/photo-1509644851169-2acc08aa25b9",
      filename: "photo-1509644851169-2acc08aa25b9",
    },
    price: 15800,
    location: "Zermatt",
    country: "Switzerland",
  },
  {
    title: "Desert Camp Tent",
    description: "Luxury tent under the stars.",
    image: {
      path: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      filename: "photo-1500530855697-b586d89ba3ee",
    },
    price: 4300,
    location: "Jaisalmer",
    country: "India",
  },
  {
    title: "London Townhouse",
    description: "Elegant townhouse in central London.",
    image: {
      path: "https://images.unsplash.com/photo-1484154218962-a197022b5858",
      filename: "photo-1484154218962-a197022b5858",
    },
    price: 11000,
    location: "London",
    country: "UK",
  },
  {
    title: "Santorini Cliff House",
    description: "Whitewashed house overlooking the sea.",
    image: {
      path: "https://images.unsplash.com/photo-1505739779384-bb3f07b2fd03",
      filename: "photo-1505739779384-bb3f07b2fd03",
    },
    price: 13400,
    location: "Santorini",
    country: "Greece",
  },
  {
    title: "Forest Treehouse",
    description: "Unique treehouse surrounded by nature.",
    image: {
      path: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1",
      filename: "photo-1526778548025-fa2f459cd5c1",
    },
    price: 6900,
    location: "Wayanad",
    country: "India",
  },
  {
    title: "Dubai Luxury Apartment",
    description: "High-rise apartment with skyline views.",
    image: {
      path: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
      filename: "photo-1512453979798-5ea266f8880c",
    },
    price: 14800,
    location: "Dubai",
    country: "UAE",
  },
  {
    title: "Sydney Harbour Condo",
    description: "Modern condo near the harbour.",
    image: {
      path: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae",
      filename: "photo-1507089947368-19c1da9775ae",
    },
    price: 10200,
    location: "Sydney",
    country: "Australia",
  },
  {
    title: "Canadian Lake Cabin",
    description: "Peaceful cabin beside the lake.",
    image: {
      path: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      filename: "photo-1441974231531-c6227db76b6e",
    },
    price: 7800,
    location: "Banff",
    country: "Canada",
  },
  {
    title: "Italian Countryside Villa",
    description: "Rustic villa with vineyards.",
    image: {
      path: "https://images.unsplash.com/photo-1523217582562-09d0def993a6",
      filename: "photo-1523217582562-09d0def993a6",
    },
    price: 9800,
    location: "Tuscany",
    country: "Italy",
  },
  {
    title: "Berlin Studio Apartment",
    description: "Minimal studio in a vibrant neighborhood.",
    image: {
      path: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5",
      filename: "photo-1499951360447-b19be8fe80f5",
    },
    price: 6200,
    location: "Berlin",
    country: "Germany",
  },
  {
    title: "Maldives Water Villa",
    description: "Private villa over turquoise waters.",
    image: {
      path: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21",
      filename: "photo-1500375592092-40eb2168fd21",
    },
    price: 22000,
    location: "Malé",
    country: "Maldives",
  },
  {
    title: "Bangkok Riverside Condo",
    description: "Condo with river and city views.",
    image: {
      path: "https://images.unsplash.com/photo-1508002366005-75a695ee2d17",
      filename: "photo-1508002366005-75a695ee2d17",
    },
    price: 5400,
    location: "Bangkok",
    country: "Thailand",
  },
  {
    title: "Cape Town Sea View House",
    description: "Modern house facing the ocean.",
    image: {
      path: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
      filename: "photo-1501183638710-841dd1904471",
    },
    price: 8900,
    location: "Cape Town",
    country: "South Africa",
  },
  {
    title: "Iceland Glass Igloo",
    description: "Watch the northern lights from bed.",
    image: {
      path: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
      filename: "photo-1500534314209-a25ddb2bd429",
    },
    price: 17500,
    location: "Reykjavík",
    country: "Iceland",
  },
];

module.exports = sampleListings;
