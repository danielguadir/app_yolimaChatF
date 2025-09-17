import MessageList from "../components/chat/MessageList.jsx";
import TypingIndicator from "../components/chat/TypingIndicator.jsx";
import EmptyState from "../components/chat/EmptyState.jsx";
import ChatInput from "../components/chat/ChatInput.jsx";
import { useChat } from "../hooks/useChat.js";



export default function ChatPage() {
const { messages, isLoading, sendMessage } = useChat();


return (
<>
{messages.length === 0 ? <EmptyState /> : <MessageList messages={messages} />}
{isLoading && <TypingIndicator />}
<ChatInput onSend={sendMessage} disabled={isLoading} />
</>
);
}