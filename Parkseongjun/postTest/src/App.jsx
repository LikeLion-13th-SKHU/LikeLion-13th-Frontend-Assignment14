import React from "react";
import PostPage from "./pages/PostPage";
import UserPage from "./pages/UserPage";
import "./components/PostList.css";

function App() {
  return (
    <div>
      <PostPage />
      <hr style={{ margin: "40px 0", border: "none", borderTop: "2px solid #e2e8f0" }} />
      <UserPage />
    </div>
  );
}

export default App;