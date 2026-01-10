import * as Yup from "yup";

export const signupSchema = Yup.object({
  name: Yup.string()
    .min(2, "Name should be greater than 2")
    .required("Name is required"),

  email: Yup.string()
    .email("Invalid email")
    .required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  image: Yup.mixed()
    .required("Image is required")
    .test(
      "fileType",
      "Only image files are allowed",
      (value) =>
        value &&
        ["image/jpeg", "image/png", "image/jpg", "image/webp"].includes(
          value.type
        )
    )
    .test(
      "fileSize",
      "Image size must be less than 2MB",
      (value) => value && value.size <= 2 * 1024 * 1024
    ),
});