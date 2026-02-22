"use client";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "./context/AuthContext";
import "./home.css";
import Link from "next/link";

export default function App() {
  const [search, setSearch] = useState("");
  const { posts, setPosts, login, currentUser } = useAuth();
  const isLoggedIn = Boolean(currentUser) || Boolean(login);

  useEffect(() => {
    let ignore = false;

    const hydratePosts = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        if (ignore) return;

        setPosts((prev) => {
          const customPosts = prev.filter(
            (post) => post.userEmail || post.createdBy,
          );

          const customIds = new Set(customPosts.map((post) => post.id));

          const remotePosts = data.filter((post) => !customIds.has(post.id));

          return [...customPosts, ...remotePosts];
        });
      } catch (error) {
        console.error("Posts could not be fetched", error);
      }
    };

    hydratePosts();

    return () => {
      ignore = true;
    };
  }, [setPosts]);

  const filtered = useMemo(() => {
    let result = [...posts];

    if (search.trim()) {
      const term = search.trim().toLowerCase();
      if (!isNaN(term)) {
        result = result.filter(
          (post) =>
            post.id.toString().includes(term) ||
            post.userId.toString().includes(term),
        );
      } else {
        result = result.filter(
          (post) =>
            post.title.toLowerCase().includes(term) ||
            post.body.toLowerCase().includes(term),
        );
      }
    }
    return result;
  }, [search, posts]);
  const handleDelete = (id) => {
    if (!currentUser) return;
    setPosts((prev) => {
      const target = prev.find((post) => post.id === id);
      if (!target) return prev;
      const ownerEmail = target.userEmail ?? target.createdBy;
      if (!ownerEmail || ownerEmail !== currentUser.email) {
        return prev;
      }
      return prev.filter((post) => post.id !== id);
    });
  };

  return (
    <div className="homeDiv">
      <div className="title">
        <h1>Blog App</h1>
      </div>
      <div className="navbar">
        <div className="searchIng">
          <input
            type="text"
            placeholder="Search here"
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="postContainer">
        {filtered.length === 0 && search.trim() ? (
          <h2 className="SearchresultDiv">No Results Found</h2>
        ) : null}

        {filtered.length === 0 && !search.trim() ? (
          <h2 className="SearchresultDiv">No posts available</h2>
        ) : null}

        {filtered.map((current) => (
          <div className="postDiv" key={current.id}>
            <Link href={`/blog/${current.id}`} className="postLink">
              <div>
                ID: {current.id} <br />
                Title: {current.title}
                <br />
                Body: {current.body}
                <br />
                UserID: {current.userId}
              </div>
            </Link>
            {(() => {
              if (!currentUser) return null;
              const postOwner = current.userEmail ?? current.createdBy;
              if (!postOwner || postOwner !== currentUser.email) return null;
              return (
                <button
                  className="deleteBtn"
                  onClick={() => handleDelete(current.id)}
                >
                  Delete
                </button>
              );
            })()}
          </div>
        ))}
      </div>
    </div>
  );
}
