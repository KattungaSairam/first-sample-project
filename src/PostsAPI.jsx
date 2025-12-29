import { useState, useEffect } from "react";

function PostsAPI() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // simple custom data
    const simpleData = [
      { id: 1, title: "This is my first post." },
      { id: 2, title: "Learning React is fun." },
      { id: 3, title: "API fetching is useful." },
      { id: 4, title: "useEffect helps in API calls." },
      { id: 5, title: "I am improving every day." }
    ];

    setPosts(simpleData);
  }, []);

  return (
    <div>
      <h3>Posts (Simple Text)</h3>
      {posts.map((post) => (
        <p key={post.id}>{post.title}</p>
      ))}
    </div>
  );
}

export default PostsAPI;
