import { motion } from 'framer-motion';
import { CREATORS } from '../data/mockData';

export default function LiveGrid() {
  return (
    <section id="lives" className="relative py-20 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium mb-4"
            style={{ background: 'rgba(123, 31, 162, 0.15)', color: '#7B1FA2' }}
          >
            Créateurs
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mb-4">
            Lives <span style={{ color: '#FF4081' }}>Populaires</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Découvrez les créateurs les plus suivis et rejoignez leurs battles en cours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {CREATORS.map((creator, i) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div className="aspect-[3/4] relative overflow-hidden">
                <img
                  src={creator.avatar}
                  alt={creator.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(180deg, transparent 50%, rgba(10, 10, 15, 0.95) 100%)',
                  }}
                />
                {creator.isLive && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold text-white bg-red-600">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
                    </span>
                    LIVE
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg">{creator.name}</h3>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-gray-400">
                      {creator.viewers.toLocaleString('fr-FR')} viewers
                    </span>
                    <span className="text-yellow-400 font-medium">
                      {creator.gifts.toLocaleString('fr-FR')} pts
                    </span>
                  </div>
                </div>
              </div>

              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                style={{ background: 'rgba(123, 31, 162, 0.3)' }}
              >
                <span
                  className="px-6 py-2 rounded-xl font-semibold text-white text-sm"
                  style={{ background: 'linear-gradient(90deg, #7B1FA2, #FF4081)' }}
                >
                  Rejoindre
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
