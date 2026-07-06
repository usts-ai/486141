import { motion, AnimatePresence } from 'framer-motion';

interface AgeGateProps {
  visible: boolean;
  onConfirm: () => void;
  onDecline: () => void;
}

export default function AgeGate({ visible, onConfirm, onDecline }: AgeGateProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          style={{ background: 'rgba(0, 0, 0, 0.92)' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="relative max-w-md w-full rounded-3xl p-8 text-center overflow-hidden"
            style={{
              background: 'linear-gradient(145deg, #1a0a2e 0%, #0d0d1a 100%)',
              border: '1px solid rgba(123, 31, 162, 0.4)',
              boxShadow: '0 0 60px rgba(123, 31, 162, 0.3)',
            }}
          >
            <div
              className="absolute inset-0 opacity-20"
              style={{
                background: 'radial-gradient(circle at 50% 0%, #7B1FA2, transparent 70%)',
              }}
            />
            <div className="relative z-10">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="text-6xl mb-4"
              >
                🔞
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-2">
                Contenu réservé aux adultes
              </h2>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                BattleLiveSex est une plateforme réservée aux personnes majeures.
                En entrant, vous confirmez avoir 18 ans ou plus.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onConfirm}
                  className="flex-1 py-3 px-6 rounded-xl font-semibold text-white cursor-pointer"
                  style={{
                    background: 'linear-gradient(90deg, #7B1FA2, #FF4081)',
                  }}
                >
                  J&apos;ai 18 ans ou plus
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onDecline}
                  className="flex-1 py-3 px-6 rounded-xl font-semibold text-gray-400 border border-gray-700 hover:border-gray-500 transition-colors cursor-pointer"
                >
                  Quitter
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
