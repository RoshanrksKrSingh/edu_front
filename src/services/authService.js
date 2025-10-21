// src/services/authService.jsx

// Simulates backend login
export const fakeLogin = async ({ email, password }) => {
  await new Promise((r) => setTimeout(r, 300)); // Simulate network delay

  // Simple email-based role mapping
  let role = "student";
  let name = "Demo Student";

  if (email === "admin@example.com") {
    role = "admin";
    name = "Demo Admin";
  } else if (email === "teacher@example.com") {
    role = "teacher";
    name = "Demo Teacher";
  }

  // Optional password check simulation
  if (!password || password !== "password") {
    throw new Error("Invalid email or password");
  }

  // Simulated user object and token
  const token = "fake-jwt-token-eduweb-v1";
  const user = {
    id: `${role}_12345`,
    name,
    email,
    role,
  };

  return { user, token };
};

// Simulates backend signup
export const fakeSignup = async ({ name, email, password }) => {
  await new Promise((r) => setTimeout(r, 300)); // Simulate delay

  // Normally you'd check for existing users, validate, etc.
  const user = {
    id: "u_67890",
    name: name || "New Student",
    email: email || "new@example.com",
    role: "student", // Only students can sign up directly
  };

  const token = "fake-jwt-token-eduweb-v1";

  return { user, token };
};
