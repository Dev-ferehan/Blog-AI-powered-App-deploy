import express from 'express'
import {addBlog, getBlogByID, deleteBlogById, getAllBlogs, togglePublish, addComment, getBlogComments, generateContent} from '../Controller/blogController.js'
import upload from '../Middleware/multer.js'
import auth from '../Middleware/auth.js'
export  const blogRouter=express.Router()
blogRouter.post('/add',upload.single('image'),auth,addBlog)
blogRouter.get('/all',getAllBlogs)
blogRouter.get('/:blogId',getBlogByID)
blogRouter.post('/delete',auth,deleteBlogById)
blogRouter.post('/toggle-publish',auth,togglePublish)
blogRouter.post('/add-comment',addComment)
blogRouter.post('/comments',getBlogComments)

blogRouter.post('/generate',auth,generateContent)
