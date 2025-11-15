import { useNavigate } from "react-router-dom";

const BlogCard = ({ blog }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/blog/${blog._id}`)}
      style={{
        background: '#fff',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
        cursor: 'pointer',
        transition: 'transform 0.2s ease',
      }}
      onMouseOver={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
      onMouseOut={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
    >
      <img 
        src={blog.image || blog.imageUrl || 'https://via.placeholder.com/400x250'} 
        alt={blog.title} 
        style={{ width: '100%', height: '220px', objectFit: 'cover' }} 
      />
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.3rem', fontWeight: '700', marginBottom: '0.5rem', color: '#2d3748' }}>
          {blog.title}
        </h3>
        <p style={{ color: '#718096', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
          {blog.author || 'Unknown'} · {blog.readTime || '5 min read'}
        </p>
        <p style={{
          fontSize: '1rem',
          color: '#4a5568',
          lineHeight: '1.5',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical'
        }}>
          {blog.content}
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
