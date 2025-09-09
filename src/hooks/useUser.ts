import { useContext } from "react";
import { AuthContext } from "../context/authContext/context.tsx";

// custom hook
export function useUser() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
