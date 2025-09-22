import express from 'express'
import dotenv from "dotenv"
dotenv.config()
import { ENV } from './config/env.js';
import { connectDB } from './config/db.js';
import { clerkMiddleware } from "@clerk/express"
import { functions, inngest } from './config/inngest.js';
import { serve } from "inngest/express";



const app = express();

app.use(express.json())
app.use(clerkMiddleware());

app.use("/api/inngest", serve({ client: inngest, functions }));


app.get("/", (req,res)=>{
    res.send("hello world");     
});

console.log("MOngo uri:", ENV.MONGO_URI)



const startServer = async () => {
    try {
        await connectDB();
        if (ENV.NODE_ENV !== "production") {
            app.listen(ENV.PORT, () => {
                console.log("Server is started on port", ENV.PORT);
            });
        }
    } catch (error) {
        // Handle error
        console.error(error);
        process.exit(1)
    }
}


startServer();

export default app;