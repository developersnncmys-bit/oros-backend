import {
    createReviewService,
    getReviewsByProductService,
    getAllReviewsAdminService,
    replyToReviewAdminService,
    deleteReviewAdminService,
} from "../services/review.service.js";

export const createReview = async (req, res) => {
    const { message, data } = await createReviewService(req.user._id, req.body);
    res.status(201).json({ success: true, message, data });
};

export const getReviewsByProduct = async (req, res) => {
    const { message, data } = await getReviewsByProductService(req.params.productId);
    res.status(200).json({ success: true, message, data });
};

export const getAllReviewsAdmin = async (req, res) => {
    const { message, data } = await getAllReviewsAdminService(req.query);
    res.status(200).json({ success: true, message, data });
};

export const replyToReviewAdmin = async (req, res) => {
    const { message, data } = await replyToReviewAdminService(req.params.id, req.body.text);
    res.status(200).json({ success: true, message, data });
};

export const deleteReviewAdmin = async (req, res) => {
    const { message, data } = await deleteReviewAdminService(req.params.id);
    res.status(200).json({ success: true, message, data });
};
