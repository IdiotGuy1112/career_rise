import mongoose from "mongoose";

const connectDB = async () => {
    const uri = process.env.MONGO_URI?.trim();
    if (!uri) {
        console.error(
            "MONGO_URI is missing. Add it to BackEnd/.env (not the project root)."
        );
        process.exit(1);
    }

    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 15_000,
        });
        console.log("Database connected successfully");
    } catch (error) {
        const msg = error.message || String(error);
        console.error("Error connecting to database:", msg);
        if (error.reason?.message) {
            console.error("Reason:", error.reason.message);
        }
        if (msg.includes("bad auth") || msg.includes("Authentication failed")) {
            console.error(
                "Atlas rejected the DB user/password. In Atlas: Database Access → reset the user's password, then use Connect → Drivers → copy the full connection string (it encodes special characters)."
            );
        }
        if (msg.includes("ENOTFOUND") || msg.includes("querySrv")) {
            console.error(
                "DNS/hostname issue: check the cluster host in your URI matches Atlas → Connect."
            );
        }
        process.exit(1);
    }
};

export default connectDB;