import { toaster } from "./toaster";

export const validateForm = (formData) => {
  if (!formData.fullName.trim()) {
    toaster("error", "Full name is required");
    return false;
  }
  if (!formData.email.trim()) {
    toaster("error", "Email is required");
    return false;
  }
  if (!/\S+@\S+\.\S+/.test(formData.email)) {
    toaster("error", "Invalid email format");
    return false;
  }
  if (!formData.password) {
    toaster("error", "Password is required");
    return false;
  }
  if (formData.password.length < 6) {
    toaster("error", "Password must be at least 6 characters");
    return false;
  }

  return true;
};
