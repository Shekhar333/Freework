import { useEffect } from "react";
import { useUser } from "./hooks/useUser";

function App() {
  const { signin } = useUser();

  return (
    <div className="flex items-center justify-center h-screen">
      <button onClick={signin}>SignIn with Google</button>
    </div>
  );
}

export default App;
