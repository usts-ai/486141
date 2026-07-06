import { motion } from 'framer-motion';

const FOOTER_LINKS = {
  plateforme: [
    { label: 'Battles live', href: '#battles' },
    { label: 'Créateurs', href: '#lives' },
    { label: 'Cadeaux', href: '#cadeaux' },
    { label: 'Tarifs', href: '#' },
  ],
  legal: [
    { label: 'Mentions legales', href: '#' },
    { label: 'CGU', href: '#' },
    { label: 'Politique de confidentialité', href: '#' },
    { label: 'Vérification d\'âge', href: '#' },
  ],
  support: [
    { label: 'Centre d\'aide', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Signaler un abus', href: '#' },
    { label: 'Devenir créateur', href: '#' },
  ],
};

const SOCIALS = [
  { name: 'Twitter', icon: 'X' },
  { name: 'Instagram', icon: 'IG' },
  { name: 'Discord', icon: 'DC' },
  { name: 'TikTok', icon: 'TT' },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #7B1FA2, #40E0D0, transparent)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-lg"
                  style={{ background: 'linear-gradient(135deg, #7B1FA2, #FF4081)' }}
                >
                  B
                </div>
                <span className="text-white font-bold text-xl">
                  Battle<span style={{ color: '#FF4081' }}>Live</span>Sex
                </span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                La plateforme de streaming battle reservee aux adultes. Vivez des experiences
                uniques en direct avec vos créateurs préférés.
              </p>
              <div className="flex gap-3">
                {SOCIALS.map((social) => (
                  <motion.a
                    key={social.name}
                    href="#"
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white transition-colors"
                    style={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {Object.entries(FOOTER_LINKS).map(([category, links], catIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
            >
              <h4 className="text-white font-semibold mb-4 capitalize">
                {category === 'plateforme' ? 'Plateforme' : category === 'legal' ? 'Légal' : 'Support'}
              </h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <motion.a
                      href={link.href}
                      className="text-gray-400 text-sm hover:text-white transition-colors inline-block"
                      whileHover={{ x: 4 }}
                    >
                      {link.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div
          className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-gray-500 text-xs sm:text-sm text-center sm:text-left">
            © 2026 BattleLiveSex. Tous droits réservés. Contenu réservé aux personnes majeures (18+).
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-xs">
            <span className="text-lg">🔞</span>
            <span>Interdit aux moins de 18 ans</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
