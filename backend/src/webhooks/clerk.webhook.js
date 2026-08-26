import express from "express";
import User from "../models/user.model.js";
// User = Database collection "users" 
import { verifyWebhook } from "@clerk/backend/webhooks"

const router = express.Router();

router.post('/', async (req, res) => {
    console.log("clerk webhook received");
    try {
        const signingSecret = process.env.CLERK_WEBHOOK_SIGNING_SECRET;

        if (!signingSecret) {
            return res.status(503).json({
                msg: "server error : signing key not provided"
            })
        }

        //
        const payload = Buffer.isBuffer(req.body) ? req.body.toString("utf8") : String(req.body);
        const request = new Request("http://internal/webhooks/clerk", {
            method: "POST",
            headers: new Headers(req.headers),
            body: payload,

        });

        const evt = await verifyWebhook(request, { signingSecret });
        console.log("🔥 Clerk event:", evt.type);
        console.log("🔥 Clerk user ID:", evt.data?.id);

        if (evt.type === "user.created" || evt.type === "user.updated") {
            const u = evt.data;

            const email =
                u.email_addresses
                    ?.find((e) => e.id === u.primary_email_address_id)
                    ?.email_address ??
                u.email_addresses?.[0]?.email_address;

            const fullName =
                [u.first_name, u.last_name].filter(Boolean).join(" ") ||
                u.username ||
                email.split("@")[0];

            await User.findOneAndUpdate(
                { clerkId: u.id },
                {
                    clerkId: u.id,
                    email,
                    fullName,
                    profilePic: u.image_url,
                },
                {
                    new: true,
                    upsert: true,
                    setDefaultsOnInsert: true,
                }
            );
        }

        if (evt.type === "user.deleted") {
            await User.findOneAndDelete({
                clerkId: evt.data.id,
            });
        }
        res.status(200).json({message:"clerk webhook ok"});

    } catch (err) {
        console.log("error from clerk webhook", err.message);
        return res.status(400).json({
            status: "clerk webhook failed",
        })
    }


});

export default router;