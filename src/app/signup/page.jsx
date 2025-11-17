"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { setUser } from "./memorystroe";
export default function Signup() {
  const router = useRouter();
  const { loginUser } = useAuth();

  const [mail, setMail] = useState("");
  const [password, setPassword] = useState("");
  const handlesignup = (e) => {
    e.preventDefault();

    if (!mail.trim() || !password.trim()) {
      alert("Please provide both email and password.");
      return;
    }

    const user = { mail: mail.trim(), password };
    loginUser(user);
    router.push("/login");
  };
  return (
    <div>
      <form onSubmit={handlesignup}>
        <input
          type="text"
          placeholder="Email"
          onChange={(e) => setMail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Sign Up</button>
        <p>
          Already have an account?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => router.push("/login")}
          >
            Login Here
          </span>
        </p>
      </form>
    </div>
  );
}
