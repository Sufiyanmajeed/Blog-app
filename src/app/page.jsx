"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import "./home.css";

export default function App() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const { posts, setPosts, login, setLogin, logoutUser, currentUser } =
    useAuth();
  const isLoggedIn = Boolean(currentUser) || Boolean(login);

  useEffect(() => {
    if (posts.length > 0) return;

    let ignore = false;

    const fetchData = async () => {
      if (typeof window !== "undefined") {
        try {
          const stored = localStorage.getItem("postData");
          if (stored) {
            const parsed = JSON.parse(stored);
            if (!ignore && parsed.length > 0) {
              setPosts(parsed);
              return;
            }
          }
        } catch (error) {
          console.error("Unable to read posts from storage", error);
        }
      }

      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        if (!ignore) {
          setPosts(data);
        }
      } catch (error) {
        console.error("Posts could not be fetched", error);
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [posts.length, setPosts]);

  const filtered = useMemo(() => {
    let result = [...posts];

    if (search.trim()) {
      const term = search.trim().toLowerCase();
      if (!isNaN(term)) {
        result = result.filter(
          (post) =>
            post.id.toString().includes(term) ||
            post.userId.toString().includes(term)
        );
      } else {
        result = result.filter(
          (post) =>
            post.title.toLowerCase().includes(term) ||
            post.body.toLowerCase().includes(term)
        );
      }
    }
    return result;
  }, [search, posts]);
  const handleDelete = (id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id));
  };

  const handleLogout = () => {
    logoutUser();
    setLogin(false);
    router.push("/signup");
  };

  return (
    <div className="homeDiv">
      <div className="mianNavBar">
        <div className="loginBtnDiv">
          {isLoggedIn ? (
            <>
              <button
                className="blogBtn"
                onClick={() => {
                  router.push("/");
                }}
              >
                Blog App
              </button>
              <button
                className="loginBtn"
                onClick={() => router.push("/add-post")}
              >
                Create own Post
              </button>
              <button className="loginBtn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="loginBtn"
                onClick={() => {
                  router.push("/login");
                }}
              >
                Login
              </button>
            </>
          )}
        </div>
      </div>
      <div className="title">
        <h1>
          <strong>Blog App</strong>
        </h1>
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
            <div>
              ID: {current.id} <br />
              Title: {current.title}
              <br />
              Body: {current.body}
              <br />
              UserID: {current.userId}
            </div>
            {isLoggedIn && (
              <button
                className="deleteBtn"
                onClick={() => handleDelete(current.id)}
              >
                Delete
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
