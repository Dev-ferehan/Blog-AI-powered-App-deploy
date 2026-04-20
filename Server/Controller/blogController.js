import fs from "fs";
import ImageKit from "../configs/imageKit.js";
import Blog from "../Models/Blogs.js";
import Comments from "../Models/Comment.js";
import main from '../configs/gemini.js'
export const addBlog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(
      req.body.blog,
    );
    const imageFile = req.file;
    if (!title || !description || !category || !isPublished || !imageFile) {
      res.json({ success: false, message: "Missing required field" });
    }

    const fileBuffer = fs.readFileSync(imageFile.path);

    //  upload image in to imagekit
    const response = await ImageKit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: "/blogs",
    });

    // optimized image
    const optimizedImageURL = ImageKit.url({
      path: response.filePath,
      transformation: [
        { quality: "auto" },
        { format: "webp" },
        { width: "1280" },
      ],
    });

    const image = optimizedImageURL;

    await Blog.create({
      title,
      subTitle,
      description,
      category,
      isPublished,
      image,
    });
    res.json({ success: true, message: "Blog added sucessfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getAllBlogs = async (req, res) => {
  console.log("get all")

  try {
    const Blogs = await Blog.find({ isPublished: true });
    res.json({ success: true, Blogs });
    console.log(Blogs);
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const getBlogByID = async (req, res) => {
  try {
    const { blogId } = req.params;
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, blog });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const deleteBlogById = async (req, res) => {
  try {
    const { id } = req.body;
    await Blog.findByIdAndDelete(id);
    await Comments.deleteMany({blog:id})
    res.json({ success: true, message: "Blog deleted Successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export const togglePublish = async (req, res) => {
  try {
    const { id } = req.body;
    const blog = await Blog.findById(id);
    blog.isPublished = !blog.isPublished;
    await blog.save();
    res.json({ success: true, message: "Blog status updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const addComment = async (req, res) => {
  try {
    const { blog, name, content } = req.body;
    await Comments.create({ blog, name, content });
    res.json({ success: true, message: "Comment added for review" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export const getBlogComments = async (req, res) => {
  try {
    const blogId = req.body;
    const comments = await Comments.find({
      blog: blogId,
      isApproved: true,
    }).sort({ createdAt: -1 });
    res.json({ success: true, comments: comments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


export const generateContent= async(req,res)=>{
  try {
    const {prompt}=req.body;
    const content=await main(prompt+"generate a blog content for this topic in simple text format");
    res.json({success:true,content})
    
  } catch (error) {
    res.json({success:false,message:error.message})
    
  }
}