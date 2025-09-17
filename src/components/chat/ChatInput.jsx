import { useState } from 'react';


export default function ChatInput({ onSend, disabled }) {
const [text, setText] = useState('');


const submit = (e) => {
e.preventDefault();
if (!text.trim()) return;
onSend(text);
setText('');
};


return (
<form className="inputbar" onSubmit={submit}>
<input
value={text}
onChange={(e) => setText(e.target.value)}
placeholder="Escribe tu mensaje…"
aria-label="Mensaje"
/>
<button type="submit" disabled={disabled}>Enviar</button>
</form>
);
}