
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { Navigate } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './pages/Home';
// import Blog from './pages/Blog';
// import Dashboard from './pages/Dashboard';
// import Login from './pages/Login';
// import Register from './pages/Register';
// import { isAuthenticated } from './services/auth';
// import UpdateBlog from './pages/UpdateBlog';

// function App() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         {/* <Route path="/" element={<Home />} />
//         <Route path="/blogs" element={<Navigate to="/" replace />} />
//         <Route path="/blog/:id" element={<Blog />} /> */}
//          <Route path="/" element={<Home />} />
//   <Route path="/blogs" element={<Blog />} />
//   <Route path='Blog' element={<Blog />} />
//   <Route path="/blog/:id" element={<Blog />} />
//   <Route path="/blog/:id/edit" element={<UpdateBlog />} /> {/* add this */}
//   ...
//         <Route 
//           path="/dashboard" 
//           element={isAuthenticated() ? <Dashboard /> : <Navigate to="/login" replace />} 
//         />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UpdateBlog from "./pages/UpdateBlog";
import { isAuthenticated } from "./services/auth";



function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Blog Routes */}
        <Route path="/blogs" element={<Navigate to="/blog" replace />} /> {/* redirect /blogs -> /blog */}
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<Blog />} />
        <Route path="/blog/:id/edit" element={<UpdateBlog />} /> {/* Update Blog */}

        {/* Dashboard (Protected) */}
        <Route
          path="/dashboard"
          element={
            isAuthenticated() ? <Dashboard /> : <Navigate to="/login" replace />
          }
        />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Catch-all → Redirect to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
