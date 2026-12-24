import type { Post } from "../types/post"
import  PostCard  from "../components/PostCard"

interface PostListProps {
    posts: Post[];
    onViewDetails: (post: Post) => void
}

function PostList({posts, onViewDetails}:PostListProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <PostCard 
          key={post.id}
          post={post}
          onViewDetails={onViewDetails}
      />
      ))}
    </div>
  )
}

export default PostList