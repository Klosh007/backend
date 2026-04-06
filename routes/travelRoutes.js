const express = require("express");
const router = express.Router();

/// 🏨 HOTELS DATA (30+ Goa)
const hotels = [
  {
    name: "Grand Hyatt Goa",
    city: "goa",
    area: "panaji",
    price: 9000,
    rating: 4.7,
    contact: "+91 8323011234",
    address: "Bambolim, Goa",
    facilities: ["Pool", "Spa", "Beach View"],
    image: "https://images.trvl-media.com/lodging/5000000/4060000/4051300/4051243/e0f6d2c7.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill"
  },
  {
    name: "Taj Cidade De Goa",
    city: "goa",
    area: "panaji",
    price: 8500,
    rating: 4.6,
    contact: "+91 8322454545",
    address: "Dona Paula, Goa",
    facilities: ["Beach", "Gym"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 BAGA / CALANGUTE (add many)
  { name: "Sea View Hotel", city: "goa", area: "baga", price: 4000, rating: 4.5, contact: "+91 9000000001", address: "Baga", facilities: ["Pool"], image: "https://source.unsplash.com/400x300/?hotel" },
  { name: "Beach Resort Goa", city: "goa", area: "baga", price: 3500, rating: 4.2, contact: "+91 9000000002", address: "Baga", facilities: ["Restaurant"], image: "https://source.unsplash.com/400x300/?beach-hotel" },
  { name: "Calangute Grande", city: "goa", area: "calangute", price: 4500, rating: 4.3, contact: "+91 9000000003", address: "Calangute", facilities: ["WiFi"], image: "https://source.unsplash.com/400x300/?hotel-room" },

  // 🔥 ANJUNA / VAGATOR
  { name: "W Goa", city: "goa", area: "vagator", price: 12000, rating: 4.8, contact: "+91 9000000004", address: "Vagator", facilities: ["Luxury", "Pool"], image: "https://source.unsplash.com/400x300/?luxury-resort" },
  { name: "Casa Vagator", city: "goa", area: "vagator", price: 7000, rating: 4.5, contact: "+91 9000000005", address: "Vagator", facilities: ["View"], image: "https://source.unsplash.com/400x300/?resort-view" },
  { name: "Anjuna Beach Stay", city: "goa", area: "anjuna", price: 5000, rating: 4.2, contact: "+91 9000000006", address: "Anjuna", facilities: ["Bar"], image: "https://source.unsplash.com/400x300/?beach-resort" },

  // 🔥 SOUTH GOA
  { name: "Taj Exotica", city: "goa", area: "south goa", price: 15000, rating: 4.9, contact: "+91 9000000007", address: "Benaulim", facilities: ["Golf"], image: "https://source.unsplash.com/400x300/?luxury-beach" },
  { name: "St Regis Goa", city: "goa", area: "south goa", price: 14000, rating: 4.8, contact: "+91 9000000008", address: "South Goa", facilities: ["Spa"], image: "https://source.unsplash.com/400x300/?5star-hotel" },


  // 🔥 RISHIKESH
  {
    name: "Taj Rishikesh Resort & Spa",
    city: "uttarakhand",
    area: "rishikesh",
    price: 12000,
    rating: 4.8,
    contact: "+91 9000000001",
    address: "Rishikesh",
    facilities: ["Spa", "River View"],
    image: "https://source.unsplash.com/400x300/?resort"
  },
  {
    name: "Aloha On The Ganges",
    city: "uttarakhand",
    area: "rishikesh",
    price: 6000,
    rating: 4.5,
    contact: "+91 9000000002",
    address: "Tapovan",
    facilities: ["Pool", "Yoga"],
    image: "https://source.unsplash.com/400x300/?ganga"
  },

  // 🔥 MUSSOORIE
  {
    name: "JW Marriott Mussoorie",
    city: "uttarakhand",
    area: "mussoorie",
    price: 15000,
    rating: 4.8,
    contact: "+91 9000000003",
    address: "Mussoorie",
    facilities: ["Luxury", "Spa"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "The Savoy Mussoorie",
    city: "uttarakhand",
    area: "mussoorie",
    price: 10000,
    rating: 4.7,
    contact: "+91 9000000004",
    address: "Mall Road",
    facilities: ["Heritage"],
    image: "https://source.unsplash.com/400x300/?heritage-hotel"
  },

  // 🔥 NAINITAL
  {
    name: "The Naini Retreat",
    city: "uttarakhand",
    area: "nainital",
    price: 8000,
    rating: 4.6,
    contact: "+91 9000000005",
    address: "Nainital",
    facilities: ["Lake View"],
    image: "https://source.unsplash.com/400x300/?lake-hotel"
  },
  {
    name: "Hotel Himalaya",
    city: "uttarakhand",
    area: "nainital",
    price: 4500,
    rating: 4.2,
    contact: "+91 9000000006",
    address: "Mall Road",
    facilities: ["View"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 JIM CORBETT
  {
    name: "Taj Corbett Resort & Spa",
    city: "uttarakhand",
    area: "corbett",
    price: 13000,
    rating: 4.8,
    contact: "+91 9000000007",
    address: "Ramnagar",
    facilities: ["Safari", "Luxury"],
    image: "https://source.unsplash.com/400x300/?jungle-resort"
  },
  {
    name: "Namah Resort",
    city: "uttarakhand",
    area: "corbett",
    price: 9000,
    rating: 4.6,
    contact: "+91 9000000008",
    address: "Corbett",
    facilities: ["Pool"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 DEHRADUN
  {
    name: "Hyatt Regency Dehradun",
    city: "uttarakhand",
    area: "dehradun",
    price: 11000,
    rating: 4.7,
    contact: "+91 9000000009",
    address: "Dehradun",
    facilities: ["Spa", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },
  {
    name: "Six Senses Vana",
    city: "uttarakhand",
    area: "dehradun",
    price: 20000,
    rating: 4.9,
    contact: "+91 9000000010",
    address: "Dehradun",
    facilities: ["Wellness"],
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
  },

  // 🔥 HARIDWAR
  {
    name: "Haveli Hari Ganga",
    city: "uttarakhand",
    area: "haridwar",
    price: 6000,
    rating: 4.6,
    contact: "+91 9000000011",
    address: "Har Ki Pauri",
    facilities: ["Ganga View"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },


  // 🔥 AMRITSAR
  { name: "Taj Swarna Amritsar", 
    city: "punjab", 
    area: "amritsar", 
    price: 9000, rating: 4.8,
     contact: "+91 9876543210", address: "Amritsar", 
     facilities: ["Pool", "Spa", "Luxury"],
      image: "https://media-cdn.tripadvisor.com/media/photo-s/2c/28/2e/42/exterior.jpg" },

  { name: "Ramada Amritsar",
     city: "punjab", 
     area: "amritsar",
      price: 7000, 
      rating: 4.5,
       contact: "+91 9876543211", 
       address: "Amritsar", 
       facilities: ["Gym", "WiFi"], 
       image: "https://pix10.agoda.net/hotelImages/529580/-1/b177e4c1cd7fe437e89517693c701fb0.jpg?ca=7&ce=1&s=414x232" },

  { name: "Holiday Inn Amritsar", 
    city: "punjab",
     area: "amritsar",
     price: 6500, rating: 4.4,
      contact: "+91 9876543212",
       address: "Amritsar", 
       facilities: ["Restaurant", "Pool"], 
       image: "https://digital.ihg.com/is/image/ihg/holiday-inn-amritsar-2533273746-original" },

  // 🔥 CHANDIGARH
  { name: "JW Marriott Chandigarh", 
    city: "punjab",
     area: "chandigarh",
      price: 9500,
       rating: 4.7, 
       contact: "+91 9876543213",
        address: "Chandigarh", 
        facilities: ["Spa", "Luxury"], 
        image: "https://www.shoutlo.com/assets/images/merchant_images/merchant-232204-5ebc33c4772d4.jpg" },

  { name: "The Fern Residency",
     city: "punjab", 
     area: "chandigarh", 
     price: 6000, 
     rating: 4.3,
      contact: "+91 9876543214", 
      address: "Chandigarh",
       facilities: ["WiFi", "Gym"], 
       image: "https://cdn0.weddingwire.in/vendor/2354/3_2/960/jpg/the-fern-residency.jpeg" },

  { name: "Taj Chandigarh", 
    city: "punjab",
     area: "chandigarh",
      price: 9000,
       rating: 4.6,
        contact: "+91 9876543215", 
        address: "Chandigarh",
         facilities: ["Pool", "Restaurant"], 
         image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/62/a5/11/exterior.jpg?w=700&h=-1&s=1" },

  // 🔥 LUDHIANA
  { name: "Radisson Blu Ludhiana", city: "punjab", area: "ludhiana", 
    city: "punjab",
    price: 7500,
     rating: 4.5, 
     contact: "+91 9876543218", 
    address: "Ludhiana", 
    facilities: ["Pool", "Spa"],
     image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/a0/2a/10/hotel-lobby.jpg?w=900&h=-1&s=1" },

  { name: "Hotel Park Plaza Ludhiana",
     city: "punjab", 
     area: "ludhiana", 
     price: 5000, rating: 4.2, 
     contact: "+91 9876543216", 
     address: "Ludhiana", 
     facilities: ["WiFi", "AC"],
      image: "https://pix10.agoda.net/hotelImages/315628/-1/307710c45cb8e77aaea39d5562beb922.jpg?ce=0&s=414x232" },

  { name: "The Fern Residency Ludhiana",
     city: "punjab", 
     area: "ludhiana", 
     price: 5500, rating: 4.3, 
     contact: "+91 9876543217", 
     address: "Ludhiana",
      facilities: ["Restaurant", "Gym"], 
      image: "https://gos3.ibcdn.com/673ee998-39f5-4126-b7a1-5644cc1fc864.jpg" },

  // 🔥 JALANDHAR
  { name: "Hotel Royal Castle Jalandhar", 
    city: "punjab", 
    area: "jalandhar",
     price: 4500,
      rating: 4.1, 
      contact: "+91 9876543219", 
      address: "Jalandhar", 
      facilities: ["WiFi", "AC"], 
      image: "https://r2imghtlak.mmtcdn.com/r2-mmt-htl-image/htl-imgs/202407031443514447-b25c05e3-6b64-449b-856a-73108d133050.jpg" },

  { name: "Hotel Majestic Jalandhar",
    
    city: "punjab", 
    area: "jalandhar", 
    price: 4000, 
    rating: 4.0,
     contact: "+91 9876543220",
     address: "Jalandhar",
      facilities: ["Restaurant"],
       image: "https://gos3.ibcdn.com/01b019e084db11e8bf7a02755708f0b3.jpg" },

  // 🔥 PATIALA
  
  { name: "The Royal Inn Patiala", 
    city: "punjab",
     area: "patiala",
      price: 4500,
       rating: 4.2, 
       contact: "+91 9876543222", 
       address: "Patiala",
        facilities: ["Restaurant", "AC"], 
        image: "https://content3.jdmagicbox.com/comp/patiala/f2/9999px175.x175.231006001448.z5f2/catalogue/hotel-royal-rajpura-patiala-hotels-frlq7amgwd.jpeg" },

  
   // 🔥 GUWAHATI
    {
      name: "Radisson Blu Hotel Guwahati",
      city: "assam",
      area: "guwahati",
      price: 9000,
      rating: 4.6,
      contact: "+91 3617100100",
      address: "37, National Highway, Tetelia, Guwahati, Assam 781011, India",
      facilities: ["Pool", "Gym", "Restaurant"],
      image: "https://source.unsplash.com/400x300/?radisson-blu-guwahati"
    },
    {
      name: "Vivanta Guwahati",
      city: "assam",
      area: "guwahati",
      price: 8500,
      rating: 4.4,
      contact: "+91 3617106710",
      address: "613 Mahapurush Srimanta Sankardev Path, Khanapara, Guwahati, Assam 781022, India",
      facilities: ["Pool", "Restaurant"],
      image: "https://source.unsplash.com/400x300/?vivanta-guwahati"
    },
    {
      name: "Novotel Guwahati GS Road",
      city: "assam",
      area: "guwahati",
      price: 8200,
      rating: 4.6,
      contact: "+91 3617104444",
      address: "GS Road, Dispur, Guwahati, Assam 781006, India",
      facilities: ["Restaurant", "WiFi"],
      image: "https://source.unsplash.com/400x300/?novotel-guwahati"
    },
    {
      name: "The Greenwood Resort, Guwahati",
      city: "assam",
      area: "guwahati",
      price: 7800,
      rating: 4.3,
      contact: "+91 9207042326",
      address: "GS Rd, Madhab Nagar, Khanapara, Guwahati, Assam 781022, India",
      facilities: ["Resort", "Restaurant"],
      image: "https://source.unsplash.com/400x300/?greenwood-resort-guwahati"
    },

    // 🔥 SONAPUR / OUTER GUWAHATI RESORTS
    {
      name: "Mayfair Spring Valley Resort, Guwahati",
      city: "assam",
      area: "sonapur",
      price: 9500,
      rating: 4.5,
      contact: "+91 7099037100",
      address: "Tapesia Garden Rd, Sonapur, Guwahati, Assam 782402, India",
      facilities: ["Pool", "Spa"],
      image: "https://source.unsplash.com/400x300/?mayfair-resort-guwahati"
    },
    {
      name: "Brahmaputra Jungle Resort",
      city: "assam",
      area: "sonapur",
      price: 6000,
      rating: 4.2,
      contact: "+91 9706099482",
      address: "Tapesia Garden Rd, near Assam Don Bosco University, Sonapur, Guwahati, Assam 782402, India",
      facilities: ["Resort", "Restaurant"],
      image: "https://source.unsplash.com/400x300/?brahmaputra-resort"
    },

    // 🔥 KAZIRANGA NATIONAL PARK AREA
    {
      name: "Borgos The Wild Haven, Kaziranga",
      city: "assam",
      area: "kaziranga",
      price: 7000,
      rating: 4.4,
      contact: "+91 7399041193",
      address: "No.2 Sildubi, Kohora, Kaziranga National Park, Assam 785609, India",
      facilities: ["Resort", "Nature"],
      image: "https://source.unsplash.com/400x300/?kaziranga-resort"
    },
    {
      name: "Royale de Casa Resort, Kaziranga",
      city: "assam",
      area: "kaziranga",
      price: 6800,
      rating: 4.3,
      contact: "+91 7099090333",
      address: "Kaziranga National Park, near Durgapur Bus Stop, Kohora, Assam 785609, India",
      facilities: ["Resort", "Restaurant"],
      image: "https://source.unsplash.com/400x300/?kaziranga-lodge"
    },
    {
      name: "Habitas Rhino by Nature Hunt, Kaziranga",
      city: "assam",
      area: "kaziranga",
      price: 7500,
      rating: 4.8,
      contact: "+91 9127015502",
      address: "Diring Tea Estate, Kohora, Kaziranga, Assam 785609, India",
      facilities: ["Resort", "Nature"],
      image: "https://source.unsplash.com/400x300/?rhino-resort"
    },
    {
      name: "Vaani Greens Kaziranga Wildlife Resort",
      city: "assam",
      area: "kaziranga",
      price: 5000,
      rating: 4.1,
      contact: "+91 8822007722",
      address: "Tea Estate, Kaziranga National Park, Kanchanjuri, Assam 782136, India",
      facilities: ["Resort", "Garden"],
      image: "https://source.unsplash.com/400x300/?tea-estate-resort"
    },

    // 🔥 TEZPUR (North Assam)
    {
      name: "The Greenwood Hotel, Tezpur",
      city: "assam",
      area: "tezpur",
      price: 5500,
      rating: 4.2,
      contact: "+91 8811072216",
      address: "P.O. Dekargaon, Baruachuburi, Tezpur, Assam 784501, India",
      facilities: ["WiFi", "Restaurant"],
      image: "https://source.unsplash.com/400x300/?hotel,tezpur"
    },


      // 🔥 KOLKATA
  {
    name: "The Oberoi Grand, Kolkata",
    city: "west bengal",
    area: "kolkata",
    price: 9500,
    rating: 4.8,
    contact: "+91 3322041234",
    address: "15, Jawaharlal Nehru Road, Kolkata, West Bengal 700071",
    facilities: ["Luxury", "Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?oberoi-kolkata"
  },
  {
    name: "ITC Sonar, Kolkata",
    city: "west bengal",
    area: "kolkata",
    price: 9000,
    rating: 4.7,
    contact: "+91 3321234567",
    address: "JBS Haldane Avenue, Kolkata, West Bengal 700156",
    facilities: ["Pool", "Spa", "Luxury"],
    image: "https://source.unsplash.com/400x300/?itc-sonar"
  },
  {
    name: "JW Marriott Kolkata",
    city: "west bengal",
    area: "kolkata",
    price: 8500,
    rating: 4.6,
    contact: "+91 3321237890",
    address: "5, LB Block, Sector III, Salt Lake, Kolkata, West Bengal 700106",
    facilities: ["Luxury", "Pool", "Gym"],
    image: "https://source.unsplash.com/400x300/?jw-marriott"
  },

  // 🔥 DARJEELING
  {
    name: "Mayfair Darjeeling",
    city: "west bengal",
    area: "darjeeling",
    price: 7500,
    rating: 4.5,
    contact: "+91 3542245678",
    address: "P.O. Bhutia Busty, Darjeeling, West Bengal 734104",
    facilities: ["Spa", "Restaurant", "View"],
    image: "https://source.unsplash.com/400x300/?mayfair-darjeeling"
  },
  {
    name: "Windamere Hotel, Darjeeling",
    city: "west bengal",
    area: "darjeeling",
    price: 8000,
    rating: 4.6,
    contact: "+91 3542256789",
    address: "18, Observatory Hill Rd, Darjeeling, West Bengal 734101",
    facilities: ["Luxury", "Heritage", "View"],
    image: "https://source.unsplash.com/400x300/?windamere-darjeeling"
  },

  // 🔥 SILIGURI
  {
    name: "Ginger Hotel Siliguri",
    city: "west bengal",
    area: "siliguri",
    price: 4000,
    rating: 4.2,
    contact: "+91 3541234567",
    address: "Sevoke Rd, Siliguri, West Bengal 734001",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?ginger-hotel"
  },
  {
    name: "Fortune Park Siliguri",
    city: "west bengal",
    area: "siliguri",
    price: 4500,
    rating: 4.3,
    contact: "+91 3542345678",
    address: "Sevoke Rd, Siliguri, West Bengal 734001",
    facilities: ["Pool", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?fortune-park"
  },



  // 🔥 LUCKNOW
  {
    name: "Taj Mahal Lucknow",
    city: "uttar pradesh",
    area: "lucknow",
    price: 9000,
    rating: 4.7,
    contact: "+91 5221234567",
    address: "Hazratganj, Lucknow, UP 226001",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Lebua Lucknow",
    city: "uttar pradesh",
    area: "lucknow",
    price: 8500,
    rating: 4.5,
    contact: "+91 5222233445",
    address: "Alambagh, Lucknow, UP 226005",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },
  {
    name: "Hyatt Regency Lucknow",
    city: "uttar pradesh",
    area: "lucknow",
    price: 8000,
    rating: 4.4,
    contact: "+91 5222345678",
    address: "Vibhuti Khand, Gomti Nagar, Lucknow, UP 226010",
    facilities: ["Spa", "WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hyatt-hotel"
  },

  // 🔥 VARANASI
  {
    name: "Taj Nadesar Palace",
    city: "uttar pradesh",
    area: "varanasi",
    price: 9500,
    rating: 4.8,
    contact: "+91 5422233445",
    address: "Nadesar Palace, Varanasi, UP 221001",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?taj-hotel-varanasi"
  },
  {
    name: "Ramada Varanasi",
    city: "uttar pradesh",
    area: "varanasi",
    price: 7000,
    rating: 4.3,
    contact: "+91 5422345678",
    address: "Bhelupur, Varanasi, UP 221010",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?ramada-hotel"
  },

  // 🔥 AGRA
  {
    name: "ITC Mughal, Agra",
    city: "uttar pradesh",
    area: "agra",
    price: 12000,
    rating: 4.9,
    contact: "+91 5622233445",
    address: "Taj Ganj, Agra, UP 282001",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel-agra"
  },
  {
    name: "Taj Hotel Agra",
    city: "uttar pradesh",
    area: "agra",
    price: 11000,
    rating: 4.8,
    contact: "+91 5622233555",
    address: "Taj Ganj, Agra, UP 282001",
    facilities: ["Luxury", "WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?taj-hotel-agra"
  },


  // 🔥 BHUBANESWAR
  {
    name: "Mayfair Lagoon, Bhubaneswar",
    city: "odisha",
    area: "bhubaneswar",
    price: 9000,
    rating: 4.7,
    contact: "+91 6746666600",
    address: "Chandrasekharpur, Bhubaneswar, Odisha 751016",
    facilities: ["Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Trident Bhubaneswar",
    city: "odisha",
    area: "bhubaneswar",
    price: 8500,
    rating: 4.6,
    contact: "+91 6746667777",
    address: "Janpath Rd, Bhubaneswar, Odisha 751001",
    facilities: ["Luxury", "Pool", "Gym"],
    image: "https://source.unsplash.com/400x300/?trident-hotel"
  },
  {
    name: "Swosti Premium",
    city: "odisha",
    area: "bhubaneswar",
    price: 7500,
    rating: 4.4,
    contact: "+91 6746668888",
    address: "Acharya Vihar Rd, Bhubaneswar, Odisha 751007",
    facilities: ["WiFi", "Restaurant", "Gym"],
    image: "https://source.unsplash.com/400x300/?bhubaneswar-hotel"
  },

  // 🔥 PURI
  {
    name: "Mayfair Waves, Puri",
    city: "odisha",
    area: "puri",
    price: 9500,
    rating: 4.8,
    contact: "+91 6742432000",
    address: "Chowpatty Beach Rd, Puri, Odisha 752001",
    facilities: ["Beach View", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?puri-hotel"
  },
  {
    name: "Swosti Palm Resort, Puri",
    city: "odisha",
    area: "puri",
    price: 8000,
    rating: 4.5,
    contact: "+91 6742432100",
    address: "Marine Drive, Puri, Odisha 752001",
    facilities: ["Pool", "Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 KONARK
  {
    name: "Chitrakoot Resort, Konark",
    city: "odisha",
    area: "konark",
    price: 7000,
    rating: 4.3,
    contact: "+91 6742723000",
    address: "Konark Beach Rd, Konark, Odisha 752034",
    facilities: ["Resort", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?konark-resort"
  },

    // 🔥 KOCHI
  {
    name: "Taj Malabar Resort & Spa, Kochi",
    city: "kerala",
    area: "kochi",
    price: 9500,
    rating: 4.8,
    contact: "+91 4844040100",
    address: "Willingdon Island, Kochi, Kerala 682003",
    facilities: ["Pool", "Spa", "Restaurant", "Beach View"],
    image: "https://source.unsplash.com/400x300/?kochi-hotel"
  },
  {
    name: "Le Meridien Kochi",
    city: "kerala",
    area: "kochi",
    price: 9000,
    rating: 4.7,
    contact: "+91 4846700100",
    address: "Lulu Island Rd, Kochi, Kerala 682027",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Trident Kochi",
    city: "kerala",
    area: "kochi",
    price: 8500,
    rating: 4.6,
    contact: "+91 4843985000",
    address: "Marine Drive, Kochi, Kerala 682016",
    facilities: ["Pool", "Restaurant", "Spa"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 ALLEPPEY (Backwaters)
  {
    name: "Lake Palace Resort, Alleppey",
    city: "kerala",
    area: "alleppey",
    price: 7000,
    rating: 4.5,
    contact: "+91 4772223333",
    address: "Alleppey, Kerala 688001",
    facilities: ["Pool", "Backwater View", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?alleppey-resort"
  },
  {
    name: "Punnamada Resort, Alleppey",
    city: "kerala",
    area: "alleppey",
    price: 6500,
    rating: 4.3,
    contact: "+91 4772233444",
    address: "Punnamada, Alleppey, Kerala 688006",
    facilities: ["Backwater View", "Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?backwater-resort"
  },

  // 🔥 MUNNAR
  {
    name: "Wind Munnar",
    city: "kerala",
    area: "munnar",
    price: 8000,
    rating: 4.6,
    contact: "+91 4865223444",
    address: "Munnar, Kerala 685612",
    facilities: ["Tea Garden View", "Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?munnar-hotel"
  },
  {
    name: "Parakkat Nature Hotels & Resorts, Munnar",
    city: "kerala",
    area: "munnar",
    price: 7500,
    rating: 4.4,
    contact: "+91 4865224555",
    address: "Munnar, Kerala 685612",
    facilities: ["Pool", "Spa", "Nature View"],
    image: "https://source.unsplash.com/400x300/?munnar-resort"
  },


    // 🔥 JAIPUR
  {
    name: "Taj Jai Mahal Palace",
    city: "rajasthan",
    area: "jaipur",
    price: 12000,
    rating: 4.8,
    contact: "+91 1416683344",
    address: "Jaipur, Rajasthan 302021",
    facilities: ["Luxury", "Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?taj-jaipur-hotel"
  },
  {
    name: "Rambagh Palace",
    city: "rajasthan",
    area: "jaipur",
    price: 15000,
    rating: 4.9,
    contact: "+91 1412611000",
    address: "Jaipur, Rajasthan 302005",
    facilities: ["Luxury", "Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?rambagh-palace"
  },
  {
    name: "Hilton Jaipur",
    city: "rajasthan",
    area: "jaipur",
    price: 8000,
    rating: 4.4,
    contact: "+91 1413980000",
    address: "Gopalpura Bypass, Jaipur, Rajasthan 302018",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hilton-jaipur"
  },

  // 🔥 UDAIPUR
  {
    name: "The Oberoi Udaivilas",
    city: "rajasthan",
    area: "udaipur",
    price: 18000,
    rating: 4.9,
    contact: "+91 2942433300",
    address: "Udaipur, Rajasthan 313001",
    facilities: ["Luxury", "Pool", "Spa", "Lake View"],
    image: "https://source.unsplash.com/400x300/?oberoi-udaipur"
  },
  {
    name: "Trident Udaipur",
    city: "rajasthan",
    area: "udaipur",
    price: 9000,
    rating: 4.6,
    contact: "+91 2946601234",
    address: "Udaipur, Rajasthan 313001",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?trident-udaipur"
  },

  // 🔥 JODHPUR
  {
    name: "Umaid Bhawan Palace",
    city: "rajasthan",
    area: "jodhpur",
    price: 17000,
    rating: 4.9,
    contact: "+91 2912545123",
    address: "Jodhpur, Rajasthan 342006",
    facilities: ["Luxury", "Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?umaid-bhawan"
  },
  {
    name: "Radisson Blu Jodhpur",
    city: "rajasthan",
    area: "jodhpur",
    price: 9000,
    rating: 4.5,
    contact: "+91 2912791234",
    address: "Jodhpur, Rajasthan 342001",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?radisson-jodhpur"
  },

  // 🔥 JAISALMER
  {
    name: "Suryagarh Jaisalmer",
    city: "rajasthan",
    area: "jaisalmer",
    price: 14000,
    rating: 4.7,
    contact: "+91 2992241221",
    address: "Jaisalmer, Rajasthan 345001",
    facilities: ["Luxury", "Pool", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?suryagarh-jaisalmer"
  },
  {
    name: "Jaisalmer Marriott Resort",
    city: "rajasthan",
    area: "jaisalmer",
    price: 12000,
    rating: 4.6,
    contact: "+91 2992243444",
    address: "Jaisalmer, Rajasthan 345001",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?marriott-jaisalmer"
  },

  // 🔥 PUSHKAR
  {
    name: "Ananta Spa & Resorts, Pushkar",
    city: "rajasthan",
    area: "pushkar",
    price: 7000,
    rating: 4.5,
    contact: "+91 2932241122",
    address: "Pushkar, Rajasthan 305022",
    facilities: ["Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?pushkar-resort"
  },

    // 🔥 PATNA
  {
    name: "Hotel Maurya",
    city: "bihar",
    area: "patna",
    price: 7500,
    rating: 4.5,
    contact: "+91 6122233445",
    address: "Hardinge Rd, Patna, Bihar 800001",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Taj Hotel Patna",
    city: "bihar",
    area: "patna",
    price: 9000,
    rating: 4.8,
    contact: "+91 6122211221",
    address: "Hardinge Rd, Patna, Bihar 800001",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?taj-hotel"
  },
  {
    name: "Lemon Tree Premier, Patna",
    city: "bihar",
    area: "patna",
    price: 8000,
    rating: 4.4,
    contact: "+91 6126667777",
    address: "Beer Chand Patel Path, Patna, Bihar 800001",
    facilities: ["WiFi", "Restaurant", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },
  {
    name: "Hotel Patliputra Continental",
    city: "bihar",
    area: "patna",
    price: 7000,
    rating: 4.2,
    contact: "+91 6122288999",
    address: "Kankarbagh, Patna, Bihar 800020",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?patna-hotel"
  },
  {
    name: "The Grand Empire, Patna",
    city: "bihar",
    area: "patna",
    price: 8500,
    rating: 4.6,
    contact: "+91 6122233555",
    address: "Frazer Rd, Patna, Bihar 800001",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },

  // 🔥 BODH GAYA
  {
    name: "Marasa Sarovar Premiere, Bodh Gaya",
    city: "bihar",
    area: "bodh gaya",
    price: 8000,
    rating: 4.5,
    contact: "+91 6312277888",
    address: "Bodh Gaya, Bihar 824231",
    facilities: ["Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?bodh-gaya-hotel"
  },
  {
    name: "Welcomhotel By ITC Hotels, Bodh Gaya",
    city: "bihar",
    area: "bodh gaya",
    price: 8500,
    rating: 4.6,
    contact: "+91 6312288999",
    address: "Bodh Gaya, Bihar 824231",
    facilities: ["Luxury", "Pool", "Gym"],
    image: "https://source.unsplash.com/400x300/?itc-hotel"
  },
  {
    name: "Hotel Anand International, Bodh Gaya",
    city: "bihar",
    area: "bodh gaya",
    price: 6500,
    rating: 4.3,
    contact: "+91 6312266555",
    address: "Bodh Gaya, Bihar 824231",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?bodh-gaya-hotel-room"
  },

  // 🔥 RAJGIR
  {
    name: "Hotel Rajgir Palace, Rajgir",
    city: "bihar",
    area: "rajgir",
    price: 5500,
    rating: 4.2,
    contact: "+91 6123456789",
    address: "Rajgir, Bihar 803116",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?rajgir-hotel"
  },

   // 🔥 BHOPAL
  {
    name: "Trident Bhopal",
    city: "bhopal",
    area: "karond",
    price: 9000,
    rating: 4.8,
    contact: "+91 7552211122",
    address: "Trident Hotel, Karond, Bhopal, MP",
    facilities: ["Pool", "Spa", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Lemon Tree Hotel Bhopal",
    city: "bhopal",
    area: "indrapuri",
    price: 7500,
    rating: 4.5,
    contact: "+91 7552233344",
    address: "Indrapuri, Bhopal, MP",
    facilities: ["WiFi", "Restaurant", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },
  {
    name: "Radisson Blu Bhopal",
    city: "bhopal",
    area: "bairagarh",
    price: 8500,
    rating: 4.6,
    contact: "+91 7552244555",
    address: "Bairagarh, Bhopal, MP",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 INDORE
  {
    name: "Sayaji Hotel Indore",
    city: "indore",
    area: "palasia",
    price: 7000,
    rating: 4.5,
    contact: "+91 7314012345",
    address: "Palasia, Indore, MP",
    facilities: ["Pool", "Restaurant", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },
  {
    name: "Radisson Hotel Indore",
    city: "indore",
    area: "devpura",
    price: 8000,
    rating: 4.6,
    contact: "+91 7314023456",
    address: "Devpura, Indore, MP",
    facilities: ["Spa", "WiFi", "Luxury"],
    image: "https://source.unsplash.com/400x300/?luxury-resort"
  },

  // 🔥 KHAJURAHO
  {
    name: "The Lalit Temple View Khajuraho",
    city: "khajuraho",
    area: "near temples",
    price: 9500,
    rating: 4.7,
    contact: "+91 7676223344",
    address: "Khajuraho, MP",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?khajuraho-hotel"
  },
  {
    name: "Hotel Marigold Khajuraho",
    city: "khajuraho",
    area: "near temples",
    price: 6000,
    rating: 4.3,
    contact: "+91 7676234455",
    address: "Khajuraho, MP",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 GWALIOR
  {
    name: "Usha Kiran Palace",
    city: "gwalior",
    area: "gwalior fort",
    price: 9000,
    rating: 4.8,
    contact: "+91 7512223344",
    address: "Gwalior Fort Road, Gwalior, MP",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?palace-hotel"
  },
  {
    name: "Hotel Clarks Gwalior",
    city: "gwalior",
    area: "near fort",
    price: 7000,
    rating: 4.4,
    contact: "+91 7512234455",
    address: "Near Gwalior Fort, Gwalior, MP",
    facilities: ["WiFi", "Restaurant", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 ORCHHA
  {
    name: "Orchha Resort",
    city: "orchha",
    area: "near betwa river",
    price: 5500,
    rating: 4.2,
    contact: "+91 7694231122",
    address: "Orchha, MP",
    facilities: ["Pool", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 MUMBAI
  {
    name: "The Taj Mahal Palace",
    city: "mumbai",
    area: "colaba",
    price: 15000,
    rating: 4.9,
    contact: "+91 2222661234",
    address: "Apollo Bunder, Colaba, Mumbai, MH",
    facilities: ["Luxury", "Pool", "Spa", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "JW Marriott Mumbai",
    city: "mumbai",
    area: "juhu",
    price: 14000,
    rating: 4.8,
    contact: "+91 2222681234",
    address: "Juhu Beach, Mumbai, MH",
    facilities: ["Beach View", "Gym", "Spa"],
    image: "https://source.unsplash.com/400x300/?resort"
  },
  {
    name: "Trident Mumbai",
    city: "mumbai",
    area: "nariman point",
    price: 13000,
    rating: 4.7,
    contact: "+91 2222612345",
    address: "Nariman Point, Mumbai, MH",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 PUNE
  {
    name: "Marriott Pune",
    city: "pune",
    area: "wadgaon",
    price: 9000,
    rating: 4.6,
    contact: "+91 2023451234",
    address: "Wadgaon, Pune, MH",
    facilities: ["Pool", "Restaurant", "Spa"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Hyatt Pune",
    city: "pune",
    area: "viman nagar",
    price: 8500,
    rating: 4.5,
    contact: "+91 2023455678",
    address: "Viman Nagar, Pune, MH",
    facilities: ["Gym", "WiFi", "Pool"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 AURANGABAD
  {
    name: "Hotel Rama International",
    city: "aurangabad",
    area: "cidco",
    price: 7000,
    rating: 4.4,
    contact: "+91 2402341234",
    address: "CIDCO, Aurangabad, MH",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 NASHIK
  {
    name: "Express Inn Nashik",
    city: "nashik",
    area: "shivaji nagar",
    price: 6000,
    rating: 4.3,
    contact: "+91 2532341234",
    address: "Shivaji Nagar, Nashik, MH",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

    // 🔥 BANGALORE
  {
    name: "The Leela Palace Bengaluru",
    city: "karnataka",
    area: "bangalore",
    price: 15000,
    rating: 4.8,
    contact: "+91 8025211234",
    address: "Old Airport Rd, Bengaluru, Karnataka 560008",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "ITC Gardenia Bengaluru",
    city: "karnataka",
    area: "bangalore",
    price: 13000,
    rating: 4.7,
    contact: "+91 8022129898",
    address: "Residency Rd, Bengaluru, Karnataka 560025",
    facilities: ["Spa", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 MYSORE
  {
    name: "Radisson Blu Plaza Hotel Mysore",
    city: "karnataka",
    area: "mysore",
    price: 8000,
    rating: 4.6,
    contact: "+91 8217101234",
    address: "MG Road, Mysuru, Karnataka 570010",
    facilities: ["Pool", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?resort"
  },
  {
    name: "Royal Orchid Metropole Mysore",
    city: "karnataka",
    area: "mysore",
    price: 7000,
    rating: 4.4,
    contact: "+91 8214255566",
    address: "Jhansi Lakshmi Bai Rd, Mysuru",
    facilities: ["Heritage", "Garden"],
    image: "https://source.unsplash.com/400x300/?heritage-hotel"
  },

  // 🔥 COORG
  {
    name: "Evolve Back Coorg",
    city: "karnataka",
    area: "coorg",
    price: 18000,
    rating: 4.9,
    contact: "+91 8272255666",
    address: "Karadigodu Post, Siddapur, Coorg",
    facilities: ["Luxury", "Nature"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 MANGALORE
  {
    name: "The Ocean Pearl",
    city: "karnataka",
    area: "mangalore",
    price: 6000,
    rating: 4.3,
    contact: "+91 8242456789",
    address: "Navabharath Circle, Mangalore",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 HAMPI
  {
    name: "Hyatt Place Hampi",
    city: "karnataka",
    area: "hampi",
    price: 9000,
    rating: 4.5,
    contact: "+91 8394221234",
    address: "Vidyanagar Township, Hampi",
    facilities: ["Pool", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

    // 🔥 RANCHI
  {
    name: "Radisson Blu Hotel Ranchi",
    city: "jharkhand",
    area: "ranchi",
    price: 8000,
    rating: 4.5,
    contact: "+91 6516602222",
    address: "Main Rd, Kadru Diversion, Ranchi, Jharkhand 834001",
    facilities: ["Pool", "Spa", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },
  {
    name: "Capitol Hill Hotel",
    city: "jharkhand",
    area: "ranchi",
    price: 6500,
    rating: 4.3,
    contact: "+91 6512331234",
    address: "Mahatma Gandhi Main Rd, Ranchi, Jharkhand",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 JAMSHEDPUR
  {
    name: "The Sonnet Hotel",
    city: "jharkhand",
    area: "jamshedpur",
    price: 7000,
    rating: 4.4,
    contact: "+91 6576617700",
    address: "Inner Circle Rd, Bistupur, Jamshedpur, Jharkhand",
    facilities: ["Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Ramada by Wyndham Jamshedpur",
    city: "jharkhand",
    area: "jamshedpur",
    price: 7500,
    rating: 4.5,
    contact: "+91 6576603000",
    address: "Golmuri, Jamshedpur, Jharkhand",
    facilities: ["Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 DHANBAD
  {
    name: "Cocoon Luxury Business Hotel",
    city: "jharkhand",
    area: "dhanbad",
    price: 6000,
    rating: 4.2,
    contact: "+91 3262314444",
    address: "Bank More, Dhanbad, Jharkhand",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 DEOGHAR
  {
    name: "Hotel Yashoda International",
    city: "jharkhand",
    area: "deoghar",
    price: 5000,
    rating: 4.1,
    contact: "+91 6432223000",
    address: "Tower Chowk, Deoghar, Jharkhand",
    facilities: ["WiFi", "AC"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 BOKARO
  {
    name: "Hotel Hans Regency",
    city: "jharkhand",
    area: "bokaro",
    price: 5500,
    rating: 4.2,
    contact: "+91 6542245555",
    address: "Sector 4, Bokaro Steel City, Jharkhand",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

    // 🔥 GURGAON (GURUGRAM)
  {
    name: "The Oberoi Gurgaon",
    city: "haryana",
    area: "gurgaon",
    price: 15000,
    rating: 4.8,
    contact: "+91 1242451234",
    address: "443, Udyog Vihar Phase V, Gurugram, Haryana 122016",
    facilities: ["Luxury", "Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "The Leela Ambience Hotel & Residences",
    city: "haryana",
    area: "gurgaon",
    price: 12000,
    rating: 4.7,
    contact: "+91 1244771234",
    address: "Ambience Island, DLF Phase 3, Gurugram, Haryana 122002",
    facilities: ["Pool", "Gym", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },
  {
    name: "Trident Gurgaon",
    city: "haryana",
    area: "gurgaon",
    price: 11000,
    rating: 4.7,
    contact: "+91 1242450505",
    address: "443, Udyog Vihar Phase V, Gurugram, Haryana 122016",
    facilities: ["Spa", "Pool"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 FARIDABAD
  {
    name: "Vivanta Surajkund",
    city: "haryana",
    area: "faridabad",
    price: 9000,
    rating: 4.5,
    contact: "+91 1294190000",
    address: "Shooting Range Rd, Surajkund, Faridabad, Haryana 121009",
    facilities: ["Pool", "Spa"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 PANIPAT
  {
    name: "Days Hotel by Wyndham Panipat",
    city: "haryana",
    area: "panipat",
    price: 6000,
    rating: 4.2,
    contact: "+91 1802648888",
    address: "Opp. Sector 25 Part II, Huda, Panipat, Haryana 132103",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 KURUKSHETRA
  {
    name: "Hotel Divine Clarks Inn",
    city: "haryana",
    area: "kurukshetra",
    price: 5000,
    rating: 4.1,
    contact: "+91 1744230000",
    address: "Pipli Rd, Kurukshetra, Haryana 136118",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },
    // 🔥 KARNAL
  {
    name: "Noormahal Palace Hotel",
    city: "haryana",
    area: "karnal",
    price: 8500,
    rating: 4.6,
    contact: "+91 1842404040",
    address: "NH-1, Sector 32, Karnal, Haryana",
    facilities: ["Luxury", "Pool"],
    image: "https://source.unsplash.com/400x300/?palace-hotel"
  },

  // 🔥 HISAR
  {
    name: "Hotel Grace Hisar",
    city: "haryana",
    area: "hisar",
    price: 4500,
    rating: 4.0,
    contact: "+91 1662270001",
    address: "Hisar, Haryana",
    facilities: ["WiFi", "AC"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 ITANAGAR
  {
    name: "Cygnett Inn Trendz Itanagar",
    city: "arunachal",
    area: "itanagar",
    price: 5000,
    rating: 4.2,
    contact: "+91 3602214444",
    address: "Ganga Market, Itanagar, Arunachal Pradesh 791111",
    facilities: ["WiFi", "Restaurant", "AC"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },
  {
    name: "Hotel Blue Pine, Itanagar",
    city: "arunachal",
    area: "itanagar",
    price: 4000,
    rating: 4.0,
    contact: "+91 3602291234",
    address: "Bank Tinali, Itanagar, Arunachal Pradesh 791111",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 TAWANG
  {
    name: "Hotel Tawang Heights",
    city: "arunachal",
    area: "tawang",
    price: 4500,
    rating: 4.3,
    contact: "+91 3794223456",
    address: "Near Tawang Monastery, Tawang, Arunachal Pradesh 790104",
    facilities: ["View", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?mountain-hotel"
  },
  {
    name: "Hotel Mon Paradise, Tawang",
    city: "arunachal",
    area: "tawang",
    price: 4200,
    rating: 4.1,
    contact: "+91 3794221122",
    address: "Old Market, Tawang, Arunachal Pradesh 790104",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 ZIRO
  {
    name: "Ziro Valley Resort",
    city: "arunachal",
    area: "ziro",
    price: 5500,
    rating: 4.4,
    contact: "+91 9436054321",
    address: "Ziro Valley, Lower Subansiri, Arunachal Pradesh",
    facilities: ["Nature", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?nature-resort"
  },

  // 🔥 BOMDILA
  {
    name: "Hotel Tsepal Yangjom, Bomdila",
    city: "arunachal",
    area: "bomdila",
    price: 3500,
    rating: 4.0,
    contact: "+91 3782245678",
    address: "Bomdila, Arunachal Pradesh 790001",
    facilities: ["WiFi", "View"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 PASIGHAT
  {
    name: "The Siang Hotel, Pasighat",
    city: "arunachal",
    area: "pasighat",
    price: 4000,
    rating: 4.1,
    contact: "+91 9436045678",
    address: "Pasighat, Arunachal Pradesh 791102",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

    // 🔥 RAIPUR
  {
    name: "Courtyard by Marriott Raipur",
    city: "chhattisgarh",
    area: "raipur",
    price: 8500,
    rating: 4.5,
    contact: "+91 7714333333",
    address: "NH-6, Labhandi, Raipur, Chhattisgarh 492001",
    facilities: ["Pool", "Gym", "Luxury"],
    image: "https://source.unsplash.com/400x300/?luxury-hotel"
  },
  {
    name: "Sayaji Hotel Raipur",
    city: "chhattisgarh",
    area: "raipur",
    price: 7000,
    rating: 4.4,
    contact: "+91 7716655555",
    address: "Jivan Vihar, Raipur, Chhattisgarh 492001",
    facilities: ["Restaurant", "WiFi", "Gym"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  },

  // 🔥 BILASPUR
  {
    name: "Hotel East Park Bilaspur",
    city: "chhattisgarh",
    area: "bilaspur",
    price: 5000,
    rating: 4.2,
    contact: "+91 7752408888",
    address: "Agrasen Chowk, Bilaspur, Chhattisgarh 495001",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel"
  },

  // 🔥 JAGDALPUR
  {
    name: "Naman Bastar Resort",
    city: "chhattisgarh",
    area: "jagdalpur",
    price: 6000,
    rating: 4.3,
    contact: "+91 7587400000",
    address: "Jagdalpur, Bastar, Chhattisgarh 494001",
    facilities: ["Resort", "Nature"],
    image: "https://source.unsplash.com/400x300/?resort"
  },

  // 🔥 DHAMTARI
  {
    name: "Gangrel Resort",
    city: "chhattisgarh",
    area: "dhamtari",
    price: 4500,
    rating: 4.1,
    contact: "+91 7587200000",
    address: "Near Gangrel Dam, Dhamtari, Chhattisgarh",
    facilities: ["Lake View", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?lake-resort"
  },

 
  // 🔥 SHIMLA
  {
    name: "The Oberoi Cecil",
    city: "himachal",
    area: "shimla",
    price: 12000,
    rating: 4.8,
    contact: "+91 1772804848",
    address: "Chaura Maidan Rd, Shimla, Himachal Pradesh 171004",
    facilities: ["Luxury", "Spa", "Pool"],
    image: "https://source.unsplash.com/400x300/?shimla-hotel"
  },
  {
    name: "Radisson Hotel Shimla",
    city: "himachal",
    area: "shimla",
    price: 9000,
    rating: 4.5,
    contact: "+91 1772659012",
    address: "Lower Bharari Rd, Shimla, Himachal Pradesh 171001",
    facilities: ["WiFi", "Restaurant"],
    image: "https://source.unsplash.com/400x300/?hotel-shimla"
  },

  // 🔥 MANALI
  {
    name: "The Himalayan, Manali",
    city: "himachal",
    area: "manali",
    price: 11000,
    rating: 4.7,
    contact: "+91 1902250333",
    address: "Hadimba Rd, Manali, Himachal Pradesh 175131",
    facilities: ["Luxury", "Pool"],
    image: "https://source.unsplash.com/400x300/?manali-hotel"
  },
  {
    name: "Span Resort & Spa",
    city: "himachal",
    area: "manali",
    price: 9500,
    rating: 4.6,
    contact: "+91 1902254000",
    address: "Kullu Manali Hwy, Manali, Himachal Pradesh",
    facilities: ["Spa", "River View"],
    image: "https://source.unsplash.com/400x300/?resort-manali"
  },

  // 🔥 DHARAMSHALA
  {
    name: "Fortune Park Moksha",
    city: "himachal",
    area: "dharamshala",
    price: 8500,
    rating: 4.5,
    contact: "+91 1892222222",
    address: "Strawberry Hills, Dharamshala, Himachal Pradesh",
    facilities: ["Spa", "Gym"],
    image: "https://source.unsplash.com/400x300/?dharamshala-hotel"
  },

  // 🔥 DALHOUSIE
  {
    name: "Grand View Hotel Dalhousie",
    city: "himachal",
    area: "dalhousie",
    price: 7000,
    rating: 4.4,
    contact: "+91 1899224001",
    address: "Subhash Chowk, Dalhousie, Himachal Pradesh",
    facilities: ["Restaurant", "WiFi"],
    image: "https://source.unsplash.com/400x300/?dalhousie-hotel"
  },

  // 🔥 KASAULI
  {
    name: "Kasauli Resort by Piccadilly",
    city: "himachal",
    area: "kasauli",
    price: 8000,
    rating: 4.3,
    contact: "+91 1792267000",
    address: "Kasauli, Himachal Pradesh",
    facilities: ["Pool", "View"],
    image: "https://source.unsplash.com/400x300/?kasauli-resort"
  },

// 🔥 RANDOM (Himachal)
...Array.from({ length: 10 }, (_, i) => ({
  name: `Himachal Hotel ${i + 1}`,   // ✅ FIXED
  city: "himachal",
  area: "other",
  price: 2500 + i * 300,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9800000${i}`,       // ✅ FIXED
  address: "Himachal Pradesh",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),

// 🔥 OTHER TOWNS (Chhattisgarh)
...Array.from({ length: 12 }, (_, i) => ({
  name: `Chhattisgarh Hotel ${i + 1}`,   // ✅ FIXED
  city: "chhattisgarh",
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,           // ✅ FIXED
  address: "Chhattisgarh",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),


// 🔥 OTHER TOWNS (Arunachal)
...Array.from({ length: 10 }, (_, i) => ({
  name: `Arunachal Hotel ${i + 1}`,   // ✅ FIXED
  city: "arunachal",
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,        // ✅ FIXED
  address: "Arunachal Pradesh",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),


 // 🔥 RANDOM (Haryana)
...Array.from({ length: 15 }, (_, i) => ({
  name: `Haryana Hotel ${i + 1}`,   // ✅ FIXED
  city: "haryana",
  area: "other",
  price: 2500 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9810000${i}`,      // ✅ FIXED
  address: "Haryana",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),
 // 🔥 RANDOM (Jharkhand)
...Array.from({ length: 12 }, (_, i) => ({
  name: `Jharkhand Hotel ${i + 1}`,   // ✅ FIXED
  city: "jharkhand",
  area: "other",
  price: 2500 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,        // ✅ FIXED
  address: "Jharkhand",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),

 // 🔥 RANDOM (Karnataka)
...Array.from({ length: 15 }, (_, i) => ({
  name: `Karnataka Hotel ${i + 1}`,   // ✅ FIXED
  city: "karnataka",
  area: "other",
  price: 2500 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,        // ✅ FIXED
  address: "Karnataka",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),

  // 🔥 MORE RANDOM (Maharashtra)
...Array.from({ length: 15 }, (_, i) => ({
  name: `Maharashtra Hotel ${i + 1}`,   // ✅ backticks
  city: "maharashtra",
  area: "other",
  price: 2500 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,          // ✅ string
  address: "Maharashtra",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),

  // 🔥 MORE RANDOM (MP)
...Array.from({ length: 15 }, (_, i) => ({
  name: `MP Hotel ${i + 1}`,   // ✅ backticks use karo
  city: "mp",
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,  // ✅ string banaya
  address: "Madhya Pradesh",
  facilities: ["WiFi", "AC"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
})),

  ...Array.from({ length: 15 }, (_, i) => ({
  name: `Bihar Hotel ${i + 1}`,   // ✅ backticks
  city: "bihar",
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,     // ✅ string
  address: "Bihar",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),

 ...Array.from({ length: 10 }, (_, i) => ({
  name: `Rajasthan Hotel ${i + 1}`,   // ✅ backticks
  city: "rajasthan",
  area: "other",
  price: 3000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,        // ✅ string
  address: "Rajasthan",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),

  ...Array.from({ length: 15 }, (_, i) => ({
  name: `Kerala Hotel ${i + 1}`,   // ✅ backticks
  city: "kerala",                  // ✅ correct
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9001000${i}`,      // ✅ string
  address: "Kerala",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),

 ...Array.from({ length: 15 }, (_, i) => ({
  name: `Odisha Hotel ${i + 1}`,   // ✅ backticks
  city: "odisha",                  // ✅ correct
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,      // ✅ string
  address: "Odisha",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),

  ...Array.from({ length: 15 }, (_, i) => ({
  name: `UP Hotel ${i + 1}`,      // ✅ backticks
  city: "uttarpradesh",           // ⚠️ no space
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,     // ✅ string
  address: "Uttar Pradesh",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),

  ...Array.from({ length: 15 }, (_, i) => ({
  name: `WB Hotel ${i + 1}`,   // ✅ backticks use karo
  city: "westbengal",          // ⚠️ IMPORTANT (space hata diya)
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9000000${i}`,  // ✅ string banaya
  address: "West Bengal",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),
 

  

  // 🔥 EXTRA AUTO (20+ hotels)
  ...Array.from({ length: 20 }, (_, i) => ({
    name: `Uttarakhand Hotel ${i + 1}`,
    city: "uttarakhand",
    area: ["rishikesh","nainital","mussoorie","dehradun"][i % 4],
    price: 2500 + i * 300,
    rating: 3.5 + (i % 5) * 0.3,
    contact: `+91 90000001${i}`,
    address: "Uttarakhand",
    facilities: ["WiFi", "AC"],
    image: "https://source.unsplash.com/400x300/?hotel-room"
  })),


  // 🔥 MORE RANDOM (fill to 30+)
  ...Array.from({ length: 20 }, (_, i) => ({
    name: `Goa Hotel ${i + 1}`,
    city: "goa",
    area: "baga",
    price: 2000 + i * 200,
    rating: 3.5 + (i % 5) * 0.3,
    contact: `+91 90000000${i}`,
    address: "Goa",
    facilities: ["WiFi", "AC"],
    image: "https://source.unsplash.com/400x300/?hotel,room"
  })),

  ...Array.from({ length: 20 }, (_, i) => ({
  name: `Assam Hotel ${i + 1}`,   // ✅ backticks use karo
  city: "assam",
  area: "other",
  price: 2000 + i * 200,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 9864000${11 + i}`, // ✅ string bana diya
  address: "Assam",
  facilities: ["WiFi", "AC"],
  image: "https://source.unsplash.com/400x300/?hotel,room"
})),

  // 🔥 PUNJAB AUTO HOTELS (20+)
...Array.from({ length: 20 }, (_, i) => ({
  name: `Punjab Hotel ${i + 1}`,
  city: "punjab",
  area: ["amritsar", "chandigarh", "ludhiana", "jalandhar"][i % 4],
  price: 3000 + i * 250,
  rating: 3.5 + (i % 5) * 0.3,
  contact: `+91 91000000${i}`,
  address: "Punjab",
  facilities: ["WiFi", "AC", "Parking"],
  image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
}))
];



/// 🏖️ PLACES DATA (STATE-WISE)
const places = {
  goa: [
    {
      name: "Baga Beach",
      description: "Famous for nightlife & water sports",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
      name: "Calangute Beach",
      description: "Queen of beaches",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
      name: "Anjuna Beach",
      description: "Famous flea market & parties",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
      name: "Vagator Beach",
      description: "Cliff views & sunset",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    },
    {
      name: "Dudhsagar Falls",
      description: "Huge waterfall",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    }
  ],
  madhyapradesh: [
     { name: "Khajuraho Temples", 
    description: "UNESCO heritage erotic temples", 
    image: "https://source.unsplash.com/400x300/?khajuraho-temple" },

  { name: "Bhopal Upper Lake", 
    description: "Scenic lake and boating", 
    image: "https://source.unsplash.com/400x300/?bhopal-lake" },

  { name: "Orchha Fort & Palaces", 
    description: "Historic fort & palaces along Betwa river", 
    image: "https://source.unsplash.com/400x300/?orchha-fort" },

  { name: "Pachmarhi", 
    description: "Hill station, waterfalls & caves", 
    image: "https://source.unsplash.com/400x300/?pachmarhi" },
  { name: "Ujjain Mahakaleshwar", 
    description: "Famous Jyotirlinga temple", 
    image: "https://source.unsplash.com/400x300/?ujjain-temple" },

  { name: "Gwalior Fort", 
    description: "Historic fort with palaces", 
    image: "https://source.unsplash.com/400x300/?gwalior-fort" }
  ],

  maharashtra: [
    { name: "Gateway of India", 
    description: "Iconic monument in Mumbai", 
    image: "https://source.unsplash.com/400x300/?gateway-of-india" },

  { name: "Marine Drive", 
    description: "Scenic promenade in Mumbai", 
    image: "https://source.unsplash.com/400x300/?marine-drive" },

  { name: "Ajanta & Ellora Caves", 
    description: "UNESCO heritage rock-cut caves", 
    image: "https://source.unsplash.com/400x300/?ajanta-ellora" },

  { name: "Shirdi Sai Baba Temple", 
    description: "Famous pilgrimage site", 
    image: "https://source.unsplash.com/400x300/?shirdi-temple" },
  { name: "Sula Vineyards", 
    description: "Wine tasting & vineyard tours in Nashik", 
    image: "https://source.unsplash.com/400x300/?vineyard" },

  { name: "Lalbagh Palace Pune",
    description: "Historic palace in Pune", 
    image: "https://source.unsplash.com/400x300/?lalbagh-palace" }
  ],

  karnataka: [
      { name: "Mysore Palace", 
    description: "Royal palace of Mysuru", 
    image: "https://source.unsplash.com/400x300/?mysore-palace" },

  { name: "Hampi Ruins", 
    description: "UNESCO World Heritage site", 
    image: "https://source.unsplash.com/400x300/?hampi" },

  { name: "Coorg Hills", 
    description: "Scenic hill station with coffee plantations", 
    image: "https://source.unsplash.com/400x300/?coorg" },

  { name: "Jog Falls", 
    description: "One of India's highest waterfalls", 
    image: "https://source.unsplash.com/400x300/?waterfall" },

  { name: "Gokarna Beach", 
    description: "Peaceful beach destination", 
    image: "https://source.unsplash.com/400x300/?beach" },

  { name: "Bangalore Palace", 
    description: "Historic palace in Bengaluru", 
    image: "https://source.unsplash.com/400x300/?bangalore-palace" }
  ],

  jharkhand: [
      // 🔥 RANCHI
  { name: "Hundru Falls",
    description: "One of the highest waterfalls in Jharkhand", 
    image: "https://source.unsplash.com/400x300/?waterfall" },

  { name: "Rock Garden Ranchi", 
    description: "Famous garden with scenic views", 
    image: "https://source.unsplash.com/400x300/?rock-garden" },

  // 🔥 JAMSHEDPUR
  { name: "Jubilee Park", 
    description: "Beautiful park with gardens and fountains", 
    image: "https://source.unsplash.com/400x300/?park" },

  { name: "Dimna Lake", 
    description: "Popular picnic and boating spot", 
    image: "https://source.unsplash.com/400x300/?lake" },

  // 🔥 DEOGHAR
  { name: "Baidyanath Dham", 
    description: "Famous Jyotirlinga temple", 
    image: "https://source.unsplash.com/400x300/?temple" },

  // 🔥 NETARHAT
  { name: "Netarhat Hill Station", 
    description: "Queen of Chotanagpur hills", 
    image: "https://source.unsplash.com/400x300/?hill-station" },

  // 🔥 BETLA
  { name: "Betla National Park", 
    description: "Wildlife sanctuary with forests", 
    image: "https://source.unsplash.com/400x300/?national-park" }
  ],

  harayana: [
      // 🔥 GURGAON
  { name: "Kingdom of Dreams",
     description: "Famous entertainment and cultural center", 
     image: "https://source.unsplash.com/400x300/?kingdom-of-dreams" },

  { name: "Cyber Hub",
    description: "Popular dining & nightlife hub",
    image: "https://source.unsplash.com/400x300/?cyber-hub" },

  // 🔥 KURUKSHETRA
  { name: "Brahma Sarovar", 
    description: "Sacred water tank associated with Mahabharata", 
    image: "https://source.unsplash.com/400x300/?brahma-sarovar" },

  { name: "Jyotisar",
     description: "Place where Bhagavad Gita was delivered",
      image: "https://source.unsplash.com/400x300/?jyotisar" },

  // 🔥 FARIDABAD
  { name: "Surajkund Lake",
     description: "Famous for Surajkund Mela", 
     image: "https://source.unsplash.com/400x300/?surajkund" },

  // 🔥 PANIPAT
  { name: "Panipat Museum",
     description: "Historical museum of Panipat battles",
      image: "https://source.unsplash.com/400x300/?museum" },

  // 🔥 MORNI HILLS
  { name: "Morni Hills",
    description: "Only hill station of Haryana",
    image: "https://source.unsplash.com/400x300/?morni-hills" }
  ],

  arunachal: [
      {
    name: "Tawang Monastery",
    description: "India’s largest monastery with stunning mountain views",
    image: "https://source.unsplash.com/400x300/?tawang-monastery"
  },
  {
    name: "Ziro Valley",
    description: "Beautiful valley known for rice fields and scenic landscapes",
    image: "https://source.unsplash.com/400x300/?ziro-valley"
  },
  {
    name: "Sela Pass",
    description: "High-altitude mountain pass with snow and lakes",
    image: "https://source.unsplash.com/400x300/?sela-pass"
  },
  {
    name: "Bomdila Monastery",
    description: "Peaceful monastery with Himalayan views",
    image: "https://source.unsplash.com/400x300/?bomdila"
  },
  {
    name: "Namdapha National Park",
    description: "Biodiversity hotspot with rare wildlife species",
    image: "https://source.unsplash.com/400x300/?national-park"
  },
  {
  name: "Itanagar Wildlife Sanctuary",
  description: "Sanctuary with rich flora and fauna",
  image: "https://source.unsplash.com/400x300/?wildlife"
},
{
  name: "Parshuram Kund",
  description: "Sacred pilgrimage site near Lohit River",
  image: "https://source.unsplash.com/400x300/?temple-river"
},
  {
    name: "Roing",
    description: "Gateway to Mehao Wildlife Sanctuary",
    image: "https://source.unsplash.com/400x300/?arunachal"
  }
  ],

  andhra: [
      {
    name: "Tirupati Balaji Temple",
    description: "One of the richest and most visited temples in the world",
    image: "https://source.unsplash.com/400x300/?tirupati-temple"
  },
  {
    name: "Araku Valley",
    description: "Beautiful hill station with coffee plantations and waterfalls",
    image: "https://source.unsplash.com/400x300/?araku-valley"
  },
  {
    name: "Rishikonda Beach",
    description: "Famous beach in Visakhapatnam for water sports",
    image: "https://source.unsplash.com/400x300/?beach"
  },
  {
    name: "Borra Caves",
    description: "Ancient limestone caves with stunning formations",
    image: "https://source.unsplash.com/400x300/?caves"
  },
  {
    name: "Amaravati Stupa",
    description: "Historic Buddhist site with ancient relics",
    image: "https://source.unsplash.com/400x300/?stupa"
  },
  {
    name: "Undavalli Caves",
    description: "Rock-cut caves near Vijayawada",
    image: "https://source.unsplash.com/400x300/?rock-caves"
  }
  ],

  chhattisgarh: [
      {
    name: "Chitrakote Waterfall",
    description: "Known as the Niagara Falls of India, located near Jagdalpur",
    image: "https://source.unsplash.com/400x300/?waterfall"
  },
  {
    name: "Tirathgarh Falls",
    description: "Beautiful multi-tiered waterfall in Bastar region",
    image: "https://source.unsplash.com/400x300/?waterfall,forest"
  },
  {
    name: "Kanger Valley National Park",
    description: "Famous for caves, waterfalls and rich biodiversity",
    image: "https://source.unsplash.com/400x300/?national-park"
  },
  {
    name: "Barnawapara Wildlife Sanctuary",
    description: "Home to diverse wildlife species near Raipur",
    image: "https://source.unsplash.com/400x300/?wildlife"
  },
  {
    name: "Sirpur",
    description: "Ancient archaeological site with temples and monasteries",
    image: "https://source.unsplash.com/400x300/?temple"
  },
  {
    name: "Gangrel Dam",
    description: "Popular picnic spot with scenic lake views",
    image: "https://source.unsplash.com/400x300/?dam"
  }

  ], 

  himanchal: [
     // 🔥 SHIMLA
  { name: "Mall Road", 
    description: "Famous shopping street in Shimla",
     image: "https://source.unsplash.com/400x300/?mall-road-shimla" },

  { name: "Jakhoo Temple", 
    description: "Temple dedicated to Lord Hanuman", 
    image: "https://source.unsplash.com/400x300/?jakhoo-temple" },

  // 🔥 MANALI
  { name: "Solang Valley", 
    description: "Adventure sports & snow activities", 
    image: "https://source.unsplash.com/400x300/?solang-valley" },

  {name:  "Rohtang Pass", 
    description: "Snow-covered mountain pass", 
    image: "https://source.unsplash.com/400x300/?rohtang-pass" },

  // 🔥 DHARAMSHALA
  { name: "McLeod Ganj", 
    description: "Home of Dalai Lama & Tibetan culture",
     image: "https://source.unsplash.com/400x300/?mcleodganj" },

  // 🔥 DALHOUSIE
  { name: "Khajjiar", 
    description: "Mini Switzerland of India", 
    image: "https://source.unsplash.com/400x300/?khajjiar" },

  // 🔥 KULLU
  { name: "Kullu Valley",
     description: "Scenic valley with rivers & temples", 
     image: "https://source.unsplash.com/400x300/?kullu-valley" },

  // 🔥 SPITI
  { name: "Spiti Valley", 
    description: "Cold desert mountain valley", 
    image: "https://source.unsplash.com/400x300/?spiti-valley" }
  ],





  punjab: [
    {
      name: "Golden Temple",
      description: "Famous Sikh shrine",
      image: "https://images.unsplash.com/photo-1588591797075-4f2fba4a6c3c"
    },
    {
      name: "Jallianwala Bagh",
      description: "Historical site",
      image: "https://images.unsplash.com/photo-1588591797075-4f2fba4a6c3c"
    },
    {
      name: "Wagah Border",
      description: "India-Pakistan ceremony",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    {
      name: "Rock Garden",
      description: "Unique sculpture garden",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    },
    {
      name: "Sukhna Lake",
      description: "Beautiful lake",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470"
    }
  ],

  bihar: [
      { name: "Mahabodhi Temple", 
    description: "World Heritage Site & Buddhist pilgrimage in Bodh Gaya",
     image: "https://source.unsplash.com/400x300/?mahabodhi-temple" },

  { name: "Nalanda University",description: "Ancient university ruins and historical site", 
    image: "https://source.unsplash.com/400x300/?nalanda-university" },

  { name: "Rajgir Hot Springs",
     description: "Sacred hot springs with scenic surroundings", 
     image: "https://source.unsplash.com/400x300/?rajgir-hot-springs" },

  { name: 
    "Patna Sahib Gurudwara",
     description: "Historic Sikh pilgrimage site", 
     image: "https://source.unsplash.com/400x300/?gurudwara" },

  { name: "Vikramshila University Ruins", 
    description: "Ancient learning center and archaeological site",
     image: "https://source.unsplash.com/400x300/?vikramshila-university" }

],

rajasthan: [
    // JAIPUR
  { name: "Amber Fort", 
    description: "Historic fort with panoramic views of Jaipur",
     image: "https://source.unsplash.com/400x300/?amber-fort" },
  { 
    name: "City Palace, Jaipur",
     description: "Royal palace complex with museums and gardens",
      image: "https://source.unsplash.com/400x300/?city-palace-jaipur" },

  { name: "Hawa Mahal",
     description: "The iconic palace of winds in Jaipur",
      image: "https://source.unsplash.com/400x300/?hawa-mahal" },

  // UDAIPUR
  { name: "Lake Pichola",
     description: "Scenic lake in Udaipur with boat rides",
      image: "https://source.unsplash.com/400x300/?lake-pichola" },
      
  { name: "Jag Mandir Palace", 
    description: "Island palace in Lake Pichola", 
    image: "https://source.unsplash.com/400x300/?jag-mandir" },

  { name: "City Palace, Udaipur", 
    description: "Grand palace museum with royal history", 
    image: "https://source.unsplash.com/400x300/?udaipur-palace" },

  // JODHPUR
  { name: "Mehrangarh Fort", 
    description: "Massive fort overlooking Jodhpur city", 
    image: "https://source.unsplash.com/400x300/?mehrangarh-fort" },

  { name: "Umaid Bhawan Palace Museum", 
    description: "Museum inside the royal palace", 
    image: "https://source.unsplash.com/400x300/?umaid-bhawan-museum" },

  // JAISALMER
  { name: "Jaisalmer Fort",
     description: "Golden fort in the heart of the Thar Desert",
      image: "https://source.unsplash.com/400x300/?jaisalmer-fort" },

  { name: "Sam Sand Dunes", 
    description: "Desert experience with camel rides & sunset views",
     image: "https://source.unsplash.com/400x300/?sam-sand-dunes" },

  // PUSHKAR
  { name: "Pushkar Lake & Brahma Temple",
     description: "Holy lake and temple, famous pilgrimage site", 
     image: "https://source.unsplash.com/400x300/?pushkar-lake" }

],

kerala: [
    { name: "Munnar Tea Gardens",
     description: "Lush green hills and tea plantations",
     image: "https://source.unsplash.com/400x300/?munnar-tea-garden" },
  { name: "Alleppey Backwaters",
     description: "Famous backwaters with houseboats", 
     image: "https://source.unsplash.com/400x300/?alleppey-backwaters" },
  { name: "Fort Kochi",
     description: "Historic colonial town with churches and streets", 
     image: "https://source.unsplash.com/400x300/?fort-kochi" },
  { name: "Athirappilly Waterfalls", 
    description: "Largest waterfall in Kerala, scenic view",
     image: "https://source.unsplash.com/400x300/?athirappilly-waterfall" },
  { name: "Padmanabhaswamy Temple, Thiruvananthapuram", 
    description: "Ancient temple with Dravidian architecture",
     image: "https://source.unsplash.com/400x300/?padmanabhaswamy-temple" },
  { name: "Varkala Beach", 
    description: "Cliffside beach with natural springs", 
    image: "https://source.unsplash.com/400x300/?varkala-beach" },
  { name: "Wayanad Wildlife Sanctuary", 
    description: "Rich flora and fauna in Western Ghats",
     image: "https://source.unsplash.com/400x300/?wayanad-wildlife" }
],

odisha: [
   { name: "Jagannath Temple, Puri",
    description: "Historic temple dedicated to Lord Jagannath",
    image: "https://source.unsplash.com/400x300/?jagannath-temple" },

  { name: "Konark Sun Temple",
    description: "UNESCO World Heritage Site, famous Sun Temple",
    image: "https://source.unsplash.com/400x300/?konark-sun-temple" },

  { name: "Chilika Lake",
    description: "Asia's largest brackish water lagoon, migratory birds haven",
    image: "https://source.unsplash.com/400x300/?chilika-lake" },

  { name: "Lingaraj Temple, Bhubaneswar",
    description: "Famous ancient Hindu temple in Bhubaneswar",
    image: "https://source.unsplash.com/400x300/?lingaraj-temple" },

  { name: "Udayagiri & Khandagiri Caves",
    description: "Historic Jain rock-cut caves near Bhubaneswar",
    image: "https://source.unsplash.com/400x300/?khandagiri-caves" },

  { name: "Dhauli Peace Pagoda",
    description: "Peace monument near Bhubaneswar, associated with Kalinga War",
    image: "https://source.unsplash.com/400x300/?dhauli-peace-pagoda" }
],

uttarpradesh: [
    // 🔥 Agra
  {
    name: "Taj Mahal",
    description: "World-famous white marble mausoleum, UNESCO World Heritage Site",
    image: "https://source.unsplash.com/400x300/?taj-mahal"
  },
  {
    name: "Fatehpur Sikri",
    description: "Historic city and UNESCO World Heritage Site built by Emperor Akbar",
    image: "https://source.unsplash.com/400x300/?fatehpur-sikri"
  },
  {
    name: "Agra Fort",
    description: "Massive red sandstone fort and UNESCO World Heritage Site",
    image: "https://source.unsplash.com/400x300/?agra-fort"
  },

  // 🔥 Lucknow
  {
    name: "Bara Imambara",
    description: "Famous historical monument built by Nawab Asaf-ud-Daula",
    image: "https://source.unsplash.com/400x300/?bara-imambara"
  },
  {
    name: "Chota Imambara",
    description: "Beautiful monument and shrine known for its ornate decorations",
    image: "https://source.unsplash.com/400x300/?chota-imambara"
  },
  {
    name: "Rumi Darwaza",
    description: "Iconic gateway of Lucknow, example of Awadhi architecture",
    image: "https://source.unsplash.com/400x300/?rumi-darwaza"
  },
  {
    name: "Hazratganj",
    description: "Famous shopping and cultural hub of Lucknow",
    image: "https://source.unsplash.com/400x300/?hazratganj"
  },

  // 🔥 Varanasi
  {
    name: "Varanasi Ghats",
    description: "Holy ghats along the Ganges river, center of rituals and ceremonies",
    image: "https://source.unsplash.com/400x300/?varanasi-ghats"
  },
  {
    name: "Sarnath",
    description: "Buddhist pilgrimage site where Lord Buddha gave his first sermon",
    image: "https://source.unsplash.com/400x300/?sarnath"
  },
  {
    name: "Kashi Vishwanath Temple",
    description: "One of the holiest Hindu temples dedicated to Lord Shiva",
    image: "https://source.unsplash.com/400x300/?kashi-vishwanath"
  },

  // 🔥 Mathura/Vrindavan
  {
    name: "Krishna Janmabhoomi",
    description: "Birthplace of Lord Krishna, major pilgrimage site",
    image: "https://source.unsplash.com/400x300/?krishna-janmabhoomi"
  },
  {
    name: "Banke Bihari Temple",
    description: "Famous temple dedicated to Lord Krishna in Vrindavan",
    image: "https://source.unsplash.com/400x300/?banke-bihari-temple"
  },
  {
    name: "ISKCON Vrindavan",
    description: "International Society for Krishna Consciousness temple in Vrindavan",
    image: "https://source.unsplash.com/400x300/?iskcon-vrindavan"
  },

  // 🔥 Prayagraj (Allahabad)
  {
    name: "Triveni Sangam",
    description: "Confluence of Ganga, Yamuna, and mythical Saraswati rivers",
    image: "https://source.unsplash.com/400x300/?triveni-sangam"
  },
  {
    name: "Kumbh Mela site",
    description: "Site of the world's largest religious gathering during Kumbh Mela",
    image: "https://source.unsplash.com/400x300/?kumbh-mela"
  },

  // 🔥 Gorakhpur
  {
    name: "Gorakhnath Temple",
    description: "Famous temple dedicated to Guru Gorakhnath, spiritual center",
    image: "https://source.unsplash.com/400x300/?gorakhnath-temple"
  },

  // 🔥 Jhansi
  {
    name: "Jhansi Fort",
    description: "Historic fort associated with Rani Laxmibai, symbol of valor",
    image: "https://source.unsplash.com/400x300/?jhansi-fort"
  },

  // 🔥 Ayodhya
  {
     name: "Ram Mandir, Ayodhya",
  description: "Historic and sacred temple dedicated to Lord Ram at his birthplace, Ayodhya. Recently reconstructed and major pilgrimage site.",
    image: "https://source.unsplash.com/400x300/?ram-janmabhoomi"
  },
  {
    name: "Hanuman Garhi",
    description: "Temple dedicated to Lord Hanuman with panoramic city views",
    image: "https://source.unsplash.com/400x300/?hanuman-garhi"
  }
],

westbengal: [
    { name: "Victoria Memorial",
     description: "Iconic marble monument in Kolkata", 
     image: "https://source.unsplash.com/400x300/?victoria-memorial" },
     
  { name: "Howrah Bridge", 
    description: "Famous cantilever bridge in Kolkata",
     image: "https://source.unsplash.com/400x300/?howrah-bridge" },

  { name: "Darjeeling Himalayan Railway",
     description: "UNESCO heritage toy train in Darjeeling", 
     image: "https://source.unsplash.com/400x300/?darjeeling-train" },

  { name: "Dakshineswar Kali Temple", 
    description: "Historic Hindu temple on Hooghly river bank", 
    image: "https://source.unsplash.com/400x300/?dakshineswar-kali-temple" },
    {
    name: "Tiger Hill, Darjeeling",
    description: "Famous viewpoint to watch sunrise over the Kanchenjunga peak",
    image: "https://source.unsplash.com/400x300/?tiger-hill-darjeeling"
  },
  {
    name: "Sundarbans National Park",
    description: "UNESCO World Heritage site and largest mangrove forest home to Royal Bengal Tigers",
    image: "https://source.unsplash.com/400x300/?sundarbans"
  },
  {
    name: "Shantiniketan",
    description: "Town founded by Rabindranath Tagore, famous for Visva Bharati University and cultural festivals",
    image: "https://source.unsplash.com/400x300/?shantiniketan"
  }
],

assam: [
      { name: "Kaziranga National Park",
     description: "UNESCO World Heritage Site and famous for the one‑horned rhinoceros and diverse wildlife",
      image: "https://source.unsplash.com/400x300/?kaziranga-national-park" },

    { name: "Kamakhya Temple", description: "Historic Hindu temple on Nilachal Hill dedicated to Goddess Kamakhya",
     image: "https://source.unsplash.com/400x300/?kamakhya-temple" },

    { name: "Majuli Island", 
    description: "World’s largest river island in the Brahmaputra, rich in culture and monasteries",
     image: "https://source.unsplash.com/400x300/?majuli-island" },

    { name: "Manas National Park",
     description: "UNESCO heritage park with rare wildlife and natural beauty", 
     image: "https://source.unsplash.com/400x300/?manas-national-park" },
    { name: "Pobitora Wildlife Sanctuary", 
    description: "Sanctuary with one‑horned rhinos and myriad bird species near Guwahati",
     image: "https://source.unsplash.com/400x300/?pobitora-sanctuary" },

    { name: "Deepor Beel", 
    description: "Large freshwater lake and birdwatching hotspot in southwest Guwahati",
     image: "https://source.unsplash.com/400x300/?deepor-beel" },

    { name: "Hajo Pilgrimage Site",
     description: "Ancient town with Hindu, Muslim & Buddhist sacred sites", 
     image: "https://source.unsplash.com/400x300/?hajo" },

    { name: "Sivasagar", 
    description: "Heritage town showcasing historic Ahom dynasty monuments",
     image: "https://source.unsplash.com/400x300/?sivasagar" }
],




};



/// 🍤 FOOD DATA
/// 🍤 FOOD DATA (STATE-WISE)
const food = {
  goa: [
    {
      name: "Goan Fish Curry",
      image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d"
    },
    {
      name: "Prawn Balchao",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1"
    },
    {
      name: "Chicken Xacuti",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398"
    },
    {
      name: "Bebinca",
      image: "https://images.unsplash.com/photo-1551024506-0bccd828d307"
    },
    {
      name: "Feni",
      image: "https://images.unsplash.com/photo-1510626176961-4b37d2ce2e2b"
    }
  ],

  maharashtra: [
     { name: "Vada Pav", 
    description: "Spicy potato fritter sandwich", 
    image: "https://source.unsplash.com/400x300/?vada-pav" },

  { name: "Pav Bhaji", 
    description: "Mixed vegetable curry with buttered bread", 
    image: "https://source.unsplash.com/400x300/?pav-bhaji" },

  { name: "Misal Pav", 
    description: "Spicy lentil curry with pav", 
    image: "https://source.unsplash.com/400x300/?misal-pav" },

  { name: "Puran Poli", 
    description: "Sweet stuffed flatbread", 
    image: "https://source.unsplash.com/400x300/?puran-poli" },

  { name: "Poha", 
    description: "Flattened rice breakfast dish", 
    image: "https://source.unsplash.com/400x300/?poha" }
  ],

  karnataka: [
     { 
    name: "Bisi Bele Bath", 
    description: "Spicy and flavorful rice dish cooked with lentils, tamarind, and spices", 
    image: "https://source.unsplash.com/400x300/?bisi-bele-bath" 
  },
  { 
    name: "Mysore Pak", 
    description: "Rich, melt-in-mouth sweet made from gram flour, ghee, and sugar, originating from Mysore", 
    image: "https://source.unsplash.com/400x300/?mysore-pak" 
  },
  { 
    name: "Ragi Mudde", 
    description: "Nutritious finger millet balls often eaten with spicy sambar or curries", 
    image: "https://source.unsplash.com/400x300/?ragi-mudde" 
  },
  { 
    name: "Neer Dosa", 
    description: "Thin, soft rice crepes usually served with coconut chutney or fish curry", 
    image: "https://source.unsplash.com/400x300/?neer-dosa" 
  },
  { 
    name: "Mangalore Fish Curry", 
    description: "Tangy and spicy coastal curry made with fresh fish and coconut milk", 
    image: "https://source.unsplash.com/400x300/?mangalore-fish-curry" 
  },
  { 
    name: "Idli", 
    description: "Soft steamed rice cakes, typically served with sambar and chutney", 
    image: "https://source.unsplash.com/400x300/?idli" 
  },
  { 
    name: "Vada", 
    description: "Deep-fried lentil doughnut, crispy outside and soft inside, often paired with sambar", 
    image: "https://source.unsplash.com/400x300/?vada" 
  },
  { 
    name: "Coorgi Pandi Curry", 
    description: "Spicy pork curry from Coorg region, cooked with local spices and vinegar", 
    image: "https://source.unsplash.com/400x300/?coorgi-pandi-curry" 
  },
  ],

  jharkhand: [
      { name: "Dhuska", 
    description: "Deep fried rice-lentil dish", 
    image: "https://source.unsplash.com/400x300/?indian-food" },

  { name: "Litti Chokha", 
    description: "Popular regional dish", 
    image: "https://source.unsplash.com/400x300/?litti-chokha" },

  { name: "Handia", 
    description: "Traditional rice beer", 
    image: "https://source.unsplash.com/400x300/?drink" },

  { name: "Thekua", 
    description: "Sweet snack made during festivals", 
    image: "https://source.unsplash.com/400x300/?dessert" },

  { name: "Rugra", 
    description: "Famous mushroom curry of Jharkhand", 
    image: "https://source.unsplash.com/400x300/?mushroom-curry" }
  ],

  harayana: [
     { name: "Bajra Khichdi", 
    description: "Healthy dish made with millet", 
    image: "https://source.unsplash.com/400x300/?khichdi" },

  { name: "Kadhi Pakora", 
    description: "Famous yogurt-based curry", 
    image: "https://source.unsplash.com/400x300/?kadhi" },

  { name: "Hara Dhania Cholia", 
    description: "Green chickpea curry", 
    image: "https://source.unsplash.com/400x300/?chole" },

  { name: "Mitthi Roti", 
    description: "Sweet roti made with jaggery", 
    image: "https://source.unsplash.com/400x300/?roti" },

  { name: "Lassi", description: "Famous traditional drink", 
    image: "https://source.unsplash.com/400x300/?lassi" }
  ],

  arunachal: [
    {
    name: "Thukpa",
    description: "Hot noodle soup popular in Himalayan regions",
    image: "https://source.unsplash.com/400x300/?thukpa"
  },
  {
    name: "Momos",
    description: "Steamed dumplings filled with meat or vegetables",
    image: "https://source.unsplash.com/400x300/?momos"
  },
  {
    name: "Apong",
    description: "Traditional rice beer of Arunachal",
    image: "https://source.unsplash.com/400x300/?drink"
  },
  {
    name: "Bamboo Shoot Curry",
    description: "Dish made with fermented bamboo shoots",
    image: "https://source.unsplash.com/400x300/?curry"
  },
  {
    name: "Pika Pila",
    description: "Spicy pickle made with bamboo shoot and pork",
    image: "https://source.unsplash.com/400x300/?pickle"
  }
  ],

  andhra: [
     {
    name: "Andhra Biryani",
    description: "Spicy and flavorful rice dish famous across India",
    image: "https://source.unsplash.com/400x300/?biryani"
  },
  {
    name: "Pesarattu",
    description: "Green gram dosa served with chutney",
    image: "https://source.unsplash.com/400x300/?dosa"
  },
  {
    name: "Gongura Pachadi",
    description: "Tangy chutney made from sorrel leaves",
    image: "https://source.unsplash.com/400x300/?chutney"
  },
  {
    name: "Pulihora",
    description: "Tamarind rice served in temples",
    image: "https://source.unsplash.com/400x300/?tamarind-rice"
  },
  {
    name: "Pootharekulu",
    description: "Famous sweet made with rice starch and sugar",
    image: "https://source.unsplash.com/400x300/?sweet"
  }
  ],

  chhattisgarh: [
      {
    name: "Chila",
    description: "Traditional rice flour pancake",
    image: "https://source.unsplash.com/400x300/?pancake"
  },
  {
    name: "Faraa",
    description: "Steamed dumplings made from rice flour",
    image: "https://source.unsplash.com/400x300/?dumplings"
  },
  {
    name: "Aamat",
    description: "Spicy mixed vegetable curry with tribal flavors",
    image: "https://source.unsplash.com/400x300/?curry"
  },
  {
    name: "Bafauri",
    description: "Healthy snack made from chana dal",
    image: "https://source.unsplash.com/400x300/?snack"
  },
  {
    name: "Muthia",
    description: "Steamed snack made with rice and spices",
    image: "https://source.unsplash.com/400x300/?snack"
  }
  ],

  himanchal: [
      { name: "Dham", description: "Traditional festive meal of Himachal", image: "https://source.unsplash.com/400x300/?indian-thali" },
  { name: "Siddu", description: "Steamed bread stuffed with filling", image: "https://source.unsplash.com/400x300/?bread" },
  { name: "Chana Madra", description: "Chickpea curry in yogurt gravy", image: "https://source.unsplash.com/400x300/?chickpea-curry" },
  { name: "Babru", description: "Himachali version of kachori", image: "https://source.unsplash.com/400x300/?kachori" },
  { name: "Tudkiya Bhath", description: "Spicy rice dish", image: "https://source.unsplash.com/400x300/?rice-dish" }
  ],

  

  punjab: [
    {
      name: "Butter Chicken",
      image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2023/04/butter-chicken-recipe-500x500.jpg"
    },
    {
      name: "Sarson Da Saag",
      image: "https://shwetainthekitchen.com/wp-content/uploads/2021/01/Sarson-ka-Saag.jpg"
    },
    {
      name: "Makki di Roti",
      image: "https://static.toiimg.com/thumb/56097918.cms?width=1200&height=900"
    },
    {
      name: "Chole Bhature",
      image: "https://madhurasrecipe.com/wp-content/uploads/2025/09/MR-Chole-Bhature-featured.jpg"
    },
    {
      name: "Paneer Tikka",
      image: "https://www.indianveggiedelight.com/wp-content/uploads/2021/08/air-fryer-paneer-tikka-featured.jpg"
    },
    {
      name: "Amritsari Kulcha",
      image: "https://2blissofbaking.com/wp-content/uploads/2020/01/DSC_2336-1.jpg"
    },
    {
      name: "Lassi",
      image: "https://www.spicypunch.com/wp-content/uploads/2019/06/lassi-recipe.jpg"
    },
    {
      name: "Tandoori Chicken",
      image: "https://www.cubesnjuliennes.com/wp-content/uploads/2022/12/Tandoori-Chicken-Recipe.jpg"
    },
    {
      name: "Pinni",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRBRC5DB51qPfml2_tesNssMrus5kV-KcVTg&s"
    },
    {
      name: "Rajma Chawal",
      image: "https://www.secondrecipe.com/wp-content/uploads/2017/08/rajma-chawal-1.jpg"
    }
  ],
  assam: [
     { name: "Masor Tenga", 
    description: "Tangy fish curry with tomatoes or lemon, quintessential Assamese flavor",
     image: "https://source.unsplash.com/400x300/?assamese-fish-curry" },
    { name: "Khar",
     description: "Assam’s unique alkaline vegetable dish",
      image: "https://source.unsplash.com/400x300/?khar-food" },

    { name: "Pitha", 
    description: "Rice cakes (sweet or savory), often enjoyed during festivals",
     image: "https://source.unsplash.com/400x300/?assamese-pitha" },
    { name: "Duck Curry", 
    description: "Rich and aromatic duck curry with Assamese spices", 
    image: "https://source.unsplash.com/400x300/?duck-curry" },

    { name: "Pitika", 
    description: "Mashed veggies or fish with mustard oil and herbs", 
    image: "https://source.unsplash.com/400x300/?pitika" },
    { name: "Assam Tea",
     description: "World‑famous strong black tea",
      image: "https://source.unsplash.com/400x300/?assam-tea" },

    { name: "Til Pitha",
     description: "Sweet rice flour dessert with sesame and jaggery", 
     image: "https://source.unsplash.com/400x300/?til-pitha" }
  ],
  westbengal: [
    { name: "Rosogolla", 
    description: "Soft spongy sweet made from chhena",
     image: "https://source.unsplash.com/400x300/?rosogolla" },

  { name: "Sandesh", 
    description: "Delicious Bengali dessert made of chhena", 
    image: "https://source.unsplash.com/400x300/?sandesh" },

  { name: "Macher Jhol", 
    description: "Traditional Bengali fish curry",
     image: "https://source.unsplash.com/400x300/?fish-curry" },

  { name: "Puchka", description: "Bengali version of pani puri street food", 
    image: "https://source.unsplash.com/400x300/?puchka" },
   {
    name: "Chingri Malai Curry",
    description: "Prawn curry cooked in coconut milk, traditional Bengali delicacy",
    image: "https://source.unsplash.com/400x300/?chingri-malai-curry"
  },
  {
    name: "Darjeeling Tea",
    description: "World-famous aromatic tea",
    image: "https://source.unsplash.com/400x300/?darjeeling-tea"
  },
  { name: "Mishti Doi", description: "Sweetened yogurt dessert of Bengal", image: "https://source.unsplash.com/400x300/?mishti-doi" }

],

uttarpradesh: [
  { name: "Awadhi Biryani", 
    description: "Royal biryani from Lucknow, rich in flavor",
     image: "https://source.unsplash.com/400x300/?awadhi-biryani" },

  { name: "Tunday Kababi",
     description: "Famous Lucknow kebabs", 
    image: "https://source.unsplash.com/400x300/?kababs" },

  { name: "Bedmi Puri with Aloo Sabzi",
     description: "Popular breakfast in Lucknow", 
    image: "https://source.unsplash.com/400x300/?bedmi-puri" },

  { name: "Malaiyo", 
    description: "Seasonal frothy dessert from Varanasi",
     image: "https://source.unsplash.com/400x300/?malaiyo" },

  { name: "Petha", 
    description: "Famous sweet from Agra made of ash gourd",
     image: "https://source.unsplash.com/400x300/?petha" },

  { name: "Banarasi Chaat", description: "Spicy street food from Varanasi", 
    image: "https://source.unsplash.com/400x300/?chaat" }
],

odisha: [
   { name: "Dalma",
    description: "Traditional lentil and vegetable curry",
    image: "https://source.unsplash.com/400x300/?dalma" },

  { name: "Chhena Poda",
    description: "Baked cheese dessert, famous in Odisha",
    image: "https://source.unsplash.com/400x300/?chhena-poda" },

  { name: "Pakhala Bhata",
    description: "Fermented rice dish, popular during summers",
    image: "https://source.unsplash.com/400x300/?pakhala-bhata" },

  { name: "Rasgulla (Odisha Style)",
    description: "Soft, spongy sweet made of chhena",
    image: "https://source.unsplash.com/400x300/?rasgulla" },

  { name: "Chhena Jhili",
    description: "Sweet fried cottage cheese delicacy from Nimapada",
    image: "https://source.unsplash.com/400x300/?chhena-jhili" },

  { name: "Macha Tarkari", 
   description: "Fish curry prepared with local spices",
  image: "https://source.unsplash.com/400x300/?fish-curry" }


],

kerala: [
   { name: "Kerala Sadya",
     description: "Traditional vegetarian feast served on banana leaf", 
     image: "https://source.unsplash.com/400x300/?kerala-sadya" },
  { name: "Appam with Stew",
     description: "Rice pancakes with coconut milk stew", 
     image: "https://source.unsplash.com/400x300/?appam-stew" },
  { name: "Puttu and Kadala Curry",
     description: "Steamed rice flour with black chickpeas curry",
      image: "https://source.unsplash.com/400x300/?puttu-kadala" },
  { name: "Kerala Fish Curry",
     description: "Spicy and tangy fish curry",
     image: "https://source.unsplash.com/400x300/?kerala-fish-curry" },
  { name: "Beef Fry Kerala Style",
     description: "Kerala style spicy beef fry",
      image: "https://source.unsplash.com/400x300/?kerala-beef-fry" },
  { name: "Parotta with Curry",
     description: "Layered flatbread served with curry", 
     image: "https://source.unsplash.com/400x300/?parotta-curry" },
  { name: "Kerala Banana Chips",
     description: "Crispy snack made from raw banana", 
     image: "https://source.unsplash.com/400x300/?banana-chips" }
],

rajasthan: [
   { name: "Dal Baati Churma",
     description: "Traditional Rajasthani dish with lentils, baked wheat balls and sweet",
      image: "https://source.unsplash.com/400x300/?dal-baati-churma" },
  { name: "Laal Maas",
     description: "Spicy Rajasthani mutton curry", 
     image: "https://source.unsplash.com/400x300/?laal-maas" },

  { name: "Ghewar",
     description: "Sweet disc-shaped dessert from Rajasthan",
      image: "https://source.unsplash.com/400x300/?ghewar" },

  { name: "Ker Sangri", 
    description: "Desert vegetable curry unique to Rajasthan", 
    image: "https://source.unsplash.com/400x300/?ker-sangri" },

  { name: "Rajasthani Thali",
     description: "Combination of popular Rajasthani dishes served together", 
     image: "https://source.unsplash.com/400x300/?rajasthani-thali" }
],

bihar: [
  { name: "Litti Chokha",
  description: "Bihar’s famous stuffed wheat balls with roasted vegetables",
   image: "https://source.unsplash.com/400x300/?litti-chokha" },

  { name: "Sattu Paratha",
     description: "Flatbread stuffed with roasted gram flour", 
     image: "https://source.unsplash.com/400x300/?sattu-paratha" },

  { name: "Thekua", 
    description: "Sweet deep-fried cookies made during festivals",
     image: "https://source.unsplash.com/400x300/?thekua" },

  { name: "Khaja",
     description: "Layered sweet pastry specialty of Bihar",
      image: "https://source.unsplash.com/400x300/?khaja-bihar" },

  { name: "Bihari Fish Curry",
     description: "Traditional fish curry from Bihar", 
    image: "https://source.unsplash.com/400x300/?fish-curry" }
],

//// adddddddddddddd moreeeeeeeeeee
};
const festivals = {
  goa: [
    {
    name: "Goa Carnival",
    description: "Biggest festival with parades, music & dance",
    time: "February",
    image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819"
   },
   {
    name: "Sunburn Festival",
    description: "Asia's biggest electronic music festival",
    time: "December",
    image: "https://images.unsplash.com/photo-1506157786151-b8491531f063"
   },
   {
    name: "Shigmo Festival",
    description: "Spring festival with traditional dance & colors",
    time: "March",
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67dd53"
   },
   {
    name: "Feast of St Francis Xavier",
    description: "Religious festival celebrated in Old Goa",
    time: "December",
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba"
   },
   {
    name: "Goa Food and Cultural Festival",
    description: "Food + music + Goan culture",
    time: "April",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
   }
  ],

  punjab: [
    { name: "Lohri", 
    description: "Harvest festival celebrated with bonfires, folk songs, and dances",
     time: "January", 
     image: "https://thumbs.dreamstime.com/b/large-bonfire-lohri-festival-people-traditional-indian-attire-gathered-around-string-lights-decorations-festive-355378246.jpg" },

  { name: "Baisakhi",
     description: "Celebration of the harvest season and Sikh New Year, marked with fairs and Gidda/Bhangra dance",
      time: "April", 
      image: "https://peachmode.com/cdn/shop/articles/the-baisakhi-sprit-colors-and-traditions-peachmode.jpg?v=1668999029&width=1500" },

  { name: "Teej", 
    description: "Festival celebrating the monsoon and marital bliss, with swings and traditional songs", 
    time: "July/August",
     image: "https://s7ap1.scene7.com/is/image/incredibleindia/teej%20festival-1-regional-fes-hero?qlt=82&ts=1726639479648" },

  { name: "Maghi", 
    description: "Festival marking the Punjabi New Year, observed with fairs, food, and religious gatherings", 
    time: "January", 
    image: "" },

  { name: "Gurpurab",
     description: "Celebration of Sikh Gurus' birthdays with prayers, processions, and langars", 
     time: "Varies", 
     image: "" },

  { name: "Hola Mohalla",
     description: "Sikh festival featuring martial arts displays, mock battles, and cultural performances",
      time: "March", image:"" },

  { name: "Diwali",
     description: "Festival of lights celebrated with fireworks, lamps, sweets, and prayers", 
     time: "October/November",
      image: "" },

  { name: "Karva Chauth", 
    description: "Fasting festival observed by married women for the long life of their husbands",
     time: "October/November", image: "" },

  { name: "Rakhri/Raksha Bandhan",
     description: "Celebration of the bond between brothers and sisters", 
     time: "August", 
     image: "" }
],

assam: [
  { name: "Rongali Bihu", 
    description: "Spring festival celebrating Assamese New Year with dance, music & feasts", 
    time: "April",
     image: "https://source.unsplash.com/400x300/?rongali-bihu" },

    { name: "Bhogali Bihu",
     description: "Harvest festival with community feasts and bonfire ceremonies", 
     time: "January", 
     image: "https://source.unsplash.com/400x300/?magh-bihu" },

    { name: "Kati Bihu",
     description: "Mid‑season festival focused on prayers for crops", 
     time: "October",
      image: "https://source.unsplash.com/400x300/?kati-bihu" },

    { name: "Jonbeel Mela",
     description: "Traditional barter trade fair with tribal culture", 
     time: "January/February",
      image: "https://source.unsplash.com/400x300/?jonbeel-mela" },

    { name: "Ambubachi Mela",
     description: "Annual spiritual festival at Kamakhya Temple", 
     time: "June", 
     image: "https://source.unsplash.com/400x300/?ambubachi-mela" },

    { name: "Ali‑Ai‑Ligang",
     description: "Mising tribal spring festival with dance & rituals", 
     time: "February/March", 
     image: "https://source.unsplash.com/400x300/?ali-ai-ligang" },

    { name: "Baishagu",
     description: "Bodo New Year festival with music & dance",
      time: "April", 
      image: "https://source.unsplash.com/400x300/?baishagu"}
    ],

    westbengal: [
        { name: "Durga Puja", 
    description: "Grand festival celebrating Goddess Durga with pandals & rituals", 
    time: "September/October",
     image: "https://source.unsplash.com/400x300/?durga-puja" },

  { name: "Poila Boishakh", 
    description: "Bengali New Year celebrated with traditional rituals & fairs", 
    time: "April", 
    image: "https://source.unsplash.com/400x300/?poila-boishakh" },

  { name: "Kali Puja",
     description: "Festival of Goddess Kali celebrated with lamps & rituals", 
     time: "October/November", 
     image: "https://source.unsplash.com/400x300/?kali-puja" },

  { name: "Poush Mela",
     description: "Annual fair with crafts, music & culture in Shantiniketan", 
     time: "December",
      image: "https://source.unsplash.com/400x300/?poush-mela" },


  { name: "Saraswati Puja", 
    description: "Worship of Goddess Saraswati in schools and colleges",
     time: "January/February",
      image: "https://source.unsplash.com/400x300/?saraswati-puja" },

{name: "Jagadhatri Puja",
    description: "Major puja celebrated in Chandannagar and Howrah with massive processions",
    time: "October/November",
    image: "https://source.unsplash.com/400x300/?jagadhatri-puja"
  },
   {
    name: "Basanta Utsav",
    description: "Spring festival inspired by Holi, celebrated with colors and cultural programs",
    time: "March/April",
    image: "https://source.unsplash.com/400x300/?basanta-utsav"
  },
  {
    name: "Darjeeling Carnival",
    description: "Music and cultural festival celebrated in summer in Darjeeling",
    time: "May/June",
    image: "https://source.unsplash.com/400x300/?darjeeling-carnival"
  }
],

  uttarpradesh: [
    { name: "Kumbh Mela", 
    description: "Largest religious gathering in the world at Prayagraj", 
    time: "Every 12 years (rotates cities)",
    image: "https://source.unsplash.com/400x300/?kumbh-mela" },

  { name: "Diwali", 
    description: "Festival of Lights celebrated all over UP",
     time: "October/November",
      image: "https://source.unsplash.com/400x300/?diwali" },

  { name: "Holi", 
    description: "Festival of colors celebrated with joy and music", 
    time: "March",
     image: "https://source.unsplash.com/400x300/?holi-festival" },

      {
    name: "Ram Navami",
    description: "Celebration of the birth of Lord Ram, majorly in Ayodhya",
    time: "March/April",
    image: "https://source.unsplash.com/400x300/?ram-navami"
  },
  {
    name: "Janmashtami",
    description: "Birth of Lord Krishna celebrated in Mathura and Vrindavan with temple decorations and devotional songs",
    time: "August/September",
    image: "https://source.unsplash.com/400x300/?janmashtami"
  },

  { name: "Lucknow Mahotsav",
     description: "Cultural festival showcasing music, dance, and cuisine", 
     time: "December", image: "https://source.unsplash.com/400x300/?lucknow-mahotsav" },

  { name: "Chhat Puja (Eastern UP)",
     description: "Sun worship festival along Ganga river", 
     time: "October/November",
      image: "https://source.unsplash.com/400x300/?chhath-puja" }

],

odisha: [
    { name: "Rath Yatra, Puri",
    description: "Grand chariot festival of Lord Jagannath",
    time: "June/July",
    image: "https://source.unsplash.com/400x300/?rath-yatra" },

  { name: "Makar Sankranti",
    description: "Harvest festival celebrated across Odisha",
    time: "January",
    image: "https://source.unsplash.com/400x300/?makar-sankranti" },

  { name: "Durga Puja",
    description: "Famous festival with idol worship and celebrations",
    time: "September/October",
    image: "https://source.unsplash.com/400x300/?durga-puja" },

  { name: "Chandan Yatra",
    description: "Festival marking the start of summer, celebrated at Puri",
    time: "May/June",
    image: "https://source.unsplash.com/400x300/?chandan-yatra" },

{ name: "Konark Dance Festival", 
  description: "Classical dance festival at Sun Temple, Konark", 
  time: "December", 
  image: "https://source.unsplash.com/400x300/?konark-dance" },

  { name: "Boita Bandana",
    description: "Traditional festival celebrating maritime heritage",
    time: "October/November",
    image: "https://source.unsplash.com/400x300/?boita-bandana" }
],

kerala: [
    { name: "Onam",
     description: "Harvest festival with floral decorations, boat races and Sadya",
      time: "August/September",
       image: "https://source.unsplash.com/400x300/?onam-festival" },
  { name: "Vishu", 
    description: "Kerala New Year festival with fireworks and Sadya",
     time: "April",
      image: "https://source.unsplash.com/400x300/?vishu" },
  { name: "Thrissur Pooram",
     description: "Temple festival with elephants and fireworks",
      time: "April/May", 
      image: "https://source.unsplash.com/400x300/?thrissur-pooram" },
  { name: "Neelamperoor Boat Race", 
    description: "Famous boat race in Alappuzha district",
     time: "August",
      image: "https://source.unsplash.com/400x300/?boat-race" },
  { name: "Cochin Carnival", 
    description: "Cultural and music festival in Kochi",
     time: "December/January", 
     image: "https://source.unsplash.com/400x300/?kochi-carnival" }
],
  



};

const cityMap = {
  "punjab": "punjab",
  "west bengal": "westbengal",
  "uttar pradesh": "uttarpradesh"
};

router.get("/festivals/:city", (req, res) => {
router.get("/festivals/:city", (req, res) => {
  let city = req.params.city.toLowerCase().trim();

  city = cityMap[city] || city;

  const result = festivals[city];

  res.json(result || []);
});
  res.json({ success: false, data: [] });
});
/// 🔍 SEARCH HOTELS
router.get("/search/:city", (req, res) => {
  const { city } = req.params;
  const { minPrice, minRating } = req.query;

  let result = hotels.filter(h => h.city === city);

  if (minPrice) result = result.filter(h => h.price >= minPrice);
  if (minRating) result = result.filter(h => h.rating >= minRating);

  result.sort((a, b) => b.rating - a.rating);

  res.json(result);
});


/// 🏨 SINGLE HOTEL
router.get("/hotel/:name", (req, res) => {
  const hotel = hotels.find(h => h.name === req.params.name);
  res.json(hotel || {});
});


router.get("/places/:city", (req, res) => {
  const city = req.params.city.toLowerCase();
  res.json(places[city] || []);
});

router.get("/food/:city", (req, res) => {
  const city = req.params.city.toLowerCase();
  res.json(food[city] || []);
});

module.exports = router;