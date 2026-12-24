import type { Post } from "../types/post";

const API_URL = "https://jsonplaceholder.typicode.com/posts?_limit=10"

export async function getPosts(signal: AbortSignal): Promise<Post[]> {
    const response = await fetch (API_URL, {
        signal
    });

    if(!response.ok){
        throw new Error(`Failed to load posts. status: ${response.status}`)
    }

    const data: Post[] = await response.json();
    return data;
}
































// import type { Post } from "../types/post";

// const API_URL =
//     "https://jsonplaceholder.typicode.com/posts?_limit=10";

// export async function getPosts(
//     signal: AbortSignal
// ): Promise<Post[]> {
//     const response = await fetch(API_URL, {
//         signal
//     });

//     if (!response.ok) {
//         throw new Error(
//             `Failed to load posts. Status: ${response.status}`
//         );
//     }

//     const data: Post[] = await response.json();

//     return data;
// }