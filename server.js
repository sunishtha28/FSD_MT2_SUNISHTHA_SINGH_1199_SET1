
const express = require("express");
const mongoose = require("mongoose");

const app = express();


app.use(express.json());


const studentRoutes = require("./routes/studentRoutes");
app.use("/api/students", studentRoutes);


mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB connected");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch((error) => {
    console.log(error);
});
