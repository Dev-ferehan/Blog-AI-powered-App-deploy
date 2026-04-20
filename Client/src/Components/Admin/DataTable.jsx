import React from "react";
import { RxCross2 } from "react-icons/rx";
import { useAppContext } from "../../context/AppContext";
import toast from "react-hot-toast";
function DataTable({ blog, fetchBlogs, index }) {
  const { title, createdAt } = blog;
  const BlogData = new Date(createdAt);

  const { axios } = useAppContext();
  const deleteBlog = async () => {
    try {
      const confirm = window.confirm(
        "are you sure you want to delete this blog"
      );
      if (!confirm) return;
      const { data } = await axios.post("/api/blog/delete", { id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();

      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const togglePublish=async()=>{
    try {
      const {data}=await axios.post('/api/blog/toggle-publish',{id:blog._id});
     if(data.success ){
      await fetchBlogs()
      toast.success(data.message) 
     } else{ toast.error(data.message);}
      
    } catch (error) {
      toast.error(error.message);
    }
    
    }

  return (
    <tr className="border-y border-gray-300">
      <th className="px-2 py-4">{index}</th>
      <td className="px-2 py-4">{title}</td>
      <td className="px-2 py-4 max-sm:hidden">{BlogData.toDateString()}</td>
      <td className="px-2 py-4 max-sm:hidden">
        <p
          className={`${blog.isPublished ? "text-green-600 " : "text-orange-700"}`}
        >
          {blog.isPublished ? "Published" : "unPublished"}
        </p>
      </td>
      <td className="px-2 py-4 flex text-sm justify-between">
        <button onClick={togglePublish}  className="border text-sm px-2 py-0.5 mt-1 rounded cursor-pointer">
          {blog.isPublished ? "unPublish" : "Publish"}
        </button>
        <RxCross2 onClick={deleteBlog} className="w-8 hover:scale-110 transition-all cursor-pointer " />
      </td>
    </tr>
  );
}

export default DataTable;
