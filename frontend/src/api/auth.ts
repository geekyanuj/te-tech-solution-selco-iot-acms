const API_URL = import.meta.env.VITE_API_URL; // change if needed


export const getMe = async () => {
  const res = await fetch(`${API_URL}/me`, {
    method: "GET",
    credentials: "include", // ✅ Send cookie with request
  });

  if (!res.ok) throw new Error("Not authenticated");

  return res.json();
};

export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    // 👇 Try to parse the error response
    let errorMessage = "Login failed";
    try {
      const errorData = await res.json();
      errorMessage = errorData.message || errorMessage;
    } catch (parseError) {
      // If response is not JSON, keep generic error
    }

    throw new Error(errorMessage);
  }

  return res.json(); // User info
};

export const logoutUser = async () => {
  await fetch(`${API_URL}/logout`, {
    method: "POST",
    credentials: "include", // ✅ Send cookie to clear
  });
};
