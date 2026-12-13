
const API_URL = "http://localhost:8081/api/auth";

export interface AuthResponse {
  token: string;
  userId: number;
  fullName: string;
  email: string;
  message: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

// Save login information
const saveAuthData = (data: AuthResponse) => {
  localStorage.setItem("token", data.token);

  localStorage.setItem(
    "user",
    JSON.stringify({
      userId: data.userId,
      fullName: data.fullName,
      email: data.email,
    })
  );
};

// Register user
export const registerUser = async (
  request: RegisterRequest
): Promise<AuthResponse> => {
  const response = await fetch(`${API_URL}/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  saveAuthData(data);

  return data;
};

// Login user
export const loginUser = async (
  request: LoginRequest
): Promise<AuthResponse> => {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Invalid email or password");
  }

  saveAuthData(data);

  return data;
};

// Get stored token
export const getToken = (): string | null => {
  return localStorage.getItem("token");
};

// Get logged-in user
export const getCurrentUser = () => {
  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
};

// Check login status
export const isAuthenticated = (): boolean => {
  return !!getToken();
};

// Logout user
export const logoutUser = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};
