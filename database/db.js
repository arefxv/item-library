const mongoose = require('mongoose');

const connectToDB = async()=>{
    try{
        console.log(`Connecting to Database...`);
        await mongoose.connect(process.env.MONGO_URI);
        console.log(`Database Connected Successfully!`)
    }catch(e){
        console.log(`Database connection failed: `, e);
        process.exit(1);
    }
}

module.exports = connectToDB;