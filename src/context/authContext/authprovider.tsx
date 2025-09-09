import { AuthContext } from "./context";
import React from "react";
import { supabase } from "../../supabase/client.ts";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // const [user, setUser] = useState<any>();
  console.log("Helllooo");

  const signin = async () => {
    const auth = await supabase.auth.signInWithOAuth({
      provider: "google",
    });

    if (auth) {
      console.log("User is Authenticated");
    } else {
      console.log("User is not");
    }
  };

  const value = {
    signin,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
