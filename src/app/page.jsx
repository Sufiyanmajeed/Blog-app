"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "./context/AuthContext";
import "./home.css";

export default function App() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const { posts, setPosts } = useAuth();
  const { login, setLogin } = useAuth();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        const data = await res.json();
        setPosts(data);
        localStorage.setItem("postData", JSON.stringify(data));
        const savedData = JSON.parse(localStorage.getItem("postData"));
        console.log("localData");
        console.log(savedData);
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
      <div className="loginBtnDiv">
        {login ? (
          <button
            className="loginBtn"
            onClick={() => {
              setLogin(false);
              router.push("/signup");
            }}
          >
            Logout
          </button>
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
