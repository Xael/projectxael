import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Terminal as TerminalIcon } from 'lucide-react';
import { ChatMessage } from '../types';

interface TerminalChatProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAdmin?: () => void;
  onUnlockSecret?: () => void;
}

const TerminalChat: React.FC<TerminalChatProps> = ({ isOpen, onClose, onOpenAdmin, onUnlockSecret }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Sistema Online. Eu sou o BOT. Como posso ajudar?', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Hardcoded logic (No AI)
    setTimeout(() => {
      let responseText = "Comando não reconhecido. Apenas acesso de leitura permitido.";
      const lowerInput = input.toLowerCase();

      if (lowerInput.includes('ola') || lowerInput.includes('olá') || lowerInput.includes('oi')) {
        responseText = "Olá. Bem-vindo ao Project Xael.";
      } else if (lowerInput.includes('quem é você') || lowerInput.includes('quem e voce')) {
        responseText = "Sou um assistente automatizado de nível 1. Não possuo inteligência neural avançada.";
      } else if (lowerInput === 'admin' || lowerInput === 'login' || lowerInput === 'upload') {
        responseText = "Detectado pedido de acesso Root. Inicializando painel de autenticação...";
        setMessages(prev => [...prev, { role: 'model', text: responseText, timestamp: new Date() }]);
        
        // Open Admin Panel after delay
        setTimeout(() => {
            onOpenAdmin?.();
        }, 1000);
        return;
      } else if (lowerInput.includes('xael')) {
        responseText = "O Criador (Xael) construiu este lugar para arquivar seus experimentos digitais.";
      } 
      // SECRET LOGIC START
      else if (lowerInput.includes('senha')) {
        responseText = "ERRO: Módulo de senha criptografada. Dica do sistema: 'recurso não implementado'. (Tente uma contagem regressiva simples...)";
      } else if (lowerInput === '321') {
         responseText = "CÓDIGO OMEGA CONFIRMADO. Desbloqueando nódulo oculto no HUB principal. Acesso ao LEAX autorizado.";
         if (onUnlockSecret) onUnlockSecret();
      }
      // SECRET LOGIC END

      setMessages(prev => [...prev, { role: 'model', text: responseText, timestamp: new Date() }]);
    }, 600);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 w-full max-w-md bg-black/90 border border-green-500/50 rounded-lg shadow-[0_0_30px_rgba(34,197,94,0.2)] backdrop-blur-md z-50 overflow-hidden font-mono flex flex-col h-[400px] transition-all duration-300">
      {/* Header */}
      <div className="bg-green-900/30 p-3 border-b border-green-500/30 flex justify-between items-center">
        <div className="flex items-center gap-2 text-green-400">
          <TerminalIcon size={16} />
          <span className="text-sm font-bold tracking-wider">TERMINAL // BOT</span>
        </div>
        <button onClick={onClose} className="text-green-400 hover:text-white transition-colors">
          <X size={18} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] p-3 rounded-md text-xs md:text-sm border ${
              msg.role === 'user' 
                ? 'bg-green-900/20 border-green-700 text-green-100' 
                : 'bg-black/50 border-gray-700 text-green-400'
            }`}>
              {msg.role === 'model' && <Bot size={14} className="mb-1 opacity-70" />}
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-3 bg-black/80 border-t border-green-900/50 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Digite um comando..."
          className="flex-1 bg-transparent border-none text-green-300 placeholder-green-800 focus:ring-0 focus:outline-none font-mono text-sm"
        />
        <button 
          onClick={handleSend}
          className="text-green-500 hover:text-green-300 transition-colors"
        >
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default TerminalChat;