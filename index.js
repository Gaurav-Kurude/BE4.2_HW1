const express = require('express');
const { initializeDatabase } = require('./db/db.connect');
const Restaurant = require('./models/restaurant.models');
const app = express();
app.use(express.json());
initializeDatabase();

// const newRestaurant = {
//   name: "Yo China",
//   cuisine: ["Chinese", "Italian"],
//   location: "MG Road, Bangalore",
//   rating: 3.9,
//   reviews: [],
//   website: "https://yo-example.com",
//   phoneNumber: "+1288997392",
//   openHours: "Tue-Sun: 10:00 AM - 11:00 PM",
//   priceRange: "$$$ (31-60)",
//   reservationsNeeded: true,
//   isDeliveryAvailable: false,
//   menuUrl: "https://yo-example.com/menu",
//   photos: ["https://example.com/yo-photo1.jpg", "https://example.com/yo-photo2.jpg", "https://example.com/yo-photo3.jpg"]
// };

async function createRestaurant(restaurantData) {
    try{
        const restaurant = new Restaurant(restaurantData);
        const saveRestaurant = await restaurant.save();
        return saveRestaurant;
    } catch (error) {
        console.error('Error creating restaurant', error);
    }
}

app.post("/restaurants", async (req, res) =>{
    try{
        const savedRestaurant = await createRestaurant(req.body);
        res.status(201).json({message: "restaurant added successfully", restaurant: savedRestaurant});

    } catch(error){
        res.status(500).json({error: "Failed to add restaurant"});
    }
})

// get all the Restaurants in database
async function readAllRestaurant(){
    try{
      const allRestaurant = await Restaurant.find();
      return allRestaurant;
    } catch (error){
        throw error
    }
}

app.get("/restaurants", async (req, res) => {
    try {
        const restaurant = await readAllRestaurant();
        if(restaurant.length > 0){
            res.json(restaurant);
        } else {
            res.status(404).json({error: "No restaurants found"});
        }
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch restaurants"});
    }     
});

// get Restaurant by it name
async function readRestaurantByName(restaurantName){
    try{
      const restaurantByName = await Restaurant.findOne({name: restaurantName});
      return restaurantByName;
    } catch (error){
        throw error
    }
} 

app.get("/restaurants/:name", async (req,res) => {
    try {
      const restaurant = await readRestaurantByName(req.params.name);
      if(restaurant){
        res.json(restaurant);
      } else {
        res.status(404).json({error: "Restaurant not found"});
      }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch restaurant"});
    }
})

//  read all restaurants which offers reservations
// async function readRestaurantByReservation(){
//     try{
//       const isReservation = await Restaurant.find({reservationsNeeded: true});
//       console.log(isReservation);
//     } catch (error){
//         throw error
//     }
// }
// readRestaurantByReservation();


// read all restaurants which offers delivery
// async function readRestaurantByDelivery(){
//     try{
//       const isDeliveryAvailable = await Restaurant.find({isDeliveryAvailable: true});
//       console.log(isDeliveryAvailable);
//     } catch (error){
//         throw error
//     }
// }
// readRestaurantByDelivery();


// read a restaurant by phone number
async function readRestaurantByPhoneNumber(restaurantPhoneNumber){
    try{
      const restaurantByPhoneNumber = await Restaurant.findOne({phoneNumber: restaurantPhoneNumber});
      return restaurantByPhoneNumber;
    } catch (error){
        throw error
    }
}

app.get("/restaurants/directory/:phoneNumber", async (req, res) => {
    try {
        const restaurant = await readRestaurantByPhoneNumber(req.params.phoneNumber);
        if(restaurant){
            res.json(restaurant);
        } else {
            res.status(404).json({error: "Restaurant not found"});
        }
    } catch (error) {
        res.status(500).json({error: "Failed to fetch restaurant"});
    }
});


//  read all restaurants by cuisine ("Italian")
async function restaurantByCuisine(restaurantCuisine){
    try{
      const restaurantByCuisine = await Restaurant.find({cuisine: restaurantCuisine});
      return restaurantByCuisine;
    } catch (error){
        throw error
    }
}

app.get("/restaurants/cuisine/:cuisineName", async (req, res) => {
    try {
        const restaurant = await restaurantByCuisine(req.params.cuisineName);
        if(restaurant.length > 0) {
            res.json(restaurant);
        } else{
            res.json({error: "Restaurant not found"});
        }

    } catch (error) {
        res.status(500).json({error: "failed to fetch restaurant"});
    }
}) ;

// read all restaurants by it's Location
async function readRestaurantByLocation(restaurantLocation){
    try{
      const restaurantByLocation = await Restaurant.find({location: restaurantLocation});
      return restaurantByLocation;
    } catch (error){
        throw error
    }
}

app.get("/restaurants/location/:Location", async (req, res) => {
    try{
      const restaurant = await readRestaurantByLocation(req.params.Location);
      if(restaurant.length > 0) {
          res.json(restaurant);
      } else{
          res.json({error: "Restaurant not found"});
      } 
    } catch (error){
        res.status(500).json({error: "failed to fetch restaurant"});
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server is running on port" + PORT);
});