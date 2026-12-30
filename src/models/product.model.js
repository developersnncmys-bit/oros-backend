import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
        sku: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true
        },

        subcategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubCategory",
            required: true
        },


        longDescription: {
            type: String,
            trim: true,
            default: ""
        },

        descriptionHeading: {
            type: String,
            trim: true,
            default: "",
            maxlength: 80
        },

        descriptionHeadingColor: {
            type: String,
            trim: true,
            default: ""
        },

        descriptionColor: {
            type: String,
            trim: true,
            default: ""
        },

        descriptionPoints: {
            type: [
                {
                    _id: false,
                    text: {
                        type: String,
                        trim: true,
                        required: true,
                        maxlength: 500
                    },
                    color: {
                        type: String,
                        trim: true,
                        default: ""
                    }
                }
            ],
            default: []
        },

        basePrice: {
            type: Number,
            required: true,
            min: 0
        },

        taxRate: {
            type: Number,
            default: 0,
            min: 0
        },

        leadTimeDays: {
            type: Number,
            default: null,
            min: 0
        },

        // Optional override for the lead-time text shown on the storefront.
        // When set, the website uses this verbatim; when blank, the frontend
        // falls back to its default ("Ships in 48h" for 0 days,
        // "Made in N days" otherwise).
        leadTimeLabel: {
            type: String,
            default: "",
            trim: true,
            maxlength: 60
        },

        isCustomisable: {
            type: Boolean,
            default: false
        },

        allowDualColor: {
            type: Boolean,
            default: false
        },

        dualColorSurcharge: {
            type: Number,
            default: 0,
            min: 0
        },

        // When true, the storefront disables the "Single colour" tab once the
        // customer switches to "Two colours", preventing them from going back.
        lockDualColor: {
            type: Boolean,
            default: false
        },

        // Colour surcharge rank for products that have no Size option (e.g. swords,
        // vases, chess sets). 1 = Small equivalent, 2 = Medium, 3 = Large.
        // When null the storefront defaults to 1 (no scaling).
        defaultColorSurchargeRank: {
            type: Number,
            default: null,
            min: 1
        },

        // Admin-defined whitelist of {primary, secondary} FilamentColor pairs
        // for this product. When empty and allowDualColor is true, every
        // combination is allowed (back-compat). When non-empty, the Primary
        // picker on the PDP only shows colours that appear in some pair, and
        // the Secondary picker only shows colours paired with the selected
        // Primary. Pairs are treated as unordered: {A,B} === {B,A}.
    
allowedColorCombos: {
    type: [
        {
            _id: false,

            primaryPartName: {
                type: String,
                trim: true,
                required: true
            },

            primary: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "FilamentColor",
                default: null
            },

            secondaryPartName: {
                type: String,
                trim: true,
                required: true
            },

            secondary: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "FilamentColor",
                default: null
            }
        }
    ],
    default: []
},


        minQty: {
            type: Number,
            default: 1,
            min: 1
        },

        status: {
            type: String,
            enum: ["DRAFT", "PUBLISHED", "ARCHIVED"],
            default: "DRAFT"
        },

        sortOrder: {
            type: Number,
            default: 1,
            min: 1
        },

        seoTitle: {
            type: String,
            trim: true,
            default: ""
        },

        seoDescription: {
            type: String,
            trim: true,
            default: ""
        },

        // Which filaments this product can be made in. Empty = not a
        // filament-selectable product (storefront skips the picker).
        filaments: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Filament"
            }
        ]
    },
    {
        timestamps: true
    }
);

export default mongoose.models.Product ||
    mongoose.model("Product", productSchema);