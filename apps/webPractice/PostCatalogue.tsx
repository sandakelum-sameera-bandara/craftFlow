import { useEffect, useState } from 'react';
import { getPosts } from '../src/services/postService';
import type { Post } from '../src/types/post';
import PostList from './PostList';


function PostCatalogue(){

    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [retryCount, setRetryCount] = useState(0)
    const [selectedPost, setSelectedPost] = useState<Post | null>(null)

    function handleViewDetails(post: Post){
        setSelectedPost(post)
    }
    

    useEffect(() => {

        const controller = new AbortController();

        async function loadPosts(){
            try{
                setIsLoading(true);
                setError(null);

                const data = await getPosts(controller.signal);
                setPosts(data)
            } catch (error){
                if(!controller.signal.aborted){
                    setError(
                        error instanceof Error
                            ? error.message
                            : "Something went wrong"
                    )
                }
            } finally {
                if(!controller.signal.aborted){
                    setIsLoading(false)
                }
            }
        }

        loadPosts();
        return () => {
            controller.abort();
        }
    },[retryCount])

    if(isLoading){
        return <p>Loading posts...</p>
    }

    if (error) {
        return (
            <section>
                <p>Error: {error}</p>

                <button
                    type="button"
                    onClick={() =>
                        setRetryCount((previous) => previous + 1)
                    }
                    className="rounded-xl bg-teal-500 px-3 py-2 text-white"
                >
                    Retry
                </button>
            </section>
        );
    }
    
    if(posts.length === 0){
        return <p className='mt-4 text-slate-500'>No posts available.</p>
    }


    return (
        <section>
            <h3>Posts</h3>

            <PostList 
                posts={posts}
                onViewDetails={handleViewDetails}
            />
            {selectedPost && (
                <div>
                    <h3>{selectedPost.title}</h3>
                    <p>{selectedPost.body}</p>
                    <p>{selectedPost.userId}</p>
                    <button
                        type='button'
                        onClick={() => setSelectedPost(null)}
                        className='bg-lime-500 px-3 py-1 rounded-2xl'
                    >
                        Close details
                    </button>
                </div>
            )}        
        </section>
    )
}

export default PostCatalogue































// import { useEffect, useState } from "react";
// import type { Post } from "../types/post";

// function PostCatalogue() {
//     const [posts, setPosts] = useState<Post[]>([]);
//     const [isLoading, setIsLoading] = useState(true);
//     const [error, setError] = useState<string | null>(null);

//     useEffect(() => {
//         async function loadPosts() {
//             try {
//                 setIsLoading(true);
//                 setError(null);

//                 const response = await fetch(
//                     "https://jsonplaceholder.typicode.com/posts?_limit=10"
//                 );

//                 if (!response.ok) {
//                     throw new Error("Failed to load posts");
//                 }

//                 const data: Post[] = await response.json();

//                 setPosts(data);

//             } catch (error) {
//                 setError(
//                     error instanceof Error
//                         ? error.message
//                         : "Something went wrong"
//                 );

//             } finally {
//                 setIsLoading(false);
//             }
//         }

//         loadPosts();
//     }, []);

//     if (isLoading) {
//         return <p>Loading posts...</p>;
//     }

//     if (error) {
//         return <p>Error: {error}</p>;
//     }

//     if (posts.length === 0) {
//         return <p>No posts available.</p>;
//     }

//     return (
//         <section>
//             <h2>Posts</h2>

//             {posts.map((post) => (
//                 <article key={post.id}>
//                     <h3>{post.title}</h3>
//                     <p>{post.body}</p>
//                 </article>
//             ))}
//         </section>
//     );
// }

// export default PostCatalogue;