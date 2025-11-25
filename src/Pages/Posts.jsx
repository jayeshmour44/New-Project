import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const Posts = () =>{
    const [posts, setPosts] = useState([])
    const [page, setPage] = useState(1)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")


const limit = 10;

const fetchPhotos = async () =>{
    try{
    const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_limit=${limit}&_page=${page}`
    )
    if(!response.ok){
        throw new Error("Failed to fetch post.")
    }
    const data = await response.json()
    setPosts(data)
}
catch (err) {
    setError(err.message || "Something went wrong")
}finally {
    setLoading(false)
}
}
useEffect(() => {
    fetchPhotos()
}, [page])

return (
    <div className="post-container">
        <h1>Post</h1>
        {loading && <p>Loading...</p>}
        {error && <p style = {{color: "red"}}>{error}</p>}
    <div className="post-grid">
        {posts.map((post) => (
            <div className="post-card" key={post.id}>
                <img src={`https://picsum.photos/200?random=${post.id}`} alt="random" />
                <h3>{post.title}</h3>
                <p>ID: {post.id}</p>
                <Link to ={`/posts/${post.id}`} className = "btn">View Details</Link>
            </div>
        ))}
    </div>
    <div className="pagination">
        <button disabled = {page === 1} onClick={() => (setPage - 1)}>
            Previous
        </button>

        <span>Page {page}</span>

        <button onClick={() => setPage(page+1)}>
            Next
        </button>
    </div>
    </div>
)
}
export default Posts