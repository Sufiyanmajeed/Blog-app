"use client";

import { useMemo } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import "./header.css";

export default function AppHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const { currentUser, login, setLogin, logoutUser } = useAuth();

  const isLoggedIn = useMemo(
    () => Boolean(currentUser) || Boolean(login),
    [currentUser, login]
  );

  const handleLogout = () => {
    logoutUser();
    setLogin(false);
    router.push("/signup");
  };

  const goHome = () => {
    if (pathname !== "/") {
      router.push("/");
    }
  };

  return (
    <header className="mainHeader">
      <button className="headerBrand" onClick={goHome}>
        Blog App
      </button>

      <div className="headerActions">
        {isLoggedIn ? (
          <>
            <button
              className="headerBtn"
              onClick={() => router.push("/add-post")}
            >
              Add New Post
            </button>
            <button className="headerBtn" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <button className="headerBtn" onClick={() => router.push("/login")}>
            Login
          </button>
        )}
      </div>
    </header>
  );
}
