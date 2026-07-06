import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { STATS } from '../data/mockData';

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = ['Battle', 'Live', 'Sex'];

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1569177570907-0e963875fccd?w=1920&h=1080&fit=crop)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, rgba(10,10,15,0.7) 0%, rgba(10,10,15,0.95) 60%, #0a0a0f 100%)',
          }}
        />
      </motion.div>

      <div
        className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[120px] opacity-30"
        style={{ background: '#7B1FA2' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[150px] opacity-20"
        style={{ background: '#40E0D0' }}
      />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-sm"
          style={{
            background: 'rgba(123, 31, 162, 0.2)',
            border: '1px solid rgba(123, 31, 162, 0.4)',
            color: '#FF4081',
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
          </span>
          128 battles en direct maintenant
        </motion.div>

        <h1 className="text-4xl sm:text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 100 }}
              className="inline-block mr-3 sm:mr-5"
              style={
                i === 1
                  ? {
                      background: 'linear-gradient(90deg, #40E0D0, #7B1FA2)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }
                  : i === 2
                  ? { color: '#FF4081' }
                  : {}
              }
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-gray-400 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          La plateforme de streaming en direct où deux créateurs s&apos;affrontent en temps réel.
          Soutenez vos favoris avec des cadeaux virtuels et vivez l&apos;expérience ultime.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(255, 64, 129, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl font-bold text-white text-lg cursor-pointer"
            style={{ background: 'linear-gradient(90deg, #7B1FA2, #FF4081)' }}
          >
            Voir les battles live
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-2xl font-bold text-white text-lg border border-gray-600 hover:border-purple-500 transition-colors cursor-pointer"
          >
            Devenir créateur
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6"
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.2 + i * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="p-4 sm:p-6 rounded-2xl"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div className="text-2xl sm:text-3xl font-black text-white">
                {stat.value}
                <span style={{ color: '#40E0D0' }}>{stat.suffix}</span>
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
}
