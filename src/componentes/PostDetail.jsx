// import { useParams } from "react-router-dom";
// import { useContext } from "react";
// import { Api } from "../context/Api";

import { useContext } from "react";
import { Link, useParams } from "react-router-dom"
import { Api } from "../context/Api";

// export default function PostDetail() {
//   const { id } = useParams();
//   const { posts, loading } = useContext(Api);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex justify-center items-center">
//         <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg"></div>
//       </div>
//     );
//   }

//   const post = posts.find((p) => p.id === parseInt(id));

//   if (!post) return <h1 className="text-center mt-10">Post not found!</h1>;

//   return (
//     <div className="min-h-screen p-6 bg-gray-100 flex justify-center">
//       <div className="max-w-2xl bg-white shadow-xl rounded-xl p-6">
//         <h1 className="text-3xl font-bold text-blue-700 mb-4">
//           {post.title}
//         </h1>
//         <p className="text-gray-700 text-lg">{post.body}</p>
//       </div>
//     </div>
//   );
// }






const PostDetail = () => {
  const { id } = useParams();
  const { posts, loading } = useContext(Api)
  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg"></div>
      </div>
    );
  }
  const post = posts.find((p) => p.id === parseInt(id))
  if (!post) return <h1 className="text-center mt-10">Post not found!</h1>;

  return (
    <div className="min-h-screen p-6 bg-gray-100 flex justify-center">       <div className="max-w-2xl bg-white shadow-xl rounded-xl p-6">
      <h1 className="text-3xl font-bold text-blue-700 mb-4">
        {post.title}
      </h1>
      <p className="text-gray-700 text-lg">{post.body}</p>
    <div className="flex justify-center mt-8">
  <Link
    to="/"
    className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 hover:shadow-lg transition-all duration-300"
  >
    ← Go to Posts
  </Link>
</div></div>
    </div>
  )
}

export default PostDetail
