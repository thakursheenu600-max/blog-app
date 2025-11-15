
// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../services/api";

// export default function Dashboard() {
//   const [blogs, setBlogs] = useState([]);
//   const [message, setMessage] = useState(""); 
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [image, setImage] = useState(null);
//   const [category, setCategory] = useState(""); // Added category state
//   const [editingId, setEditingId] = useState(null);
//   const navigate = useNavigate();

//   const token = localStorage.getItem("token");

//   useEffect(() => {
//     const fetchDashboard = async () => {
//       try {
//         const response = await API.get("/dashboard", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setMessage(response.data.message);

//         const blogRes = await API.get("/blog", {
//           headers: { Authorization: `Bearer ${token}` },
//         });
//         setBlogs(blogRes.data);
//       } catch (error) {
//         console.error("Error fetching dashboard:", error.response?.data || error.message);
//         if (error.response?.status === 401) {
//           localStorage.removeItem("token");
//           navigate("/login");
//           return;
//         }
//         setMessage("Error loading dashboard");
//       }
//     };

//     fetchDashboard();
//   }, [navigate, token]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const data = new FormData();
//     data.append("title", title);
//     data.append("content", content);
//     data.append("category", category); // Send category to backend
//     if (image) data.append("image", image);

//     try {
//       if (editingId) {
//         await API.put(`/blog/${editingId}`, data, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         });
//       } else {
//         await API.post("/blog", data, {
//           headers: {
//             Authorization: `Bearer ${token}`,
//             "Content-Type": "multipart/form-data",
//           },
//         });
//       }

//       const blogRes = await API.get("/blog", {
//         headers: { Authorization: `Bearer ${token}` },
//       });

//       setBlogs(blogRes.data);
//       setTitle("");
//       setContent("");
//       setCategory(""); // Reset category after submit
//       setImage(null);
//       setEditingId(null);
//     } catch (error) {
//       console.error("Error saving blog:", error.response?.data || error.message);
//     }
//   };

//   const handleDelete = async (id) => {
//     try {
//       await API.delete(`/blog/${id}`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setBlogs(blogs.filter((b) => b._id !== id));
//     } catch (error) {
//       console.error("Error deleting blog:", error.response?.data || error.message);
//     }
//   };

//   const handleEdit = (blog) => {
//     setTitle(blog.title);
//     setContent(blog.content);
//     setCategory(blog.category || ""); // Populate category when editing
//     setEditingId(blog._id);
//   };

//   const togglePublish = async (id) => {
//     try {
//       await API.patch(`/blog/${id}/publish`, {}, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const blogRes = await API.get("/blog", {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       setBlogs(blogRes.data);
//     } catch (error) {
//       console.error("Error toggling publish:", error.response?.data || error.message);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Dashboard</h2>
//       <p style={{ fontWeight: "bold", color: "green" }}>{message}</p>

//       <form onSubmit={handleSubmit} encType="multipart/form-data">
//         <input
//           type="text"
//           placeholder="Title"
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//           required
//         />
//         <textarea
//           placeholder="Content"
//           value={content}
//           onChange={(e) => setContent(e.target.value)}
//           required
//         />
//         <select
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//           required
//         >
//           <option value="">Select Category</option>
//           <option value="Tech">Tech</option>
//           <option value="Lifestyle">Lifestyle</option>
//           <option value="Food">Food</option>
//           <option value="Travel">Travel</option>
//         </select>
//         <input type="file" onChange={(e) => setImage(e.target.files[0])} />
//         <button type="submit">{editingId ? "Update" : "Create"} Blog</button>
//       </form>

//       <ul>
//         {blogs.map((blog) => (
//           <li key={blog._id}>
//             <h3>{blog.title}</h3>
//             <p>{blog.content}</p>
//             <p>Category: {blog.category}</p>
//             {blog.imageUrl && <img src={blog.imageUrl} alt={blog.title} width="100" />}
//             <p>Status: {blog.published ? "Published" : "Draft"}</p>
//             <button onClick={() => handleEdit(blog)}>Edit</button>
//             <button onClick={() => handleDelete(blog._id)}>Delete</button>
//             <button onClick={() => togglePublish(blog._id)}>
//               {blog.published ? "Unpublish" : "Publish"}
//             </button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  Upload, 
  LogOut,
  Calendar,
  User,
  BarChart3
} from "lucide-react";
import API from "../services/api";

export default function Dashboard() {
  const [blogs, setBlogs] = useState([]);
  const [message, setMessage] = useState(""); 
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    published: 0,
    drafts: 0
  });
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await API.get("/dashboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setMessage(response.data.message);

        const blogRes = await API.get("/blog", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBlogs(blogRes.data);
        calculateStats(blogRes.data);
      } catch (error) {
        console.error("Error fetching dashboard:", error.response?.data || error.message);
        if (error.response?.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
          return;
        }
        setMessage("Error loading dashboard");
      }
    };

    fetchDashboard();
  }, [navigate, token]);

  const calculateStats = (blogData) => {
    const total = blogData.length;
    const published = blogData.filter(blog => blog.published).length;
    const drafts = total - published;
    setStats({ total, published, drafts });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", title);
    data.append("content", content);
    data.append("category", category);
    if (image) data.append("image", image);

    try {
      if (editingId) {
        await API.put(`/blog/${editingId}`, data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        await API.post("/blog", data, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        });
      }

      const blogRes = await API.get("/blog", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setBlogs(blogRes.data);
      calculateStats(blogRes.data);
      resetForm();
      setIsFormOpen(false);
    } catch (error) {
      console.error("Error saving blog:", error.response?.data || error.message);
    }
  };

  const resetForm = () => {
    setTitle("");
    setContent("");
    setCategory("");
    setImage(null);
    setEditingId(null);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      try {
        await API.delete(`/blog/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setBlogs(blogs.filter((b) => b._id !== id));
        calculateStats(blogs.filter((b) => b._id !== id));
      } catch (error) {
        console.error("Error deleting blog:", error.response?.data || error.message);
      }
    }
  };

  const handleEdit = (blog) => {
    setTitle(blog.title);
    setContent(blog.content);
    setCategory(blog.category || "");
    setEditingId(blog._id);
    setIsFormOpen(true);
  };

  const togglePublish = async (id) => {
    try {
      await API.patch(`/blog/${id}/publish`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const blogRes = await API.get("/blog", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBlogs(blogRes.data);
      calculateStats(blogRes.data);
    } catch (error) {
      console.error("Error toggling publish:", error.response?.data || error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div>
            <h1 style={styles.title}>Blog Dashboard</h1>
            {message && <p style={styles.message}>{message}</p>}
          </div>
          <button onClick={handleLogout} style={styles.logoutButton}>
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </header>

      {/* Stats Cards */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <BarChart3 size={24} style={styles.statIcon} />
          <div>
            <h3 style={styles.statNumber}>{stats.total}</h3>
            <p style={styles.statLabel}>Total Posts</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <Eye size={24} style={styles.statIcon} />
          <div>
            <h3 style={styles.statNumber}>{stats.published}</h3>
            <p style={styles.statLabel}>Published</p>
          </div>
        </div>
        <div style={styles.statCard}>
          <EyeOff size={24} style={styles.statIcon} />
          <div>
            <h3 style={styles.statNumber}>{stats.drafts}</h3>
            <p style={styles.statLabel}>Drafts</p>
          </div>
        </div>
      </div>

      <div style={styles.mainContent}>
        {/* Sidebar with Form */}
        <div style={styles.sidebar}>
          <div style={styles.formSection}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>
                {editingId ? "Edit Blog Post" : "Create New Post"}
              </h2>
              {!isFormOpen && (
                <button 
                  onClick={() => setIsFormOpen(true)} 
                  style={styles.newPostButton}
                >
                  <Plus size={18} />
                  New Post
                </button>
              )}
            </div>

            {(isFormOpen || editingId) && (
              <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.inputGroup}>
                  <label style={styles.label}>Title</label>
                  <input
                    type="text"
                    placeholder="Enter blog title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={styles.input}
                    required
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={styles.select}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Tech">Tech</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Business">Business</option>
                    <option value="Health">Health</option>
                  </select>
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>Content</label>
                  <textarea
                    placeholder="Write your blog content here..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={styles.textarea}
                    rows="6"
                    required
                  />
                </div>

                <div style={styles.inputGroup}>
                  <label style={styles.label}>
                    <Upload size={16} style={{ marginRight: '8px' }} />
                    Featured Image
                  </label>
                  <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                    style={styles.fileInput}
                    accept="image/*"
                  />
                </div>

                <div style={styles.formActions}>
                  <button type="submit" style={styles.submitButton}>
                    {editingId ? "Update Post" : "Create Post"}
                  </button>
                  <button 
                    type="button" 
                    onClick={() => {
                      resetForm();
                      setIsFormOpen(false);
                    }}
                    style={styles.cancelButton}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Blog Posts List */}
        <div style={styles.content}>
          <div style={styles.contentHeader}>
            <h2 style={styles.contentTitle}>Your Blog Posts</h2>
            <p style={styles.contentSubtitle}>Manage and edit your published posts and drafts</p>
          </div>

          {blogs.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>📝</div>
              <h3 style={styles.emptyTitle}>No blog posts yet</h3>
              <p style={styles.emptyText}>Create your first blog post to get started!</p>
              <button 
                onClick={() => setIsFormOpen(true)} 
                style={styles.emptyButton}
              >
                <Plus size={18} />
                Create First Post
              </button>
            </div>
          ) : (
            <div style={styles.blogGrid}>
              {blogs.map((blog) => (
                <div key={blog._id} style={styles.blogCard}>
                  {blog.imageUrl && (
                    <img 
                      src={blog.imageUrl} 
                      alt={blog.title} 
                      style={styles.blogImage}
                    />
                  )}
                  
                  <div style={styles.blogContent}>
                    <div style={styles.blogHeader}>
                      <span style={{
                        ...styles.statusBadge,
                        ...(blog.published ? styles.published : styles.draft)
                      }}>
                        {blog.published ? "Published" : "Draft"}
                      </span>
                      <span style={styles.categoryTag}>{blog.category}</span>
                    </div>
                    
                    <h3 style={styles.blogTitle}>{blog.title}</h3>
                    <p style={styles.blogExcerpt}>
                      {blog.content.substring(0, 120)}...
                    </p>
                    
                    <div style={styles.blogMeta}>
                      <div style={styles.metaItem}>
                        <Calendar size={14} />
                        {formatDate(blog.createdAt)}
                      </div>
                    </div>

                    <div style={styles.blogActions}>
                      <button 
                        onClick={() => handleEdit(blog)}
                        style={styles.editButton}
                      >
                        <Edit size={16} />
                        Edit
                      </button>
                      <button 
                        onClick={() => togglePublish(blog._id)}
                        style={{
                          ...styles.publishButton,
                          ...(blog.published ? styles.unpublishButton : {})
                        }}
                      >
                        {blog.published ? <EyeOff size={16} /> : <Eye size={16} />}
                        {blog.published ? "Unpublish" : "Publish"}
                      </button>
                      <button 
                        onClick={() => handleDelete(blog._id)}
                        style={styles.deleteButton}
                      >
                        <Trash2 size={16} />
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  header: {
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    padding: '20px 0'
  },
  headerContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0'
  },
  message: {
    color: '#059669',
    fontWeight: '500',
    margin: '4px 0 0 0'
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '8px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  statsContainer: {
    maxWidth: '1200px',
    margin: '20px auto',
    padding: '0 20px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px'
  },
  statCard: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  statIcon: {
    color: '#3b82f6'
  },
  statNumber: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0'
  },
  statLabel: {
    color: '#64748b',
    margin: '0',
    fontSize: '14px'
  },
  mainContent: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px',
    display: 'grid',
    gridTemplateColumns: '350px 1fr',
    gap: '24px'
  },
  sidebar: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    padding: '24px'
  },
  formSection: {
    position: 'sticky',
    top: '20px'
  },
  formHeader: {
    marginBottom: '20px'
  },
  formTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 16px 0'
  },
  newPostButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    fontWeight: '500',
    cursor: 'pointer',
    width: '100%',
    justifyContent: 'center',
    transition: 'background-color 0.2s'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#374151',
    display: 'flex',
    alignItems: 'center'
  },
  input: {
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s'
  },
  select: {
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    backgroundColor: 'white'
  },
  textarea: {
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '14px',
    outline: 'none',
    resize: 'vertical',
    fontFamily: 'inherit'
  },
  fileInput: {
    padding: '8px 0'
  },
  formActions: {
    display: 'flex',
    gap: '12px'
  },
  submitButton: {
    flex: '1',
    backgroundColor: '#059669',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  cancelButton: {
    flex: '1',
    backgroundColor: '#6b7280',
    color: 'white',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  content: {
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    padding: '24px'
  },
  contentHeader: {
    marginBottom: '24px'
  },
  contentTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 8px 0'
  },
  contentSubtitle: {
    color: '#64748b',
    margin: '0'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px'
  },
  emptyIcon: {
    fontSize: '48px',
    marginBottom: '16px'
  },
  emptyTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#374151',
    margin: '0 0 8px 0'
  },
  emptyText: {
    color: '#6b7280',
    margin: '0 0 24px 0'
  },
  emptyButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    fontWeight: '500',
    cursor: 'pointer',
    margin: '0 auto',
    transition: 'background-color 0.2s'
  },
  blogGrid: {
    display: 'grid',
    gap: '20px'
  },
  blogCard: {
    border: '1px solid #e2e8f0',
    borderRadius: '12px',
    overflow: 'hidden',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  blogImage: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
  },
  blogContent: {
    padding: '20px'
  },
  blogHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px'
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500'
  },
  published: {
    backgroundColor: '#d1fae5',
    color: '#065f46'
  },
  draft: {
    backgroundColor: '#fef3c7',
    color: '#92400e'
  },
  categoryTag: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    padding: '4px 12px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '500'
  },
  blogTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1e293b',
    margin: '0 0 12px 0'
  },
  blogExcerpt: {
    color: '#64748b',
    fontSize: '14px',
    lineHeight: '1.5',
    margin: '0 0 16px 0'
  },
  blogMeta: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '16px'
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    color: '#6b7280',
    fontSize: '12px'
  },
  blogActions: {
    display: 'flex',
    gap: '8px'
  },
  editButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  publishButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#059669',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  },
  unpublishButton: {
    backgroundColor: '#f59e0b'
  },
  deleteButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s'
  }
};

