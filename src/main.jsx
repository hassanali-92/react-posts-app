import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { BrowserRouter } from 'react-router-dom';
import { PostProvider } from './context/Api.jsx'; // ✅ PostProvider import karo

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <PostProvider>  {/* ✅ Context provider wrap */}
        <App />
      </PostProvider>
    </BrowserRouter>
  </StrictMode>
);
