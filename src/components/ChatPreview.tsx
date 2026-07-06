import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { CHAT_MESSAGES, type ChatMessage } from '../data/mockData';

const EXTRA_MESSAGES: ChatMessage[] = [
  { id: 'e1', user: 'LiveFan99', message: 'Incroyable cette battle !' },
  { id: 'e2', user: 'Alex_M', message: 'a envoye une Etoile ⭐', isGift: true },
  { id: 'e3', user: 'Marie_K', message: 'Team Nova !' },
  { id: 'e4', user: 'Chris_P', message: 'Le chat est en feu ce soir' },
];

export default function ChatPreview() {
  const [messages, setMessages] = useState<ChatMessage[]>(CHAT_MESSAGES);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = EXTRA_MESSAGES[Math.floor(Math.random() * EXTRA_MESSAGES.length)];
      setMessages((prev) => [
        ...prev.slice(-8),
        { ...randomMsg, id: `${Date.now()}` },
      ]);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <section id="chat" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: 'rgba(0, 123, 255, 0.15)', color: '#007BFF' }}
          >
            Interaction
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Chat <span style={{ color: '#7B1FA2' }}>Interactif</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Échangez gratuitement avec les créateurs et les spectateurs avant et pendant chaque live.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #1a0a2e 0%, #0d0d1a 100%)',
            border: '1px solid rgba(123, 31, 162, 0.3)',
            boxShadow: '0 0 60px rgba(123, 31, 162, 0.1)',
          }}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-white font-semibold text-sm sm:text-base">Chat en direct</span>
            </div>
            <span className="text-gray-500 text-xs sm:text-sm">8 730 connectés</span>
          </div>

          <div
            ref={chatRef}
            className="h-64 sm:h-80 overflow-y-auto px-4 sm:px-6 py-4 space-y-3 scroll-smooth"
          >
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex gap-2 ${msg.isGift ? 'justify-center' : ''}`}
              >
                {msg.isGift ? (
                  <div
                    className="px-4 py-2 rounded-full text-sm"
                    style={{ background: 'rgba(255, 215, 0, 0.15)', color: '#FFD700' }}
                  >
                    <span className="font-semibold">{msg.user}</span> {msg.message}
                  </div>
                ) : (
                  <>
                    <span
                      className={`font-semibold text-sm shrink-0 ${
                        msg.isCreator ? 'text-pink-400' : 'text-cyan-400'
                      }`}
                    >
                      {msg.user}
                      {msg.isCreator && (
                        <span className="ml-1 text-xs px-1.5 py-0.5 rounded bg-pink-500/20">CR</span>
                      )}
                    </span>
                    <span className="text-gray-300 text-sm">{msg.message}</span>
                  </>
                )}
              </motion.div>
            ))}
          </div>

          <div className="px-4 sm:px-6 py-4 border-t border-white/5">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Envoyer un message..."
                className="flex-1 px-4 py-3 rounded-xl text-sm text-white placeholder-gray-500 outline-none"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                }}
                readOnly
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 py-3 rounded-xl font-semibold text-white text-sm cursor-pointer shrink-0"
                style={{ background: 'linear-gradient(90deg, #7B1FA2, #FF4081)' }}
              >
                Envoyer
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
