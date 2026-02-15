'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ChevronDown, Crown, Sparkles, PartyPopper } from 'lucide-react'

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  const floatingElements = [
    { emoji: '🎭', delay: 0 },
    { emoji: '👑', delay: 0.5 },
    { emoji: '🧁', delay: 1 },
    { emoji: '✨', delay: 1.5 },
    { emoji: '🎉', delay: 2 },
    { emoji: '🥐', delay: 2.5 },
    { emoji: '🎊', delay: 3 },
  ]

  return (
    <section
      ref={ref}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-mardi-pattern" />
      
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-mardi-purple/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-mardi-green/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-mardi-gold/10 rounded-full blur-3xl" />
      </div>

      {floatingElements.map((item, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl md:text-6xl"
          style={{
            top: `${20 + (i * 12)}%`,
            left: i % 2 === 0 ? `${5 + (i * 3)}%` : 'auto',
            right: i % 2 !== 0 ? `${5 + (i * 3)}%` : 'auto',
          }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 4,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <Crown className="w-16 h-16 mx-auto text-mardi-gold animate-pulse-glow rounded-full p-2" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl mb-6"
        >
          <span className="gold-shimmer-text">Mardi Gras</span>
          <br />
          <span className="text-white">King Cake</span>
          <br />
          <span className="text-gradient-mardi">Bake-Off</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-xl md:text-2xl text-white/80 mb-8 max-w-2xl mx-auto"
        >
          Who bakes the most royal King Cake?{' '}
          <span className="text-mardi-gold font-semibold">Find out at our tasting!</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <div className="flex items-center gap-2 text-white/60">
            <Sparkles className="w-5 h-5 text-mardi-purple-light" />
            <span className="font-body">7 Bakers</span>
          </div>
          <span className="text-mardi-gold">•</span>
          <div className="flex items-center gap-2 text-white/60">
            <Crown className="w-5 h-5 text-mardi-gold" />
            <span className="font-body">1 Crown</span>
          </div>
          <span className="text-mardi-gold">•</span>
          <div className="flex items-center gap-2 text-white/60">
            <PartyPopper className="w-5 h-5 text-mardi-green-light" />
            <span className="font-body">∞ Fun</span>
          </div>
        </motion.div>

        <motion.a
          href="#bakers"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-mardi-purple via-mardi-green to-mardi-gold rounded-full font-body font-semibold text-white hover:shadow-lg hover:shadow-mardi-purple/30 transition-all"
        >
          Meet the Bakers
          <ChevronDown className="w-5 h-5" />
        </motion.a>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-mardi-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  )
}
