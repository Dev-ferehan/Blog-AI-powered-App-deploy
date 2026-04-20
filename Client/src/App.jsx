import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import Layout from "./Pages/admin/Layout";
import Dashboard from "./Pages/admin/Dashboard";
import AddBlog from "./Pages/admin/AddBlog";
import ListBlog from "./Pages/admin/ListBlog";

import Comment from "./Pages/admin/Comment";
import Login from "./Components/Admin/Login";
import 'quill/dist/quill.snow.css'
import  {Toaster} from 'react-hot-toast';
import { useAppContext } from "./context/AppContext";
function App() {
  const {token}=useAppContext()
  return (
    <>
    <Toaster/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/admin" element={ token ? <Layout /> : <Login/>}>
          <Route index element={<Dashboard />} />
          <Route path="addblog" element={<AddBlog />} />
          <Route path="listblog" element={<ListBlog />} />
          <Route path="comment" element={<Comment />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
