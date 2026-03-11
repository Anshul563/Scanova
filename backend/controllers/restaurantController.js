import { db } from "../db/index.js";
import { restaurants } from "../db/schema.js";
import { eq } from "drizzle-orm";

// Create Restaurant
export const createRestaurant = async (req, res) => {
  try {
    const { name, logo, address, phone } = req.body;
    const slug = name.toLowerCase().replace(/\s+/g, "-");

    const newRestaurant = await db
      .insert(restaurants)
      .values({
        userId: req.user.userId,
        name,
        slug,
        logo,
        address,
        phone,
      })
      .returning();

    res.status(201).json({
      message: "Restaurant created successfully",
      restaurant: newRestaurant[0],
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get restaurants of logged-in user
export const getMyRestaurants = async (req, res) => {
  try {
    const data = await db
      .select()
      .from(restaurants)
      .where(eq(restaurants.userId, req.user.userId));
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get restaurant by slug (public menu)
export const getRestaurantBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const restaurant = await db
      .select()
      .from(restaurants)
      .where(eq(restaurants.slug, slug));

    if (restaurant.length === 0) {
      return res.status(404).json({ message: "Restaurant not found" });
    }

    res.json(restaurant[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


