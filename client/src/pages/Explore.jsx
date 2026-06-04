import { useEffect, useState } from 'react';
import api from '../services/api';
import PostCard from '../components/PostCard';
export default function Explore() {
  const [posts, setPosts] = useState([]);
  useEffect(() => { api.get('/posts/explore').then((r) => setPosts(r.data)); }, []);
  return <div>{posts.map((p) => <PostCard key={p._id} post={p} />)}</div>;
}
