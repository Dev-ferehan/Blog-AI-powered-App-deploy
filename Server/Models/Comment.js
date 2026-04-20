import mongoose from "mongoose";
const CommentSchema=new mongoose.Schema({
 blog:{type:mongoose.Schema.Types.ObjectId, ref:'blog', require:true},
 name:{type:String, require:true},
 content:{type:String, require:true},
 isApproved:{type:Boolean, default:false, require:true}
},{timestamps:true})
const Comments=mongoose.model('comment',CommentSchema)
export default Comments