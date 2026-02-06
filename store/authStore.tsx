import { create } from "zustand";

interface AuthState {
  email: string;
  loginStep: "email" | "password";
  signupStep: "email" | "details";
  setEmail: (email: string) => void;
  setLoginStep: (step: "email" | "password") => void;
  setSignupStep: (step: "email" | "details") => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  email: "test@gmail.com",
  loginStep: "email",
  signupStep: "email",
  setEmail: (email) => set({ email }),
  setLoginStep: (step) => set({ loginStep: step }),
  setSignupStep: (step) => set({ signupStep: step }),
  reset: () => set({ email: "", loginStep: "email", signupStep: "email" }),
}));
