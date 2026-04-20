import jwt from 'jsonwebtoken'
import Blog from '../Models/Blogs.js';
import comment from '../Models/Comment.js'
export const adminLogin = async(req,res)=>{
    try{
const {email,password}=req.body;
if(email !== process.env.ADMIN_EMAIL  || password !== process.env.ADMIN_PASSWORD){
   return  res.json({success: false, message:'Invalid Credential'})
}
const token=jwt.sign({email},process.env.JWT_SECRETE);
 return res.json({success: true, token})

    }catch(error){
           return   res.json({success:false, message:error.message})
    }
 }
 
 export const getAllBlogAdmin = async (req, res) => {
   try {
     const blogs=await Blog.find({}).sort({createdAt:-1})
     res.json({ success: true, blog: blogs });

   } catch (error) {
     res.json({ success: false, message: error.message });
   }
 };
 
 
 export const getAllComments = async (req, res) => {
     try {
     const comments=await comment.find({}).populate("blog").sort({createdAt:-1})
     res.json({success:true, comments:comments})
     } catch (error) {
       res.json({ success: false, message: error.message });
     }
   };
 
   export const getDashboard = async (req, res) => {
     try {
       const recentBlog=await Blog.find({}).sort({createdAt:-1}).limit(5)
       const blogs=await Blog.countDocuments();
       const comments=await comment.countDocuments();

       const draft=await Blog.countDocuments({isPublished:false})
const dashboardData={recentBlog,comments,blogs,draft}
       res.json({success:true, dashboardData:dashboardData})
     } catch (error) {
       res.json({ success: false, message: error.message });
     }
   };

   export const deleteCommentById=async(req,res)=>{
try{
const {id}=req.body;
await comment.findByIdAndDelete(id)
res.json({ success: true, message: "comment deleted successfully "});

}catch(error){
  res.json({ success: false, message: error.message });
}
   }

   export const approveCommentById = async(req,res)=>{
    try{
      const {id}=req.body
 await comment.findByIdAndUpdate(id,{isApproved:true})
res.json({ success: true, message: "comment approved successfully "});
    }catch(error){
      res.json({ success: false, message: error.message });

    }
   }


 