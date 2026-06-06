import React,{useState , useEffect} from 'react'
import axios from "axios"
const Feed = () => {
  const [posts, setPosts] = useState([
    {
      _id : "1" ,
      image :"https://plus.unsplash.com/premium_photo-1780500270657-d4fa79d19b39?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" ,
      caption :"beautiful girl"
    }
  ])
  useEffect(() =>{
    axios.get("https://first-step-full-stack-1.onrender.com/posts")
    .then((res) => {
      setPosts(res.data.posts);
    })
  },[])

  return (
    <>
      <section className='feed-section'>
        {posts.length > 0 ? (
          posts.map((post) => (
            <div key={post._id} className='feed-card'>
              <img src={post.image} alt={post.caption} />
              <p className='feed-caption'>{post.caption}</p>
            </div>
          ))
        ) : (
          <p className='feed-empty'>No posts available.</p>
        )}
      </section>
    </>
  )
}

export default Feed