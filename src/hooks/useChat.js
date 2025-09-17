import { useCallback } from 'react';
import { useChatContext } from '../context/ChatProvider';
import { sendToLLM } from '../services/ChatApi';




// Hook de orquestación del flujo del chat
export function useChat() {
const { state, dispatch } = useChatContext();


const sendMessage = useCallback(async (text) => {
if (!text?.trim()) return;
dispatch({ type: 'SEND_USER', payload: text.trim() });


// FASE MAQUETADO: mostramos "cargando" con TypingIndicator.
// Opcionalmente, también puedes inyectar un placeholder del assistant:
const assistant = await sendToLLM(state.messages);
dispatch({ type: 'ASSISTANT_DONE', payload: assistant.content });
}, [dispatch, state.messages]);


const reset = useCallback(() => dispatch({ type: 'RESET' }), [dispatch]);


return { ...state, sendMessage, reset };
}
