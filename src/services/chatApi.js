// Aquí más adelante integrarás la API de OpenAI u otro LLM.
// Por ahora devolvemos un placeholder para simular “en proceso…”.
export async function sendToLLM(messages) {
// Simula red y procesamiento
await new Promise(r => setTimeout(r, 1200));
// Cuando integres ChatGPT, retorna el texto real del assistant.
return { role: 'assistant', content: '⏳ Procesando respuesta… (conectar LLM más adelante)' };
}