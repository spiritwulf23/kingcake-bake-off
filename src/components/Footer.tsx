'use client'

import { motion } from 'framer-motion'
import { Crown, Sparkles } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-mardi-black border-t border-mardi-purple/30 overflow-hidden">
      <div className="absolute inset-0 bg-mardi-pattern opacity-50" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <Crown className="w-6 h-6 text-mardi-gold" />
            <span className="font-display text-lg text-white">
              Mardi Gras King Cake Bake-Off
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center gap-6"
          >
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Sparkles className="w-4 h-4 text-mardi-gold" />
              <span>Have Fun, Leave Full!</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-4"
          >
            {['🎭', '👑', '🧁', '✨', '💜', '💚', '💛'].map((emoji, i) => (
              <motion.span
                key={i}
                className="text-xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ delay: i * 0.1, duration: 2, repeat: Infinity }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-8 pt-8 border-t border-white/10 text-center"
        >
          <p className="text-white/40 text-sm">
            © 2026 King Cake Bake-Off. Made with 💜💚💛 for the best bakers ever!
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
