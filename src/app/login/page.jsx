"use client";
import { useState } from "react";
import "./login.css";

import { useFormik } from "formik";
import Link from "next/link";
import * as Yup from "yup";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "next/navigation";
import { setUser } from "../signup/memorystroe";

export default function Login() {
  const { setLogin, setCurrentUser } = useAuth();
  const router = useRouter();

  const [error, setError] = useState(null);

  const validationSchema = Yup.object({
    email: Yup.string()
      .email("Please enter a valid email")
      .required("Email is required"),
    password: Yup.string()
      .min(8, "Password should be at least 8 characters long")
      .required("Password is required"),
  });

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: (values) => handleLogIn(values),
  });

  function handleLogIn(values) {
    setError(null);
    const { email, password } = values;

    const user = {
      email: email,
      password: password,
    };
    setUser(user);

    try {
      const data = localStorage.getItem("users");
      const users = data ? JSON.parse(data) : [];

      const existingUser = users.find((user) => user.email === email);

      if (!existingUser) {
        setError("Can't find a user with that email");
        return;
      }

      if (existingUser.password !== password) {
        setError("Incorrect Password");
        return;
      }

      setCurrentUser(existingUser);

      setLogin(true);

      router.push("/");
    } catch (storageError) {
      console.error("Unable to read users from storage", storageError);
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <div id="container">
        <form onSubmit={formik.handleSubmit}>
          <div id="main">
            <div id="loginHeading">
              <h2>Log In</h2>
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
              {error ? error : null}
              <button id="submitButton" type="submit">
                Submit
              </button>
            </div>
            <div id="signupLinkDiv">
              <p>
                Dont have an account?{" "}
                <Link href="/signup">
                  <span style={{ color: "#3366CC" }}>Sign Up</span>
                </Link>
              </p>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
