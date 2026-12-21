import mongoose from "mongoose";
import Review from "../models/review.model.js";
import Notification from "../models/notification.model.js";
import User from "../models/user.model.js";
import { io } from "../config/socket.js";

export const createReviewService = async (userId, { productId, rating, comment }) => {
    if (!mongoose.Types.ObjectId.isValid(productId)) {
        throw Object.assign(new Error("Invalid product id"), { status: 400 });
    }

    const user = await User.findById(userId).select("name");
    if (!user) {
        throw Object.assign(new Error("User not found"), { status: 404 });
    }

    const existing = await Review.findOne({ productId, userId });
    if (existing) {
        throw Object.assign(new Error("You have already reviewed this product"), { status: 409 });
    }

    const review = await Review.create({
        productId,
        userId,
        userName: user.name || "Anonymous",
        rating: Number(rating),
        comment: comment?.trim() || "",
    });

    // notify admin
    const admin = await User.findOne({ role: "admin" }).select("_id").lean();
    if (admin) {
        const notification = await Notification.create({
            recipient: admin._id,
            type: "REVIEW_SUBMITTED",
            message: `${user.name || "A customer"} left a ${rating}-star review on a product.`,
            referenceId: review._id,
        });
        io.to("admin").emit("new_notification", notification);
    }

    return { message: "Review submitted successfully", data: review };
};

export const getReviewsByProductService = async (productId) => {
    if (!mongoose.Types.ObjectId.isValid(productId)) {
        throw Object.assign(new Error("Invalid product id"), { status: 400 });
    }

    const reviews = await Review.find({ productId }).sort({ createdAt: -1 }).lean();
    return { message: "Reviews fetched", data: reviews };
};

export const getAllReviewsAdminService = async ({ page = 1, limit = 20, productId } = {}) => {
    page = Number(page);
    limit = Number(limit);
    const skip = (page - 1) * limit;

    const filter = {};
    if (productId && mongoose.Types.ObjectId.isValid(productId)) {
        filter.productId = productId;
    }

    const [reviews, total] = await Promise.all([
        Review.find(filter)
            .populate("productId", "name slug")
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit)
            .lean(),
        Review.countDocuments(filter),
    ]);

    return { message: "Reviews fetched", data: { reviews, total, page, limit } };
};

export const replyToReviewAdminService = async (reviewId, text) => {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
        throw Object.assign(new Error("Invalid review id"), { status: 400 });
    }

    const trimmed = text?.trim() || "";

    const review = await Review.findByIdAndUpdate(
        reviewId,
        { "adminReply.text": trimmed, "adminReply.repliedAt": trimmed ? new Date() : null },
        { new: true, runValidators: true }
    );

    if (!review) {
        throw Object.assign(new Error("Review not found"), { status: 404 });
    }

    return { message: "Reply saved", data: review };
};

export const deleteReviewAdminService = async (reviewId) => {
    if (!mongoose.Types.ObjectId.isValid(reviewId)) {
        throw Object.assign(new Error("Invalid review id"), { status: 400 });
    }

    const review = await Review.findByIdAndDelete(reviewId);
    if (!review) {
        throw Object.assign(new Error("Review not found"), { status: 404 });
    }

    return { message: "Review deleted", data: review };
};
