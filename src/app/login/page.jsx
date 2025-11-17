"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getUser } from "../signup/memorystroe";
export default function Login() {
  const router = useRouter();
  const { currentUser, loginUser } = useAuth();
  const savedUser = getUser();

  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const handlelogin = (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert("No user found. Please signup first.");
      router.push("/signup");
      return;
    }

    if (currentUser.mail === mail && currentUser.password === password) {
      alert("Login Successful");
      loginUser(currentUser);
      router.push("/");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div>
      <form onSubmit={handlelogin}>
        <input
          type="text"
          placeholder="Mail"
          onChange={(e) => setMail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit">Login</button>
        <p>
          Dont have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => router.push("/signup")}
          >
            Sign Up Here
          </span>
        </p>
      </form>
    </div>
  );
}
