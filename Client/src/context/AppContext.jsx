import axios from 'axios'
import { createContext, useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom'

const AppContext=createContext()
axios.defaults.baseURL=import.meta.env.VITE_BASE_URL;
export const AppProvider=({children})=>{
   const navigate=useNavigate();
   const [token,setToken]=useState(null)
   const [blogs,setBlogs]=useState([])
   const [input,setInput]=useState("")
   const fetchBlogs=async()=>{
   try{
const {data}=await axios.get('/api/blog/all');
data.success ? setBlogs(data) : toast.error(data.message)

   }catch(error){
    toast.error(error.message)
   }
   }

   useEffect(()=>{
   const fetchedBlog=async()=>  fetchBlogs();
   fetchedBlog()
   const token=  localStorage.getItem('token')
   if(token){
     const settedToken=async() => setToken(token);
     settedToken()
   axios.defaults.headers.common['Authorization']=`${token}`;
   }

   },[])
    const value={navigate,axios,token,setToken,blogs,setBlogs,input,setInput}
return (
    <AppContext.Provider value={value}>
        {children}
    </AppContext.Provider>
)
}


export const useAppContext=()=>{
    return useContext(AppContext);
}
