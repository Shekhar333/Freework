import { createContext } from "react";

interface AuthContextType {
  //   user: any;
  signin: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);
