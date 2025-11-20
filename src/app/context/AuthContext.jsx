"use client";
import { useContext, useState, createContext, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [login, setLogin] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    try {
      const savedUser = localStorage.getItem("currentUser");
      setCurrentUser(savedUser ? JSON.parse(savedUser) : null);
    } catch (error) {
      console.error("Unable to parse currentUser from storage", error);
    }

    try {
      const savedPosts = localStorage.getItem("postData");
      setPosts(savedPosts ? JSON.parse(savedPosts) : []);
    } catch (error) {
      console.error("Unable to parse posts from storage", error);
    }
  }, []);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));
    } else {
      localStorage.removeItem("currentUser");
    }
  }, [currentUser]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem("postData", JSON.stringify(posts));
    } catch (error) {
      console.error("Unable to persist posts", error);
    }
  }, [posts]);

  useEffect(() => {
    setLogin(Boolean(currentUser));
  }, [currentUser]);

  const loginUser = (user) => {
    setCurrentUser(user);
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        loginUser,
        logoutUser,
        posts,
        setPosts,
        login,
        setLogin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
