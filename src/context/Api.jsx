// context/PostContext.jsx
import { createContext, useState, useEffect } from "react";

export const Api = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json()) 
      .then((data) => {
        setPosts(data.slice(0, 20));
        setLoading(false);
      });
  }, []);

  return (
    <Api.Provider value={{ posts, loading }}>
      {children}
    </Api.Provider>
  );
};
