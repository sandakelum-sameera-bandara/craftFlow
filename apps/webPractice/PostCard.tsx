import type { Post } from "../types/post"

interface PostCardProps{
    post: Post;
    onViewDetails: (post: Post) => void
}


function PostCard({post, onViewDetails}: PostCardProps) {



    return (
        <article className="flex flex-col rounded-4xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <button
                type="button"
                onClick={() => onViewDetails(post)}
                className="mt-5 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
                View details
            </button>
        </article>
    )
}

export default PostCard