require("dotenv").config();
const express =require("express");
const doctorRoute=require("./routes/doctor");
const {connectMongoDB}=require("./connection");
const userRoute = require("./routes/users");
const appointmentRoute=require("./routes/appointment");
const adminRoute = require("./routes/admin");
const cors = require("cors");
const notificationRoute = require("./routes/notification");
const cookieParser = require("cookie-parser");



const app=express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true
}));

app.use(cookieParser());
//routes
app.use("/doctor",doctorRoute);
app.use("/user",userRoute);
app.use("/appointment",appointmentRoute);
app.use("/notification",notificationRoute);
app.use("/admin",adminRoute);
app.use("/uploads", express.static("uploads"));


connectMongoDB(process.env.MONGO_URI || "mongodb://localhost:27017/helloDoctor").then(() => {
    console.log("connected");
}).catch((err) => {
    console.log("error to connect");
});

const port = process.env.PORT || 8000;
app.listen(port,()=>
{
    console.log(`server is running on the ${port}`);
})