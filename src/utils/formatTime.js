export function formatTime(date = new Date()) {
const d = typeof date === 'string' ? new Date(date) : date;
return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}