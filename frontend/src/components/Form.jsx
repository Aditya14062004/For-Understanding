import { useState } from "react";
import api from "../api/api"
import "./Form.css";
import { useNavigate } from "react-router-dom";
import { ErrorMessage, Field, Formik, Form } from "formik";
import { signupSchema } from "../validationSchema/SignupSchema";

const Signup = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [avatar, setAvatar] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e) => {
    setAvatar(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    if (avatar) data.append("avatar", avatar);

    try {
      setLoading(true);
      const res = await api.post("/auth/signup", data);
      alert(res.data.message);

      setFormData({ name: "", email: "", password: "" });
      setAvatar(null);
    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    } finally {
      setLoading(false);
      navigate("/home");
    }
  };

  return (
    <Formik
      initialValues={{
        name: "",
        email: "",
        password: "",
        image: null,
      }}
      validationSchema={signupSchema}
      onSubmit={(values) => {
        console.log("Form data:", values);
      }}
    >
      {({ setFieldValue, isSubmitting }) => (
        <Form className="signup-container">
          <div className="signup-form">
            <h2>Create Account</h2>

            <div>
              <Field name="name" placeholder="Name" />
              <ErrorMessage name="name" component="p" />
            </div>

            <div>
              <Field name="email" placeholder="Email" />
              <ErrorMessage name="email" component="p" />
            </div>

            <div>
              <Field name="password" type="password" placeholder="Password" />
              <ErrorMessage name="password" component="p" />
            </div>

            {/* File upload */}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => {
                setFieldValue("image", e.currentTarget.files[0]);
              }}
            />

            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Registering..." : "Signup"}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default Signup;