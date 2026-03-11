import express from "express";
import {
  createRestaurant,
  getMyRestaurants,
  getRestaurantBySlug,
} from "../controllers/restaurantController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createRestaurant);
router.get("/my", verifyToken, getMyRestaurants);
router.get("/:slug", getRestaurantBySlug);

export default router;
