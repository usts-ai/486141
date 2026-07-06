import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FEATURED_BATTLE } from '../data/mockData';

export default function BattleArena() {
  const [timeLeft, setTimeLeft] = useState({ minutes: 12, seconds: 34 });
  const battle = FEATURED_BATTLE;
  const totalScore = battle.score1 + battle.score2;
  const percent1 = (battle.score1 / totalScore) * 100;
  const percent2 = (battle.score2 / totalScore) * 100;

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else if (minutes > 0) {
          minutes--;
          seconds = 59;
        }
        return { minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (m: number, s: number) =>
    `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

  return (
    <section id="battles" className="relative py-20 sm:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: 'rgba(64, 224, 208, 0.15)', color: '#40E0D0' }}
          >
            Arena en direct
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Battle <span style={{ color: '#FF4081' }}>Live</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Deux écrans, un chronomètre, une seule victoire. Choisissez votre camp et soutenez votre créateur favori.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
          style={{
            background: 'linear-gradient(145deg, #1a0a2e 0%, #0d0d1a 100%)',
            border: '1px solid rgba(123, 31, 162, 0.3)',
            boxShadow: '0 0 80px rgba(123, 31, 162, 0.15)',
          }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between px-4 sm:px-8 py-4 border-b border-white/5">
            <div className="flex items-center gap-3 mb-3 sm:mb-0">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
              </span>
              <span className="text-white font-semibold">EN DIRECT</span>
              <span className="text-gray-500 text-sm">
                {battle.totalViewers.toLocaleString('fr-FR')} spectateurs
              </span>
            </div>
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="flex items-center gap-2 px-6 py-2 rounded-xl font-mono text-2xl font-bold text-white"
              style={{ background: 'rgba(255, 64, 129, 0.2)', border: '1px solid rgba(255, 64, 129, 0.4)' }}
            >
              <svg className="w-5 h-5 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTime(timeLeft.minutes, timeLeft.seconds)}
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:block">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
                className="w-16 h-16 rounded-full flex items-center justify-center font-black text-white text-xl"
                style={{
                  background: 'linear-gradient(135deg, #7B1FA2, #FF4081)',
                  boxShadow: '0 0 40px rgba(255, 64, 129, 0.5)',
                }}
              >
                VS
              </motion.div>
            </div>

            {[battle.creator1, battle.creator2].map((creator, idx) => (
              <motion.div
                key={creator.id}
                whileHover={{ scale: 1.01 }}
                className="relative group cursor-pointer"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={idx === 0 ? battle.thumbnail1 : battle.thumbnail2}
                    alt={creator.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, transparent 40%, ${idx === 0 ? 'rgba(123, 31, 162, 0.8)' : 'rgba(64, 224, 208, 0.8)'} 100%)`,
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div className="flex items-center gap-3">
                      <img
                        src={creator.avatar}
                        alt={creator.name}
                        className="w-12 h-12 rounded-full border-2 border-white object-cover"
                      />
                      <div>
                        <div className="text-white font-bold">{creator.name}</div>
                        <div className="text-white/70 text-sm">
                          {creator.viewers.toLocaleString('fr-FR')} viewers
                        </div>
                      </div>
                    </div>
                    <div
                      className="px-3 py-1 rounded-lg font-bold text-white text-sm"
                      style={{ background: idx === 0 ? 'rgba(123, 31, 162, 0.8)' : 'rgba(64, 224, 208, 0.8)' }}
                    >
                      {(idx === 0 ? battle.score1 : battle.score2).toLocaleString('fr-FR')} pts
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="px-4 sm:px-8 py-4">
            <div className="flex h-3 rounded-full overflow-hidden bg-gray-800">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${percent1}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                style={{ background: 'linear-gradient(90deg, #7B1FA2, #FF4081)' }}
              />
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${percent2}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                style={{ background: 'linear-gradient(90deg, #40E0D0, #007BFF)' }}
              />
            </div>
            <div className="flex justify-between mt-2 text-sm text-gray-400">
              <span>{battle.creator1.name} — {percent1.toFixed(0)}%</span>
              <span>{percent2.toFixed(0)}% — {battle.creator2.name}</span>
            </div>
          </div>

          <div className="flex justify-center py-4 md:hidden">
            <div
              className="px-6 py-2 rounded-full font-black text-white"
              style={{ background: 'linear-gradient(135deg, #7B1FA2, #FF4081)' }}
            >
              VS
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
