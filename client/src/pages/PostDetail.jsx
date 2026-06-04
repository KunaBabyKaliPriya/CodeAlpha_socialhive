import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import PostCard from '../components/PostCard';
import toast from 'react-hot-toast';

export default function PostDetail() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const load = () => {
    api.get(`/posts/${id}`).then((r) => setPost(r.data));
    api.get(`/comments/${id}`).then((r) => setComments(r.data));
  };
  useEffect(load, [id]);
  const submit = async () => {
    if (!text.trim()) return;
    await api.post(`/comments/${id}`, { content: text });
    setText(''); toast.success('Comment added'); load();
  };
  if (!post) return <div className="card p-8">Loading...</div>;
  return (
    <div>
      <PostCard post={post} />
      <div className="card p-4">
        <div className="flex gap-2 mb-4">
          <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Add a comment..." />
          <button onClick={submit} className="btn-primary">Reply</button>
        </div>
        {comments.map((c) => (
          <div key={c._id} className="flex gap-3 py-3 border-t border-slate-100 dark:border-slate-800">
            <img src={c.user.avatar||`https://api.dicebear.com/7.x/initials/svg?seed=${c.user.name}`} className="w-9 h-9 rounded-full" />
            <div><p className="text-sm"><b>{c.user.name}</b> <span className="text-xs text-slate-500">@{c.user.username}</span></p><p>{c.content}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}
