//app.js
const mongoose = require("mongoose");
const initdata = require("./data.js");
const listing = require("../models/listing.js");


const Durl = "mongodb://127.0.0.1:27017/airbnb";


async function main() {
    await mongoose.connect(Durl);
}

const initdb = async  () => {
    await listing.deleteMany({});
    initdata.data = initdata.data.map((obj) => ({...obj, owner: "6a74d7c024c76d28582a3036"}));
    await listing.insertMany(initdata.data);
    console.log("data was initialized");
};

main()  
 .then(async() => {
    
    await initdb();  
    console.log("successful");
 })
 .catch((err) => {
    console.log(err);
 })


