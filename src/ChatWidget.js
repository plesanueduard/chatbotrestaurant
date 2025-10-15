import React, { useEffect } from "react";
import "./chat.css";

function ChatWidget() {
  useEffect(() => {
    const script = document.createElement("script");
    script.type = "module";
    script.innerHTML = `
      import { createChat } from 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js';
      createChat({
        webhookUrl: 'https://edikinge.app.n8n.cloud/webhook/9031c308-ccf4-4f75-9fd9-f21c2db69a14/chat',
        webhookConfig: { method: 'POST', headers: {} },
        target: '#n8n-chat',
        mode: 'window',
        chatInputKey: 'chatInput',
        chatSessionKey: 'sessionId',
        loadPreviousSession: true,
        metadata: {},
        showWelcomeScreen: false,
        defaultLanguage: 'ro',
        initialMessages: [
          'Salut! 👋',
          'Eu sunt Raul Enciu AI, ospătarul tău virtual. Cu ce te pot servi astăzi? 🍽️'
        ],
        i18n: {
          ro: {
            title: '🍷 Restaurantul Delicios',
            subtitle: 'Spune-mi ce ți-ar plăcea să comanzi 🤵',
            footer: '',
            getStarted: 'Hai să comandăm ceva bun!',
            inputPlaceholder: 'Tastează aici comanda ta... 🍝'
          }
        },
        enableStreaming: false
      });
    `;
    document.body.appendChild(script);
  }, []);

  return <div id="n8n-chat"></div>;
}

export default ChatWidget;
