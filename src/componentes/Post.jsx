import { useContext } from "react";
import { Api } from "../context/Api";
import { Link } from "react-router-dom";

export default function Post() {
  const { posts, loading } = useContext(Api);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg"></div>
      </div>
    );
  }

  return (
     <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-6">
        <h2 className="text-3xl font-bold text-gray-800 border-b pb-3 mb-6">
          📝 Latest Posts
        </h2>

        <div className="grid gap-4">
          {posts.map((post) => (
            <Link
              key={post.id}
              to={`/post/${post.id}`} // correct dynamic link
              className="p-4 block bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-blue-700">
                #{post.id} — {post.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
