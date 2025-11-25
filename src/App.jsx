import Post from "./componentes/Post";
import { Route, Routes } from "react-router-dom";
import PostDetail from "./componentes/PostDetail";

export default function App() {
  return (
    <div>
      <Routes>
        {/* All posts */}
        <Route path="/" element={<Post />} />

        {/* Dynamic detail page */}
        <Route path="/post/:id" element={<PostDetail />} />
      </Routes>
    </div>
  );
}
