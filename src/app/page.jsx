"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import "./home.css";

export default function App() {
  const router = useRouter();
  const { currentUser, logoutUser } = useAuth();
  const [search, setSearch] = useState("");
  const [posts, setPosts] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setPosts(data);
    };
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    let result = [...posts];
    if (search.trim()) {
      if (!isNaN(search)) {
        result = result.filter((post) =>
          post.id.toString().includes(search.trim())
        );
      }
    }
    return result;
  }, [search, posts]);

  return (
    <div className="homeDiv">
      <div className="title">
        <h1>
          <strong>Blog App</strong>
        </h1>
      </div>

      <div className="navbar">
        <div className="btnDiv">
          {currentUser ? (
            <button
              className="logoutBtn"
              onClick={() => {
                logoutUser();
                router.refresh();
              }}
            >
              Logout
            </button>
          ) : (
            <>
              <button
                className="loginBtn"
                onClick={() => router.push("/login")}
              >
                Login
              </button>
            </>
          )}
        </div>
        <input
          type="text"
          placeholder="Search here"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="postContainer">
        {filtered
          ? filtered.map((current) => (
              <div className="postDiv" key={current.id}>
                <div>ID: {current.id}</div>
                <div>Title: {current.title}</div>
                <div>Body: {current.body}</div>
                <div>UserID: {current.userId}</div>
              </div>
            ))
          : data.map((current) => (
              <div className="postDiv" key={current.id}>
                <div>ID: {current.id}</div>
                <div>Title: {current.title}</div>
                <div>Body: {current.body}</div>
                <div>UserID: {current.userId}</div>
              </div>
            ))}
      </div>
    </div>
  );
}
