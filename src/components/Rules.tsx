'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Utensils, Heart, Trophy, PartyPopper, Star, Sparkles, ArrowRight } from 'lucide-react'

const rules = [
  { icon: Heart, title: 'Have Fun', description: 'This is about celebration, community, and making delicious memories together!', color: 'text-mardi-purple-light', bg: 'bg-mardi-purple' },
  { icon: Utensils, title: 'Leave Full', description: 'Come hungry, leave happy! There will be plenty of King Cake for everyone.', color: 'text-mardi-green-light', bg: 'bg-mardi-green' },
  { icon: Trophy, title: 'Share the Love', description: 'Every baker wins because every baker gets to share their creation!', color: 'text-mardi-gold-light', bg: 'bg-mardi-gold' },
  { icon: PartyPopper, title: 'No Rules Rules', description: 'Traditional, creative, simple, or elaborate - all King Cakes are welcome!', color: 'text-mardi-purple-light', bg: 'bg-mardi-purple' },
]

const decorations = [
  { emoji: '🎭', delay: 0 },
  { emoji: '👑', delay: 0.5 },
  { emoji: '🧁', delay: 1 },
  { emoji: '✨', delay: 1.5 },
  { emoji: '🎊', delay: 2 },
  { emoji: '💜', delay: 2.5 },
  { emoji: '💚', delay: 3 },
  { emoji: '💛', delay: 3.5 },
]

export default function Rules() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="rules" className="relative py-24 bg-mardi-black-light overflow-hidden">
      {decorations.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-20"
          style={{
            top: `${10 + (i * 10)}%`,
            left: i % 2 === 0 ? `${3 + (i * 2)}%` : 'auto',
            right: i % 2 !== 0 ? `${3 + (i * 2)}%` : 'auto',
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 3,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div ref={ref} className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Sparkles className="w-8 h-8 text-mardi-gold" />
            <span className="font-script text-3xl text-mardi-gold">The Official</span>
            <Sparkles className="w-8 h-8 text-mardi-gold" />
          </motion.div>

          <h2 className="font-display text-5xl md:text-7xl text-white mb-6">
            <span className="gold-shimmer-text">Have Fun,</span>
            <br />
            <span className="text-mardi-green-light">Leave Full!</span>
          </h2>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="inline-block"
          >
            <div className="relative px-8 py-4 bg-gradient-to-r from-mardi-purple via-mardi-green to-mardi-gold rounded-full">
              <div className="absolute inset-0 bg-mardi-black rounded-full m-1">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-mardi-purple via-mardi-green to-mardi-gold animate-pulse opacity-50" />
              </div>
              <span className="relative font-display text-2xl text-white">OFFICIAL MOTTO</span>
            </div>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rules.map((rule, i) => (
            <motion.div
              key={rule.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.15, duration: 0.6 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="group"
            >
              <div className="relative h-full p-1 rounded-3xl bg-gradient-to-br from-mardi-purple via-mardi-green to-mardi-gold">
                <div className="absolute inset-0 bg-gradient-to-br from-mardi-purple via-mardi-green to-mardi-gold rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-mardi-black rounded-3xl p-6 h-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-14 h-14 rounded-2xl ${rule.bg} flex items-center justify-center mb-4`}
                  >
                    <rule.icon className="w-7 h-7 text-white" />
                  </motion.div>

                  <h3 className={`font-display text-2xl ${rule.color} mb-3`}>
                    {rule.title}
                  </h3>

                  <p className="font-body text-white/60 text-sm leading-relaxed">
                    {rule.description}
                  </p>

                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="mt-4 flex items-center gap-2 text-white/40"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span className="text-sm">Learn more</span>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-mardi-black rounded-full border border-mardi-gold/20">
            <Star className="w-5 h-5 text-mardi-gold animate-pulse" />
            <span className="font-body text-white/80">
              🏆 Winner gets: Bragging rights forever + Golden Spatula Trophy
            </span>
            <Star className="w-5 h-5 text-mardi-gold animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
