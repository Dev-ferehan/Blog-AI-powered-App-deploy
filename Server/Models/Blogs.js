import mongoose from "mongoose";
const BlogSchema=new mongoose.Schema({
    title:{type:String, require:true},
    subTitle:{type:String},
    description:{type:String,require:true},
    category:{type:String, require:true},
    image:{type:String,require:true },
    isPublished:{type:Boolean,require:true}
},{timestamps:true})
const Blog=mongoose.model('blog',BlogSchema)
export default Blog