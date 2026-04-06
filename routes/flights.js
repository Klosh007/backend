const express = require("express");
const router = express.Router();
const axios = require("axios");

// ✈️ GET FLIGHTS (Aviationstack)
router.get("/", async (req, res) => {
  try {
    let { origin, destination, date } = req.query;

    // normalize input
    origin = origin?.toLowerCase().trim();
    destination = destination?.toLowerCase().trim();

    // 🔗 API CALL
    const response = await axios.get(
      "http://api.aviationstack.com/v1/flights",
      {
        params: {
          access_key: "8a9288e579533a9bdd35cb2e741b269d" // 👈 replace this
        }
      }
    );

    let flights = response.data.data;

    // 🔍 FILTER by origin + destination
    if (origin && destination) {
      flights = flights.filter(f =>
        f.departure?.iata?.toLowerCase() === origin &&
        f.arrival?.iata?.toLowerCase() === destination
      );
    }

    // 🔍 FILTER by date (optional)
    if (date) {
      flights = flights.filter(f =>
        f.departure?.scheduled?.includes(date)
      );
    }

    // 🔥 CLEAN DATA (UI friendly)
    const cleanFlights = flights.map(f => ({
      airline: f.airline?.name || "Unknown",
      flightNumber: f.flight?.number || "N/A",
      origin: f.departure?.iata || "",
      destination: f.arrival?.iata || "",
      departureTime: f.departure?.scheduled || "",
      arrivalTime: f.arrival?.scheduled || "",
      status: f.flight_status || "unknown",

      // 💰 Fake price (for project)
      price: 3000 + Math.floor(Math.random() * 3000)
    }));

    // optional: limit results (avoid huge data)
    res.json(cleanFlights.slice(0, 20));

  } catch (err) {
    console.log("ERROR:", err.message);
    res.status(500).json({ error: "Flight API failed" });
  }
});

module.exports = router;