import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import "./LoginForm.css";
import { loginSchema } from "../validationSchema/LoginSchema";
import { Formik, Form, Field, ErrorMessage } from "formik";

const LoginForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const loginMutation = useMutation({
    mutationFn: (data) => api.post("/auth/login", data),

    onSuccess: (res) => {
      alert(res.data.message || "Login successful");

      setFormData({ email: "", password: "" });

      navigate("/after-login");
    },

    onError: (error) => {
      alert(error.response?.data?.message || "Failed to login");
    },
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      "email": formData.email,
      "password": formData.password
    };

    loginMutation.mutate(data);
  };

  return (
    <Formik
      initialValues={{ email: "", password: "" }}
      validationSchema={loginSchema}
      onSubmit={(values) => {
        console.log("Form data:", values);
      }}
    >
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
          <h2>Login</h2>

          <div>
            <Field name="email" placeholder="Email"/>
            <ErrorMessage name="email" component="p"/>
          </div>

          <div>
            <Field name="password" placeholder="Password"/>
            <ErrorMessage name="password" component="p"/>
          </div>

          <button type="submit" disabled={loginMutation.isLoading}>
            {loginMutation.isLoading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </Formik>
  );
};

export default LoginForm;