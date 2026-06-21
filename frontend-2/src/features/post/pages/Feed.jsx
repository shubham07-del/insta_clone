import React, { useEffect } from "react";
import Post from "../components/post";
import { usePost } from "../hooks/usePost";
import { SpinnerButton } from "@/components/ui/spinner";

const Feed = () => {

    const {loading, feed, handleGetFeed} = usePost()

    useEffect(()=>{
        handleGetFeed()
    },[])

    if(loading || !feed){
        return(
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <SpinnerButton/>
               </div>
            )
    }


  return (
    <div className="bg-[#0C1014] flex justify-center items-start pt-6">
      <div className="feed flex flex-col gap-4">
        <div className="posts flex flex-col gap-8">
          {feed.map((post)=>{
            return <Post key={post._id} user={post.user} post={post}/>
          })}
        </div>
      </div>
    </div>
  );
};

export default Feed;
