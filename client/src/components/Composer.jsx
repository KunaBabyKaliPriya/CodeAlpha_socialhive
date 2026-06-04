import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../redux/slices/postsSlice';
import api from '../services/api';
import toast from 'react-hot-toast';

export default function Composer() {
  const [text, setText] = useState('');
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const dispatch = useDispatch();
  const me = useSelector((s) => s.auth.user);

  const onFiles = async (e) => {
    const files = [...e.target.files].slice(0, 4);
    if (!files.length) return;
    setUploading(true);
    const fd = new FormData();
    files.forEach((f) => fd.append('images', f));
    try {
      const { data } = await api.post('/upload/images', fd);
      setImages(data.urls);
    } catch { toast.error('Upload failed (check Cloudinary keys)'); }
    setUploading(false);
  };

  const submit = async () => {
    if (!text.trim() && images.length === 0) return;
    try {
      await dispatch(createPost({ content: text, images })).unwrap();
      setText(''); setImages([]); toast.success('Posted ✨');
    } catch (e) { toast.error(e.message || 'Failed'); }
  };

  return (
    <div className="card p-4 mb-4">
      <div className="flex gap-3">
        <img src={me?.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${me?.name || 'u'}`} className="w-10 h-10 rounded-full" />
        <div className="flex-1">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3}
            placeholder="What's happening?" className="input resize-none" maxLength={2000} />
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-2">
              {images.map((u) => <img key={u} src={u} className="rounded-lg max-h-40 object-cover" />)}
            </div>
          )}
          <div className="flex items-center justify-between mt-3">
            <label className="btn-ghost cursor-pointer text-sm">
              📷 {uploading ? 'Uploading...' : 'Photos'}
              <input type="file" accept="image/*" multiple hidden onChange={onFiles} />
            </label>
            <button onClick={submit} className="btn-primary">Post</button>
          </div>
        </div>
      </div>
    </div>
  );
}
