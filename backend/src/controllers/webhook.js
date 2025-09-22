import { User } from "../models/user.model.js";
import { Webhook } from "svix";

const clerkWebhooks = async (req, res) => {
  try {
    const wh = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // ✅ Verify the webhook signature
    await wh.verify(JSON.stringify(req.body), headers);

    const { data, type } = req.body;

    switch (type) {
      case "user.created": {
        const userData = {
          _id: data.id, // Clerk userId
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email: data.email_addresses[0]?.email_address,
          mobileNo: data.phone_numbers?.[0]?.phone_number || null,
          imageUrl: data.image_url,
          role: "student", // default role
        };

        await User.findOneAndUpdate(
          { _id: data.id },
          userData,
          { upsert: true, new: true }
        );

        console.log("✅ User created:", data.id);
        break;
      }

      case "user.updated": {
        const userData = {
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          email: data.email_addresses[0]?.email_address,
          mobileNo: data.phone_numbers?.[0]?.phone_number || null,
          imageUrl: data.image_url,
        };

        await User.findOneAndUpdate(
          { _id: data.id },
          userData,
          { new: true, upsert: true }
        );

        console.log("🔄 User updated:", data.id);
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        console.log("🗑️ User deleted:", data.id);
        break;
      }

      default:
        console.log("⚠️ Unhandled Clerk event:", type);
    }

    return res.status(200).json({
      success: true,
      message: "Webhook processed successfully",
    });
  } catch (error) {
    console.error("❌ Webhook Error:", error.message);
    return res.status(400).json({
      success: false,
      message: "Webhook verification failed",
      error: error.message,
    });
  }
};

export default clerkWebhooks;
