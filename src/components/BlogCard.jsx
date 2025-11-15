import { Link } from 'react-router-dom';
import defaultImage from '../assets/default.jpg';

const BlogCard = ({ blog }) => {
  // ✅ Handle missing or undefined blog safely
  if (!blog) return null;

  // ✅ Pick correct image URL (handle Cloudinary + local + missing)
  const imageURL =
    blog.imageURL || // Cloudinary field (correct one from backend)
    blog.image || // In case older data used `image`
    defaultImage; // Fallback image

  const title = blog.title || 'Untitled Blog';
  const content = blog.content || 'No content available.';
  const author =
    blog.authorId?.username || blog.author?.username || blog.author || 'Anonymous';
  const date = blog.createdAt
    ? new Date(blog.createdAt).toLocaleDateString()
    : 'Today';

  return (
    <Link
      to={`/blog/${blog._id}`}
      style={{ textDecoration: 'none', color: 'inherit' }}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          overflow: 'hidden',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          cursor: 'pointer',
        }}
      >
        <img
          src={imageURL}
          alt={title}
          style={{ width: '100%', height: '200px', objectFit: 'cover' }}
          // ✅ Prevent broken image errors
          onError={(e) => {
            e.target.src = defaultImage;
          }}
        />
        <div style={{ padding: '1.5rem' }}>
          <h2
            style={{
              fontSize: '1.5rem',
              marginBottom: '0.5rem',
              color: '#1f2937',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </h2>
          <p
            style={{
              color: '#6b7280',
              fontSize: '0.95rem',
              marginBottom: '1rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}
          >
            {content}
          </p>
          <p
            style={{
              fontSize: '0.85rem',
              color: '#3b82f6',
              marginBottom: '1rem',
            }}
          >
            By {author} on {date}
          </p>
          <span
            style={{
              display: 'inline-block',
              background: 'linear-gradient(90deg, #3b82f6, #8b5cf6)',
              color: '#fff',
              padding: '0.6rem 1.2rem',
              borderRadius: '8px',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'background 0.3s ease',
            }}
          >
            Read More →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default BlogCard;
