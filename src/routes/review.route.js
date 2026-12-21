import express from "express";
import { protect, authorize } from "../middlewares/auth.middleware.js";
import {
    createReview,
    getReviewsByProduct,
    getAllReviewsAdmin,
    replyToReviewAdmin,
    deleteReviewAdmin,
} from "../controllers/review.controller.js";

const router = express.Router();

// Public: get all reviews for a product
router.get("/product/:productId", getReviewsByProduct);

// Customer: submit a review (one per product)
router.post("/", protect, authorize("user"), createReview);

// Admin: list all reviews
router.get("/", protect, authorize("admin"), getAllReviewsAdmin);

// Admin: reply to a review (or update existing reply)
router.patch("/:id/reply", protect, authorize("admin"), replyToReviewAdmin);

// Admin: delete a review
router.delete("/:id", protect, authorize("admin"), deleteReviewAdmin);

export default router;
