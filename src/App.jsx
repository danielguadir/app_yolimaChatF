import './styles/chat.css';
import ChatLayout from './components/layout/ChatLayout';
import ChatHeader from './components/layout/ChatHeader';
import ChatPage from './pages/ChatPage';



import { ChatProvider } from './context/ChatProvider';


export default function App() {
return (
<ChatProvider>
<ChatLayout header={<ChatHeader />} footer={null}>
<ChatPage />
</ChatLayout>
</ChatProvider>
);
}

