"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import "./add-post.css";

export default function AddPost() {
  const router = useRouter();
  const { currentUser, posts, setPosts } = useAuth();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [id, setId] = useState("");
  const [error, setError] = useState("");

  // if (!currentUser) return <h2>Please login to add a post</h2>;

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    const trimmedId = id.trim();

    if (!trimmedTitle || !trimmedBody) {
      setError("Title and body are required.");
      return;
    }

    let resolvedId = trimmedId ? Number(trimmedId) : Date.now();
    if (Number.isNaN(resolvedId)) {
      setError("Id must be a valid number.");
      return;
    }

    const duplicate = posts.some((post) => post.id === resolvedId);
    if (duplicate) {
      setError("A post with this Id already exists.");
      return;
    }

    const newPost = {
      id: resolvedId,
      title: trimmedTitle,
      body: trimmedBody,
      userId: currentUser.id ?? currentUser.email ?? "unknown",
      userEmail: currentUser.email ?? "",
      createdAt: new Date().toISOString(),
    };

    setPosts((prev) => [newPost, ...prev]);

    setTitle("");
    setBody("");
    setId("");
    setError("");

    router.push("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Id (optional)"
        value={id}
        type="number"
        onChange={(e) => setId(e.target.value)}
      />
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      {error && <p className="error">{error}</p>}
      <button type="submit">Add Post</button>
    </form>
  );
}
