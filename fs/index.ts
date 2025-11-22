import * as fs from 'fs/promises'

const users = JSON.parse(await fs.readFile('./users.json', 'utf8'));
const posts = JSON.parse(await fs.readFile('./posts.json', 'utf8'));

interface User {
    id: number;
    name: string;
    email: string;
}

interface Post {
    id: number;
    title: string;
    content: string;
    userId: number;
}

type UserResponse = User & {posts: Post[]}

const result: UserResponse = users.map((user: User) => {
    const userPosts = posts.filter((post: Post) => post.userId === user.id);
    const normPosts = userPosts.map((post: Post) => ({id: post.id, title: post.title, content: post.content}));

    return {...user, posts: normPosts};
})

await fs.writeFile( './results.json', JSON.stringify(result));