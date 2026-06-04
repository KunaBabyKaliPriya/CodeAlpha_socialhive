import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import PostCard from '../components/PostCard';
import { useSelector } from 'react-redux';
import toast from 'react-hot-toast';

export default function Profile() {
  const { username } = useParams();
  const me = useSelector((s) => s.auth.user);
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [following, setFollowing] = useState(false);

  useEffect(() => {
    api.get(`/users/u/${username}`).then((r) => {
      setUser(r.data);
      setFollowing(r.data.followers?.some((id) => id === me?._id));
      api.get(`/posts/user/${r.data._id}`).then((p) => setPosts(p.data));
    });
  }, [username, me]);

  if (!user) return <div className="card p-8 text-center">Loading...</div>;
  const isMe = me?._id === user._id;
  const follow = async () => {
    const { data } = await api.post(`/users/${user._id}/follow`);
    setFollowing(data.following);
    toast.success(data.following ? 'Following' : 'Unfollowed');
  };
  const message = async () => {
    const { data } = await api.post(`/chats/open/${user._id}`);
    window.location.href = `/messages/${user._id}`;
  };
  return (
    <div>
      <div className="card overflow-hidden mb-4">
        <div className="h-40 bg-gradient-to-r from-brand-500 to-pink-500" style={user.coverPhoto ? { backgroundImage: `url(${user.coverPhoto})`, backgroundSize: 'cover' } : {}} />
        <div className="p-4 flex flex-col sm:flex-row gap-4 -mt-12">
          <img src={user.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} className="w-24 h-24 rounded-full border-4 border-white dark:border-slate-900" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user.name} {user.verified && <span className="text-brand-500">✓</span>}</h1>
            <p className="text-slate-500">@{user.username}</p>
            {user.bio && <p className="mt-2">{user.bio}</p>}
            <div className="flex gap-4 mt-3 text-sm">
              <span><b>{user.postsCount || 0}</b> Posts</span>
              <span><b>{user.followersCount}</b> Followers</span>
              <span><b>{user.followingCount}</b> Following</span>
            </div>
          </div>
          {!isMe && (
            <div className="flex gap-2 self-start">
              <button onClick={follow} className={following ? 'btn-ghost' : 'btn-primary'}>{following ? 'Unfollow' : 'Follow'}</button>
              <button onClick={message} className="btn-ghost">Message</button>
            </div>
          )}
        </div>
      </div>
      {posts.length === 0 && <div className="card p-8 text-center text-slate-500">No posts yet.</div>}
      {posts.map((p) => <PostCard key={p._id} post={p} />)}
    </div>
  );
}
