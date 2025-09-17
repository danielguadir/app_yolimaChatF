import { useEffect, useRef } from 'react';
import MessageItem from './MessageItem';


export default function MessageList({ messages }) {
const ref = useRef(null);
useEffect(() => { ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' }); }, [messages]);
return (
<div ref={ref} className="messages">
{messages.map(m => (
<MessageItem key={m.id} role={m.role} content={m.content} createdAt={m.createdAt} />
))}
</div>
);
}
