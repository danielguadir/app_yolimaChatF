import { createContext, useContext, useMemo, useReducer } from 'react';
import { uid } from '../utils/uid';


const ChatContext = createContext(null);


const initialState = {
messages: [], // {id, role:'user'|'assistant', content, createdAt}
isLoading: false,
};


function reducer(state, action) {
switch (action.type) {
case 'SEND_USER': {
const msg = {
id: uid('msg'),
role: 'user',
content: action.payload,
createdAt: new Date().toISOString(),
};
return { ...state, messages: [...state.messages, msg], isLoading: true };
}
case 'ASSISTANT_DONE': {
const msg = {
id: uid('msg'),
role: 'assistant',
content: action.payload, // en esta fase podría ser "procesando…" o la respuesta real
createdAt: new Date().toISOString(),
};
return { ...state, messages: [...state.messages, msg], isLoading: false };
}
case 'RESET':
return initialState;
default:
return state;
}
}


export function ChatProvider({ children }) {
const [state, dispatch] = useReducer(reducer, initialState);


const value = useMemo(() => ({ state, dispatch }), [state]);
return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}


export function useChatContext() {
const ctx = useContext(ChatContext);
if (!ctx) throw new Error('useChatContext debe usarse dentro de <ChatProvider>');
return ctx;
}
