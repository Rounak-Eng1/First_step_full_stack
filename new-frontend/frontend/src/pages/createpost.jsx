import React from 'react'
import axios from 'axios'
import {useNavigate} from "react-router-dom"
const CreatePost = () => {
  const navigate = useNavigate();
  const handleSubmit = async function(e){
    e.preventDefault();

  const formData = new FormData(e.target);
  axios.post("https://first-step-full-stack-1.onrender.com/create-post", formData)
  .then((res) => {
    navigate("/feed");

  })
  .catch((err) => {
    console.error("Error creating post:", err);
    alert("Failed to create post.");
  })
}

  return (
<>
    <section className ='create-post-section'>
<h1>Create Post</h1>

<form onSubmit={handleSubmit} >
    <input type ="file" name ="image" accept ="image/*"/>
    <input type="text" name="caption" placeholder="Enter caption..." required />
    <button type ="submit">Create Post</button>
    </form>

    </section>
    

    </>
  )
}

export default CreatePost