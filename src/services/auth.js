// // src/services/auth.js
// import API from './api';

// // Register (unchanged as requested)
// export const register = async (username, email, password) => {
//   try {
//     const response = await API.post('/auth/register', { username, email, password });
    
//     // Save token if provided
//     if (response.data.token) {
//       localStorage.setItem('token', response.data.token);
//     }
    
//     return response.data;
//   } catch (err) {
//     throw err.response?.data || { message: 'Server error' };
//   }
// };
// export const login = async (email, password) => {
//   try {
//     const response = await API.post('/auth/login', { email, password });

//     // Save token if provided
//     if (response.data.token) {
//       localStorage.setItem('token', response.data.token);
//     }

//     return response.data;
//   } catch (err) {
//     throw err.response?.data || { message: 'Server error' };
//   }
// };

// // Logout
// export const logout = () => {
//   localStorage.removeItem('token');
// };

// // Check if authenticated
// export const isAuthenticated = () => {
//   return !!localStorage.getItem('token');
// };// src/services/auth.js
import API from './api';

// ✅ Register (unchanged as requested)
export const register = async (username, email, password) => {
  try {
    const response = await API.post('/auth/register', { username, email, password });
    
    // Save token if provided
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Server error' };
  }
};

// ✅ Login
export const login = async (email, password) => {
  try {
    const response = await API.post('/auth/login', { email, password });

    // Save token if provided
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }

    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Server error' };
  }
};

// ✅ Logout
export const logout = () => {
  localStorage.removeItem('token');
};

// ✅ Check if authenticated
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};

// ✅ Get all blogs (protected route)
export const getBlogs = async () => {
  try {
    const token = localStorage.getItem('token');
    const response = await API.get('/blogs', {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Error fetching blogs' };
  }
};

// ✅ Get blog by ID (protected route)
export const getBlogById = async (id) => {
  try {
    const token = localStorage.getItem('token');
    const response = await API.get(`/blogs/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (err) {
    throw err.response?.data || { message: 'Error fetching blog' };
  }
};