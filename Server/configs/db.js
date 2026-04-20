import mongoose from 'mongoose'
import 'dotenv/config'
 const connectDB =async()=>{
try{
     mongoose.connection.on('connected',()=>
        console.log('database connected')
    )
    await mongoose.connect(`${process.env.MONGODB_URL}/quickblog`);
}catch(error){
    console.log("this lay",error)
}
 }
 export default connectDB