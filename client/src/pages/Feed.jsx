import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Composer from '../components/Composer';
import PostCard from '../components/PostCard';
import { fetchFeed, resetFeed } from '../redux/slices/postsSlice';

export default function Feed() {
  const dispatch = useDispatch();
  const { feed, page, hasMore } = useSelector((s) => s.posts);
  useEffect(() => { dispatch(resetFeed()); dispatch(fetchFeed(1)); }, [dispatch]);
  return (
    <div>
      <Composer />
      {feed.length === 0 && <div className="card p-8 text-center text-slate-500">No posts yet. Follow people in Explore →</div>}
      {feed.map((p) => <PostCard key={p._id} post={p} />)}
      {hasMore && feed.length > 0 && (
        <button className="btn-ghost w-full" onClick={() => dispatch(fetchFeed(page + 1))}>Load more</button>
      )}
    </div>
  );
}
