import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "https://hr-xpert-service.vercel.app";

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  // Add other fields as necessary
}

export interface AuthResponse {
  message: string;
  user: User;
  token?: string; // Sometimes APIs return token alongside user
}

class AuthService {
  async login(email: string, password: string): Promise<boolean> {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error("Login failed:", data.message || "Unknown error");
        return false;
      }

      // Check where the token is. Based on typical implementations:
      // If the response is { message: "...", user: {...}, token: "..." }
      // Or sometimes the token is in the header.
      // Based on the Angular code, let's assume `data.token` exists or `data.user.token`.
      // If not, we might need to inspect the response structure.
      // For now, I'll store the whole user object and a potential token.

      const token =
        data.token || data.accessToken || (data.user && data.user.token);

      if (token) {
        await AsyncStorage.setItem("authToken", token);
      }

      if (data.user) {
        await AsyncStorage.setItem("user", JSON.stringify(data.user));
      }

      return true;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  }

  async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem("authToken");
      await AsyncStorage.removeItem("user");
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await AsyncStorage.getItem("authToken");
      return !!token;
    } catch (error) {
      return false;
    }
  }

  async getUser(): Promise<User | null> {
    try {
      const userStr = await AsyncStorage.getItem("user");
      return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
      return null;
    }
  }

  async loginDev(): Promise<boolean> {
    try {
      const dummyUser: User = {
        _id: "dev_user_id",
        firstName: "Dev",
        lastName: "User",
        email: "dev@hrxpert.com",
        role: "admin",
      };
      await AsyncStorage.setItem("authToken", "dev_dummy_token");
      await AsyncStorage.setItem("user", JSON.stringify(dummyUser));
      return true;
    } catch (error) {
      console.error("Dev login error:", error);
      return false;
    }
  }
}

export const authService = new AuthService();
