import React, { useEffect, useState } from "react";
// import { categoryData } from "../../assets/assets";
import DataTable from "../../Components/Admin/DataTable";
import axios from "axios";
import toast from "react-hot-toast";

function ListBlog() {
  const [blogs, setBlog] = useState([]);
  const fetchBlogs = async () => {
    // setBlog(categoryData);
    try {
      const {data}=await axios.get('/api/admin/blogs');
      if(data.success){
        setBlog(data.blog || [])

      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
      
    }
  };
  useEffect(() => {
   const fetchedData=()=>  fetchBlogs();
    fetchedData();
  }, []);
  return (
    <div className="pt-5 sm:pt-12 sm:pl-16 bg-blue-50/50">
      <h1 >All Blogs</h1>
      <div className="relative h-4/5   mt-4 max-w-4xl overflow-x-auto shadow rounded-lg scrollbar-hide bg-white">
        <table className="w-full text-sm text-gray-500">
          <thead className="text-xs text-gray-600 text-left uppercase">
            <tr>
              <th scope="col" className="px-2 py-4 xl:px-6">
                #
              </th>
              <th scope="col" className="px-2 py-4">
                Blog Title
              </th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">
                Date
              </th>
              <th scope="col" className="px-2 py-4 max-sm:hidden">
                Status
              </th>
              <th scope="col" className="px-2 py-4">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {
              //    console.log( dashboardData)
              blogs.map((blog, index) => {
                return (
                  <DataTable
                    key={blog._id}
                    fetchBlogs={fetchBlogs}
                    index={index + 1}
                    blog={blog}
                  />
                );
              })
            }
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ListBlog;
