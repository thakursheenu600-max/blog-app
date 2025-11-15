
// // export default Home;
// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import API from '../services/api';
// import BlogCard from '../components/BlogCard';
// import { isAuthenticated } from '../services/auth';

// const Home = () => {
//   const [blogs, setBlogs] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const authenticated = isAuthenticated();
//   const navigate = useNavigate();

//   // Dummy blogs (fallback if API is empty)
//   const dummyBlogs = [
//     {
//       _id: '1',
//       title: 'The Future of Web Development',
//       content: 'Web development is evolving faster than ever with new frameworks and tools emerging constantly. In this post, we explore what the future holds for developers.',
//       author: 'John Doe',
//       date: '2025-08-20',
//       image: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//       readTime: '5 min read'
//     },
//     {
//       _id: '2',
//       title: 'Why React is Still King in 2025',
//       content: 'React remains the top choice for developers building modern web applications. Its component-based architecture and vast ecosystem continue to dominate.',
//       author: 'Jane Smith',
//       date: '2025-08-18',
//       image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//       readTime: '7 min read'
//     },
//     {
//       _id: '3',
//       title: 'CSS Trends for Modern Web Design',
//       content: 'From glassmorphism to scroll-driven animations, discover the CSS trends that are shaping beautiful web experiences in 2025.',
//       author: 'Alex Johnson',
//       date: '2025-08-15',
//       image: 'https://images.unsplash.com/photo-1643330683233-ff2ac89b002c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
//       readTime: '4 min read'
//     }
//   ];

//   useEffect(() => {
//     const fetchBlogs = async () => {
//       try {
//         setIsLoading(true);
//         const response = await API.get('/blog');
//         if (response.data.length > 0) {
//           setBlogs(response.data);
//         } else {
//           setBlogs(dummyBlogs);
//         }
//       } catch (err) {
//         console.error('Error fetching blogs:', err);
//         setBlogs(dummyBlogs); // fallback if API fails
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchBlogs();
//   }, []);

//   return (
//     <div style={{
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)',
//       padding: '2rem 1rem',
//       fontFamily: "'Inter', 'Segoe UI', 'Roboto', sans-serif",
//       color: '#2d3748'
//     }}>
//       {/* Header Section */}
//       <header style={{
//         textAlign: 'center',
//         marginBottom: '3rem',
//         maxWidth: '800px',
//         margin: '0 auto 4rem auto',
//         padding: '2rem 1rem'
//       }}>
//         <div style={{
//           background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
//           borderRadius: '20px',
//           padding: '3rem 2rem',
//           marginBottom: '1.5rem',
//           border: '1px solid rgba(255, 255, 255, 0.5)',
//           boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
//         }}>
//           <h1 style={{
//             fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
//             fontWeight: '800',
//             marginBottom: '1rem',
//             background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)',
//             WebkitBackgroundClip: 'text',
//             WebkitTextFillColor: 'transparent',
//             lineHeight: '1.2'
//           }}>
//             Explore Inspiring Blogs
//           </h1>
          
//           {authenticated ? (
//             <p style={{ 
//               fontSize: '1.2rem', 
//               color: '#4a5568',
//               maxWidth: '500px',
//               margin: '0 auto 1.5rem auto',
//               lineHeight: '1.6'
//             }}>
//               Welcome back! Ready to create something amazing?
//             </p>
//           ) : (
//             <p style={{ 
//               fontSize: '1.2rem', 
//               color: '#718096',
//               maxWidth: '500px',
//               margin: '0 auto 1.5rem auto',
//               lineHeight: '1.6'
//             }}>
//               Discover insights, trends, and stories from our community. Sign in to create your own blogs.
//             </p>
//           )}

//           {authenticated && (
//             <button
//               onClick={() => navigate('/dashboard')}
//               style={{
//                 marginTop: '1rem',
//                 background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
//                 color: '#fff',
//                 border: 'none',
//                 padding: '1rem 2rem',
//                 fontSize: '1rem',
//                 fontWeight: '600',
//                 borderRadius: '12px',
//                 cursor: 'pointer',
//                 transition: 'all 0.3s ease',
//                 boxShadow: '0 4px 6px rgba(139, 92, 246, 0.25)'
//               }}
//               onMouseOver={(e) => {
//                 e.target.style.opacity = '0.9';
//                 e.target.style.transform = 'translateY(-2px)';
//                 e.target.style.boxShadow = '0 6px 12px rgba(139, 92, 246, 0.3)';
//               }}
//               onMouseOut={(e) => {
//                 e.target.style.opacity = '1';
//                 e.target.style.transform = 'translateY(0)';
//                 e.target.style.boxShadow = '0 4px 6px rgba(139, 92, 246, 0.25)';
//               }}
//             >
//               + Create Blog
//             </button>
//           )}
//         </div>
//       </header>

//       {/* Blog Grid Section */}
//       <section style={{
//         maxWidth: '1200px',
//         margin: '0 auto',
//         padding: '0 1rem'
//       }}>
//         <h2 style={{
//           fontSize: '1.8rem',
//           fontWeight: '700',
//           marginBottom: '2rem',
//           paddingLeft: '0.5rem',
//           color: '#2d3748',
//           display: 'flex',
//           alignItems: 'center'
//         }}>
//           Latest Articles
//           <span style={{
//             height: '1px',
//             flex: 1,
//             background: 'linear-gradient(90deg, #cbd5e0, transparent)',
//             marginLeft: '1rem'
//           }}></span>
//         </h2>
        
//         {isLoading ? (
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
//             gap: '2rem'
//           }}>
//             {[1, 2, 3].map(i => (
//               <div key={i} style={{
//                 background: '#fff',
//                 borderRadius: '16px',
//                 overflow: 'hidden',
//                 boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
//                 height: '380px',
//                 position: 'relative'
//               }}>
//                 <div style={{
//                   height: '180px',
//                   background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
//                   backgroundSize: '200% 100%',
//                   animation: 'loading 1.5s infinite'
//                 }}></div>
//                 <div style={{ padding: '1.5rem' }}>
//                   <div style={{
//                     height: '24px',
//                     background: '#f0f0f0',
//                     borderRadius: '4px',
//                     marginBottom: '1rem'
//                   }}></div>
//                   <div style={{
//                     height: '16px',
//                     background: '#f0f0f0',
//                     borderRadius: '4px',
//                     marginBottom: '0.5rem',
//                     width: '80%'
//                   }}></div>
//                   <div style={{
//                     height: '16px',
//                     background: '#f0f0f0',
//                     borderRadius: '4px',
//                     marginBottom: '0.5rem',
//                     width: '60%'
//                   }}></div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div style={{
//             display: 'grid',
//             gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
//             gap: '2rem'
//           }}>
//             {blogs.map(blog => (
//               <BlogCard key={blog._id} blog={blog} />
//             ))}
//           </div>
//         )}
//       </section>

//       {/* Newsletter Section */}
//       {!authenticated && (
//         <section style={{
//           maxWidth: '800px',
//           margin: '4rem auto',
//           padding: '3rem 2rem',
//           background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
//           borderRadius: '20px',
//           textAlign: 'center',
//           border: '1px solid rgba(255, 255, 255, 0.5)'
//         }}>
//           <h3 style={{
//             fontSize: '1.5rem',
//             fontWeight: '700',
//             marginBottom: '1rem',
//             color: '#2d3748'
//           }}>
//             Stay updated with our latest posts
//           </h3>
//           <p style={{
//             color: '#718096',
//             marginBottom: '2rem',
//             maxWidth: '500px',
//             marginLeft: 'auto',
//             marginRight: 'auto'
//           }}>
//             Join our newsletter and get notified when new articles are published.
//           </p>
//           <div style={{
//             display: 'flex',
//             maxWidth: '400px',
//             margin: '0 auto',
//             gap: '0.5rem'
//           }}>
//             <input 
//               type="email" 
//               placeholder="Your email address" 
//               style={{
//                 flex: 1,
//                 padding: '0.75rem 1rem',
//                 border: '1px solid #e2e8f0',
//                 borderRadius: '8px',
//                 fontSize: '1rem',
//                 outline: 'none',
//                 transition: 'all 0.2s ease'
//               }}
//               onFocus={(e) => {
//                 e.target.borderColor = '#3b82f6';
//                 e.target.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
//               }}
//               onBlur={(e) => {
//                 e.target.borderColor = '#e2e8f0';
//                 e.target.boxShadow = 'none';
//               }}
//             />
//             <button style={{
//               background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
//               color: 'white',
//               border: 'none',
//               padding: '0.75rem 1.5rem',
//               borderRadius: '8px',
//               fontWeight: '600',
//               cursor: 'pointer',
//               transition: 'all 0.2s ease'
//             }}
//             onMouseOver={(e) => e.target.opacity = '0.9'}
//             onMouseOut={(e) => e.target.opacity = '1'}
//             >
//               Subscribe
//             </button>
//           </div>
//         </section>
//       )}

//       {/* Footer */}
//       <footer style={{
//         textAlign: 'center',
//         padding: '3rem 1rem 1rem 1rem',
//         color: '#718096',
//         fontSize: '0.9rem',
//         maxWidth: '800px',
//         margin: '0 auto'
//       }}>
//         <p>© {new Date().getFullYear()} Blog Platform. All rights reserved.</p>
//       </footer>

//       {/* Loading animation */}
//       <style>
//         {`
//           @keyframes loading {
//             0% { background-position: 200% 0; }
//             100% { background-position: -200% 0; }
//           }
//         `}
//       </style>
//     </div>
//   );
// };

// export default Home;
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import BlogCard from '../components/BlogCard';
import { isAuthenticated } from '../services/auth';

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const authenticated = isAuthenticated();
  const navigate = useNavigate();

  // ✅ Dummy blogs (fallback if API fails or empty)
  const dummyBlogs = [
    {
      _id: '1',
      title: 'The Future of Web Development',
      content: 'Web development is evolving faster than ever with new frameworks and tools emerging constantly. In this post, we explore what the future holds for developers.',
      author: 'John Doe',
      date: '2025-08-20',
      image: 'https://images.unsplash.com/photo-1581276879432-15e50529f34b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '5 min read'
    },
    {
      _id: '2',
      title: 'Why React is Still King in 2025',
      content: 'React remains the top choice for developers building modern web applications. Its component-based architecture and vast ecosystem continue to dominate.',
      author: 'Jane Smith',
      date: '2025-08-18',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '7 min read'
    },
    {
      _id: '3',
      title: 'CSS Trends for Modern Web Design',
      content: 'From glassmorphism to scroll-driven animations, discover the CSS trends that are shaping beautiful web experiences in 2025.',
      author: 'Alex Johnson',
      date: '2025-08-15',
      image: 'https://images.unsplash.com/photo-1643330683233-ff2ac89b002c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      readTime: '4 min read'
    }
  ];

  // ✅ Fetch blogs with token (handles protected API)
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setIsLoading(true);

        const token = localStorage.getItem('token'); // ✅ get token from localStorage

        // const response = await API.get('/blog/public', {
        //   headers: token ? { Authorization: `Bearer ${token}` } : {},
        // });
        const endpoint = token ? '/blog' : '/blog/public';
const headers = token ? { Authorization: `Bearer ${token}` } : {};

const response = await API.get(endpoint, { headers });


        if (response.data.length > 0) {
          setBlogs(response.data);
        } else {
          setBlogs(dummyBlogs);
        }
      } catch (err) {
        console.error('Error fetching blogs:', err);
        setBlogs(dummyBlogs); // fallback if API fails
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)',
      padding: '2rem 1rem',
      fontFamily: "'Inter', 'Segoe UI', 'Roboto', sans-serif",
      color: '#2d3748'
    }}>
      {/* Header Section */}
      <header style={{
        textAlign: 'center',
        marginBottom: '3rem',
        maxWidth: '800px',
        margin: '0 auto 4rem auto',
        padding: '2rem 1rem'
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
          borderRadius: '20px',
          padding: '3rem 2rem',
          marginBottom: '1.5rem',
          border: '1px solid rgba(255, 255, 255, 0.5)',
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05)'
        }}>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            fontWeight: '800',
            marginBottom: '1rem',
            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: '1.2'
          }}>
            Explore Inspiring Blogs
          </h1>
          
          {authenticated ? (
            <p style={{ 
              fontSize: '1.2rem', 
              color: '#4a5568',
              maxWidth: '500px',
              margin: '0 auto 1.5rem auto',
              lineHeight: '1.6'
            }}>
              Welcome back! Ready to create something amazing?
            </p>
          ) : (
            <p style={{ 
              fontSize: '1.2rem', 
              color: '#718096',
              maxWidth: '500px',
              margin: '0 auto 1.5rem auto',
              lineHeight: '1.6'
            }}>
              Discover insights, trends, and stories from our community. Sign in to create your own blogs.
            </p>
          )}

          {authenticated && (
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                marginTop: '1rem',
                background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
                color: '#fff',
                border: 'none',
                padding: '1rem 2rem',
                fontSize: '1rem',
                fontWeight: '600',
                borderRadius: '12px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: '0 4px 6px rgba(139, 92, 246, 0.25)'
              }}
              onMouseOver={(e) => {
                e.target.style.opacity = '0.9';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 12px rgba(139, 92, 246, 0.3)';
              }}
              onMouseOut={(e) => {
                e.target.style.opacity = '1';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 6px rgba(139, 92, 246, 0.25)';
              }}
            >
              + Create Blog
            </button>
          )}
        </div>
      </header>

      {/* Blog Grid Section */}
      <section style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem'
      }}>
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: '700',
          marginBottom: '2rem',
          paddingLeft: '0.5rem',
          color: '#2d3748',
          display: 'flex',
          alignItems: 'center'
        }}>
          Latest Articles
          <span style={{
            height: '1px',
            flex: 1,
            background: 'linear-gradient(90deg, #cbd5e0, transparent)',
            marginLeft: '1rem'
          }}></span>
        </h2>
        
        {isLoading ? (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                background: '#fff',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.06)',
                height: '380px',
                position: 'relative'
              }}>
                <div style={{
                  height: '180px',
                  background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
                  backgroundSize: '200% 100%',
                  animation: 'loading 1.5s infinite'
                }}></div>
                <div style={{ padding: '1.5rem' }}>
                  <div style={{
                    height: '24px',
                    background: '#f0f0f0',
                    borderRadius: '4px',
                    marginBottom: '1rem'
                  }}></div>
                  <div style={{
                    height: '16px',
                    background: '#f0f0f0',
                    borderRadius: '4px',
                    marginBottom: '0.5rem',
                    width: '80%'
                  }}></div>
                  <div style={{
                    height: '16px',
                    background: '#f0f0f0',
                    borderRadius: '4px',
                    marginBottom: '0.5rem',
                    width: '60%'
                  }}></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {blogs.map(blog => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </section>

      {/* Newsletter Section */}
      {!authenticated && (
        <section style={{
          maxWidth: '800px',
          margin: '4rem auto',
          padding: '3rem 2rem',
          background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
          borderRadius: '20px',
          textAlign: 'center',
          border: '1px solid rgba(255, 255, 255, 0.5)'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '1rem',
            color: '#2d3748'
          }}>
            Stay updated with our latest posts
          </h3>
          <p style={{
            color: '#718096',
            marginBottom: '2rem',
            maxWidth: '500px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}>
            Join our newsletter and get notified when new articles are published.
          </p>
          <div style={{
            display: 'flex',
            maxWidth: '400px',
            margin: '0 auto',
            gap: '0.5rem'
          }}>
            <input 
              type="email" 
              placeholder="Your email address" 
              style={{
                flex: 1,
                padding: '0.75rem 1rem',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none',
                transition: 'all 0.2s ease'
              }}
            />
            <button style={{
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '8px',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}>
              Subscribe
            </button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '3rem 1rem 1rem 1rem',
        color: '#718096',
        fontSize: '0.9rem',
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <p>© {new Date().getFullYear()} Blog Platform. All rights reserved.</p>
      </footer>

      {/* Loading animation */}
      <style>
        {`
          @keyframes loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
          }
        `}
      </style>
    </div>
  );
};

export default Home;
