import express from 'express'
import {adminLogin, approveCommentById, deleteCommentById, getAllBlogAdmin, getAllComments, getDashboard} from '../Controller/adminController.js';
import auth from '../Middleware/auth.js'
export const adminRoute=express.Router();
adminRoute.post('/login',adminLogin);

adminRoute.get('/comments',auth,getAllComments)
adminRoute.get('/blogs',auth,getAllBlogAdmin)
adminRoute.post('/delete-comment',auth,deleteCommentById)
adminRoute.post('/approve-comment',auth,approveCommentById)
adminRoute.get('/dashboard',auth,getDashboard)






