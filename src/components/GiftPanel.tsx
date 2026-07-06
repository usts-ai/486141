import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GIFTS } from '../data/mockData';

export default function GiftPanel() {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);
  const [sentGifts, setSentGifts] = useState<{ id: string; emoji: string; x: number }[]>([]);

  const handleSendGift = (giftId: string, emoji: string) => {
    setSelectedGift(giftId);
    const newGift = {
      id: `${Date.now()}`,
      emoji,
      x: Math.random() * 80 + 10,
    };
    setSentGifts((prev) => [...prev.slice(-4), newGift]);
    setTimeout(() => setSelectedGift(null), 600);
  };

  return (
    <section id="cadeaux" className="relative py-20 sm:py-32">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(123, 31, 162, 0.15) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: 'rgba(255, 64, 129, 0.15)', color: '#FF4081' }}
          >
            Monétisation
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Cadeaux <span style={{ color: '#40E0D0' }}>Virtuels</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Soutenez vos créateurs préférés avec des cadeaux de 0,01 € à 500 €. Chaque geste compte dans la battle.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4"
          >
            {GIFTS.map((gift, i) => (
              <motion.button
                key={gift.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.08, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleSendGift(gift.id, gift.emoji)}
                className="relative p-4 sm:p-6 rounded-2xl text-center cursor-pointer transition-all"
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: `1px solid ${selectedGift === gift.id ? gift.color : 'rgba(255, 255, 255, 0.08)'}`,
                  boxShadow: selectedGift === gift.id ? `0 0 30px ${gift.color}40` : 'none',
                }}
              >
                <motion.span
                  animate={selectedGift === gift.id ? { scale: [1, 1.5, 1], rotate: [0, 20, -20, 0] } : {}}
                  className="text-3xl sm:text-4xl block mb-2"
                >
                  {gift.emoji}
                </motion.span>
                <div className="text-white font-semibold text-sm">{gift.name}</div>
                <div className="text-gray-500 text-xs mt-1">
                  {gift.price < 1 ? `${(gift.price * 100).toFixed(0)} ct` : `${gift.price} €`}
                </div>
              </motion.button>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-md mx-auto w-full rounded-3xl overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #1a0a2e 0%, #0d0d1a 100%)',
              border: '1px solid rgba(123, 31, 162, 0.3)',
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="text-6xl mb-4"
                >
                  🎁
                </motion.div>
                <p className="text-gray-400 text-sm px-6">
                  Cliquez sur un cadeau pour l&apos;envoyer à votre créateur favori
                </p>
              </div>
            </div>

            <AnimatePresence>
              {sentGifts.map((gift) => (
                <motion.div
                  key={gift.id}
                  initial={{ opacity: 1, y: 0, x: `${gift.x}%`, scale: 1 }}
                  animate={{ opacity: 0, y: -200, scale: 1.5 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 2, ease: 'easeOut' }}
                  className="absolute bottom-10 text-4xl pointer-events-none"
                  style={{ left: `${gift.x}%` }}
                >
                  {gift.emoji}
                </motion.div>
              ))}
            </AnimatePresence>

            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Revenus partages</span>
                <span className="text-white font-semibold">70% créateur / 30% plateforme</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
