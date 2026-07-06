import { motion } from 'framer-motion';

const FEATURES = [
  {
    icon: '⚔️',
    title: 'Battles chronométrées',
    description: 'Deux créateurs s\'affrontent en direct sur deux écrans avec un compte à rebours palpitant.',
    color: '#FF4081',
  },
  {
    icon: '🎁',
    title: 'Cadeaux virtuels',
    description: 'Envoyez des cadeaux de 0,01 € à 500 € pour soutenir votre créateur favori.',
    color: '#40E0D0',
  },
  {
    icon: '💬',
    title: 'Chat gratuit',
    description: 'Interagissez en temps réel avec les créateurs et la communauté avant et pendant les lives.',
    color: '#007BFF',
  },
  {
    icon: '🔒',
    title: 'Vérification d\'âge',
    description: 'Accès sécurisé réservé aux majeurs avec vérification d\'identité robuste.',
    color: '#7B1FA2',
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(123, 31, 162, 0.05) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Pourquoi <span style={{ color: '#40E0D0' }}>BattleLiveSex</span> ?
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Une expérience de streaming unique qui repousse les limites de l&apos;interaction en direct.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-6 sm:p-8 rounded-2xl group"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                className="text-4xl mb-4"
              >
                {feature.icon}
              </motion.div>
              <h3
                className="text-white font-bold text-lg mb-2 group-hover:transition-colors"
                style={{ color: 'white' }}
              >
                {feature.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              <div
                className="mt-4 h-1 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                style={{ background: feature.color }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
