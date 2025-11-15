import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import API from '../services/api';
import { isAuthenticated } from '../services/auth';

const UpdateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [form, setForm] = useState({ title: '', content: '', category: '' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/blog/${id}`);
        setBlog(res.data);
        setForm({ title: res.data.title || '', content: res.data.content || '', category: res.data.category || '' });
        setPreview(res.data.imageURL || '');
      } catch (err) {
        console.error(err);
        setError('Failed to load blog');
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (!isAuthenticated()) {
    navigate('/login');
    return null;
  }

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const data = new FormData();
      data.append('title', form.title);
      data.append('content', form.content);
      data.append('category', form.category);
      if (file) data.append('image', file);

      const res = await API.put(`/blog/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      navigate(`/blog/${res.data._id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{padding:20}}>Loading...</div>;
  if (error) return <div style={{padding:20,color:'red'}}>{error}</div>;
  if (!blog) return <div style={{padding:20}}>Blog not found</div>;

  return (
    <div style={{ maxWidth: 800, margin: '2rem auto', padding: '1.5rem', background: '#fff', borderRadius: 8 }}>
      <h2 style={{ marginBottom: 16 }}>{`Edit: ${blog.title}`}</h2>

      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={form.title} onChange={handleChange} required style={{width:'100%',padding:8,marginBottom:12}} />

        <label htmlFor="category">Category</label>
        <input id="category" name="category" value={form.category} onChange={handleChange} required style={{width:'100%',padding:8,marginBottom:12}} />

        <label htmlFor="content">Content</label>
        <textarea id="content" name="content" value={form.content} onChange={handleChange} rows={8} required style={{width:'100%',padding:8,marginBottom:12}} />

        <label htmlFor="image">Image (optional)</label>
        <input id="image" name="image" type="file" accept="image/*" onChange={handleFile} style={{display:'block',marginBottom:12}} />

        {preview && (
          <div style={{ marginBottom: 12 }}>
            <img src={preview} alt="preview" style={{ maxWidth: '100%', borderRadius: 6 }} />
          </div>
        )}

        <div style={{ display: 'flex', gap: 8 }}>
          <button type="submit" disabled={saving} style={{ padding: '0.6rem 1rem' }}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button type="button" onClick={() => navigate(-1)} style={{ padding: '0.6rem 1rem' }}>
            Cancel
          </button>
        </div>

        {error && <p style={{ color: 'red', marginTop: 12 }}>{error}</p>}
      </form>
    </div>
  );
};

export default UpdateBlog;