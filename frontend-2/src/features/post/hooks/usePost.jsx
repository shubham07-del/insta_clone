import { useContext } from "react"
import { PostContext } from "../post.context"
import { getFeed } from "../services/post.api"


export const usePost = ()=>{
    const context = useContext(PostContext)

    const {loading,setLoading,feed,post, setFeed, setPost} = context

    const handleGetFeed = async ()=>{
        try {
            setLoading(true)
            const data = await getFeed()
            setFeed(data.post)
            setLoading(false)
        } catch (error) {
            setLoading(false)
            console.error("Failed to fetch feed:", error)
            setFeed([]) // prevent infinite loading state
        }
    }

    return {loading, post, feed, handleGetFeed}
} 