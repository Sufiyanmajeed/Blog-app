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
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        setPosts(data);
      } catch (error) {
        console.error("data could not fetch");
      }
    };
    fetchData();
  }, []);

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

  return (
    <div className="homeDiv">
      <div>ff</div>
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
        {filtered.length === 0 && search.trim() ? (
          <h2 className="SearchresultDiv">No Results Found</h2>
        ) : null}
        {filtered
          ? filtered.map((current) => (
              <div className="postDiv" key={current.id}>
                <div>
                  ID: {current.id} <br />
                  Title: {current.title}
                  <br />
                  Body: {current.body}
                  <br />
                  UserID: {current.userId}
                </div>
              </div>
            ))
          : data.map((current) => (
              <div className="postDiv" key={current.id}>
                <div>ID: {current.id}</div> <br />
                <div>Title: {current.title}</div>
                <br />
                <div>Body: {current.body}</div>
                <br />
                <div>UserID: {current.userId}</div>
              </div>
            ))}
      </div>
    </div>
  );
}
