import { formatTime } from '../../utils/formatTime';


export default function MessageItem({ role, content, createdAt }) {
return (
<div className={`bubble ${role}`}>
<div>{content}</div>
<div className="meta">
<span>{role === 'user' ? 'Tú' : 'Asistente'}</span>
<span>•</span>
<time dateTime={createdAt}>{formatTime(createdAt)}</time>
</div>
</div>
);
}
