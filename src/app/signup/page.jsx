"use client";
import { useState } from "react";
import { useContext } from "react";
import { useFormik } from "formik";
import Link from "next/link";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import "./sign.css";

export default function Signup() {
  const [error, setError] = useState(null);
  const { login, setlogin } = useAuth();
  const { setCurrentUser } = useAuth();

  const router = useRouter();
  const validationSchema = Yup.object({
    username: Yup.string()
      .min(4, "Username should be at least 4 characters")
      .required("Username is required"),
    email: Yup.string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password should be at least 8 characters long")
      .required("Password is required"),
  });
  const formik = useFormik({
    initialValues: {
      username: "",
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values) => {
      handlesignUp(values);
    },
  });
  function handlesignUp(values) {
    const { username, email, password } = values;
    const data = localStorage.getItem("users");

    const users = data ? JSON.parse(data) : [];
    const existing = users.find((user) => user.email === email);
    if (existing) {
      setError("User with this email already exists");
      return;
    }
    const newUser = {
      id: Date.now(),
      username: values.username,
      email: values.email,
      password: values.password,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    setCurrentUser(newUser);

    router.push("/");
  }

  return (
    <>
      <div id="container">
        <form onSubmit={formik.handleSubmit}>
          <div id="main">
            <div id="loginHeading">
              <h2>Sign Up</h2>
            </div>
            <div id="usernameDiv">
              <label>Username</label>
              <input
                type="text"
                name="username"
                value={formik.values.username}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.username && formik.errors.username ? (
                <p style={{ color: "#ff3333" }}>{formik.errors.username}</p>
              ) : (
                ""
              )}
            </div>
            <div id="emailDiv">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.email && formik.errors.email ? (
                <p style={{ color: "#ff3333" }}>{formik.errors.email}</p>
              ) : (
                ""
              )}
            </div>
            <div id="passwordDiv">
              <label>Password</label>
              <input
                type="password"
                name="password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
              {formik.touched.password && formik.errors.password ? (
                <p style={{ color: "#ff3333" }}>{formik.errors.password}</p>
              ) : (
                ""
              )}
            </div>
            <div id="formSubmitDiv">
              <button id="submitButton" type="submit">
                Submit
              </button>
            </div>
            <div id="signupLinkDiv">
              <p>
                Already have an account?{" "}
                <Link href="/login">
                  <span style={{ color: "#3366CC" }}>Log In</span>
                </Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
