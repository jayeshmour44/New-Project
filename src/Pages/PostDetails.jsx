import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"

const PostDetails = () =>{
    const {id} = useParams()

    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const fetchPost = async ()=>{
        try{
            const response = await fetch(
                `https://jsonplaceholder.typicode.com/posts/${id}`
            )
            if(!response.ok){
                throw new Error ("Failed to fetch post details.")
            }
            const data = await response.json()
            setPost(data)
        }catch (err){
            setError(err.message || "Something went wrong")
        }finally{
            setLoading(false)
        }
    }
useEffect(() => {
    fetchPost();
  }, [id]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2 style={{ color: "red" }}>{error}</h2>;
  if (!post) return null;

  return (
    <div className="post-details">
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      <img
        src={`https://picsum.photos/500?random=${id}`}
        alt="post-img"
        style={{ marginTop: "20px" }}
      />
    </div>
  )
}
export default PostDetails