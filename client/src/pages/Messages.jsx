import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';
import { getSocket } from '../services/socket';

export default function Messages() {
  const { userId } = useParams();
  const me = useSelector((s) => s.auth.user);
  const [chats, setChats] = useState([]);
  const [active, setActive] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { api.get('/chats').then((r) => setChats(r.data)); }, []);
  useEffect(() => {
    if (!userId) return;
    api.post(`/chats/open/${userId}`).then((r) => setActive(r.data));
  }, [userId]);
  useEffect(() => {
    if (!active) return;
    api.get(`/chats/${active._id}/messages`).then((r) => setMsgs(r.data));
  }, [active]);
  useEffect(() => {
    const s = getSocket(); if (!s) return;
    const onMsg = (m) => { if (m.chat === active?._id) setMsgs((p) => [...p, m]); };
    const onTyping = (p) => { if (p.chatId === active?._id && p.userId !== me?._id) setTyping(p.isTyping); };
    s.on('chat:message', onMsg); s.on('chat:typing', onTyping);
    return () => { s.off('chat:message', onMsg); s.off('chat:typing', onTyping); };
  }, [active, me]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs]);

  const send = async () => {
    if (!text.trim() || !active) return;
    const { data } = await api.post(`/chats/${active._id}/messages`, { text });
    setMsgs((p) => [...p, data]); setText('');
  };
  const onType = (e) => {
    setText(e.target.value);
    getSocket()?.emit('chat:typing', { chatId: active?._id, userId: me?._id, isTyping: e.target.value.length > 0 });
  };
  const other = (c) => c.participants.find((p) => p._id !== me?._id);

  return (
    <div className="card grid grid-cols-12 h-[70vh] overflow-hidden">
      <aside className="col-span-4 border-r border-slate-200 dark:border-slate-800 overflow-y-auto">
        <h2 className="p-3 font-bold border-b border-slate-200 dark:border-slate-800">Chats</h2>
        {chats.length === 0 && <p className="p-4 text-sm text-slate-500">No chats yet. Open a profile → Message.</p>}
        {chats.map((c) => {
          const o = other(c);
          return (
            <button key={c._id} onClick={() => setActive(c)}
              className={`flex items-center gap-2 w-full p-3 hover:bg-slate-100 dark:hover:bg-slate-800 ${active?._id===c._id?'bg-slate-100 dark:bg-slate-800':''}`}>
              <img src={o?.avatar||`https://api.dicebear.com/7.x/initials/svg?seed=${o?.name}`} className="w-9 h-9 rounded-full" />
              <span className="text-sm truncate">{o?.name}</span>
            </button>
          );
        })}
      </aside>
      <section className="col-span-8 flex flex-col">
        {!active ? <div className="flex-1 grid place-items-center text-slate-500">Select a chat</div> : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-2">
              {msgs.map((m) => (
                <div key={m._id} className={`max-w-[70%] px-3 py-2 rounded-2xl text-sm ${m.sender===me?._id?'ml-auto bg-brand-600 text-white':'bg-slate-100 dark:bg-slate-800'}`}>
                  {m.text}
                </div>
              ))}
              {typing && <p className="text-xs text-slate-500">typing...</p>}
              <div ref={bottomRef} />
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 p-3 flex gap-2">
              <input className="input flex-1" value={text} onChange={onType} onKeyDown={(e) => e.key==='Enter'&&send()} placeholder="Message..." />
              <button onClick={send} className="btn-primary">Send</button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
