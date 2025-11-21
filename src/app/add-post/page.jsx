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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();
    const trimmedId = id.trim();

    if (!trimmedId || !trimmedTitle || !trimmedBody) {
      setError(" ID , Title and body are required.");
      return;
    }

    let resolvedId = trimmedId ? Number(trimmedId) : null;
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
    };

    setPosts((prev) => [newPost, ...prev]);

    setTitle("");
    setBody("");
    setId("");
    setError("");

    router.push("/");
  };

  if (!currentUser) {
    return (
      <div className="addPostPage">
        <div className="addPostCard">
          <p className="authNotice">
            Please login to add a post. Use the button in the top bar to sign
            in.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="addPostPage">
      <form className="addPostCard" onSubmit={handleSubmit}>
        <h2>Create a Post</h2>
        <label>
          <input
            placeholder=" Enter your Id "
            value={id}
            type="number"
            onChange={(e) => setId(e.target.value)}
          />
        </label>
        <label>
          Title
          <input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </label>
        <label>
          Body
          <textarea
            placeholder="Body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="submitPostBtn" type="submit">
          Add Post
        </button>
      </form>
    </div>
  );
}
