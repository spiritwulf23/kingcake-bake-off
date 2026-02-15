'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Sparkles, Heart, Flame } from 'lucide-react'

const participants = [
  { name: 'Christy', emoji: '👩‍🍳', color: 'from-purple-500 to-purple-700', specialty: 'The Secret Ingredient Queen', badges: ['🧁', '✨'] },
  { name: 'Leslie', emoji: '🧑‍🍳', color: 'from-green-500 to-green-700', specialty: 'Traditional Recipe Master', badges: ['👑', '💚'] },
  { name: 'Steven', emoji: '👨‍🍳', color: 'from-amber-500 to-amber-700', specialty: 'Golden Touch Baker', badges: ['🏆', '💛'] },
  { name: 'Lance', emoji: '🧑‍🍳', color: 'from-purple-600 to-purple-800', specialty: 'Creative Twist Expert', badges: ['🎨', '💜'] },
  { name: 'Misty', emoji: '👩‍🍳', color: 'from-green-400 to-green-600', specialty: 'Flavor Alchemist', badges: ['🔮', '💚'] },
  { name: 'Crystal', emoji: '🧑‍🍳', color: 'from-yellow-500 to-yellow-700', specialty: 'Decoration Diva', badges: ['💎', '✨'] },
  { name: 'Lori', emoji: '👩‍🍳', color: 'from-purple-400 to-purple-600', specialty: 'Family Recipe Keeper', badges: ['❤️', '👑'] },
]

export default function ParticipantCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrentIndex((prev) => (prev + 1) % participants.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const goToPrev = () => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + participants.length) % participants.length)
  }

  const goToNext = () => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % participants.length)
  }

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
  }

  return (
    <section id="bakers" className="relative py-24 bg-mardi-black overflow-hidden">
      <div className="absolute inset-0 bg-mardi-pattern opacity-30" />
      
      <div className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <Sparkles className="w-6 h-6 text-mardi-gold" />
            <span className="font-script text-2xl text-mardi-gold">Meet Our</span>
          </motion.div>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
            <span className="gold-shimmer-text">Fantastic</span> Bakers
          </h2>
          <p className="font-body text-white/60 max-w-2xl mx-auto">
            Seven legendary bakers ready to compete for the coveted King Cake crown!
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="flex justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.02, rotate: 1 }}
                  className="relative w-full max-w-md"
                >
                  <div className={`relative bg-gradient-to-br ${participants[currentIndex].color} rounded-3xl p-1`}>
                    <div className="bg-mardi-black rounded-3xl p-8 text-center">
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="relative inline-block mb-6"
                      >
                        <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-mardi-purple/30 to-mardi-green/30 flex items-center justify-center">
                          <span className="text-6xl">{participants[currentIndex].emoji}</span>
                        </div>
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                          className="absolute -top-2 -right-2"
                        >
                          👑
                        </motion.div>
                      </motion.div>

                      <motion.h3
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="font-display text-4xl text-white mb-2"
                      >
                        {participants[currentIndex].name}
                      </motion.h3>

                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="font-body text-white/70 mb-4"
                      >
                        {participants[currentIndex].specialty}
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 }}
                        className="flex justify-center gap-2"
                      >
                        {participants[currentIndex].badges.map((badge, i) => (
                          <motion.span
                            key={i}
                            animate={{ y: [0, -5, 0] }}
                            transition={{ delay: 0.6 + i * 0.1, duration: 1.5, repeat: Infinity }}
                            className="text-2xl"
                          >
                            {badge}
                          </motion.span>
                        ))}
                      </motion.div>

                      <div className="absolute top-4 left-4 flex gap-1">
                        {[...Array(3)].map((_, i) => (
                          <motion.div
                            key={i}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ delay: i * 0.2, duration: 1, repeat: Infinity }}
                          >
                            ✨
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={goToPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 w-12 h-12 rounded-full bg-mardi-purple/20 border border-mardi-purple/40 flex items-center justify-center text-mardi-purple-light hover:bg-mardi-purple/40 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={goToNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 w-12 h-12 rounded-full bg-mardi-green/20 border border-mardi-green/40 flex items-center justify-center text-mardi-green-light hover:bg-mardi-green/40 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </motion.button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {participants.map((_, i) => (
            <motion.button
              key={i}
              onClick={() => {
                setDirection(i > currentIndex ? 1 : -1)
                setCurrentIndex(i)
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
              className={`w-3 h-3 rounded-full transition-all ${
                i === currentIndex
                  ? 'bg-mardi-gold w-8'
                  : 'bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4"
        >
          {participants.map((p, i) => (
            <motion.button
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => {
                setDirection(i > currentIndex ? 1 : -1)
                setCurrentIndex(i)
              }}
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={`p-4 rounded-2xl bg-mardi-black-light border border-white/5 hover:border-mardi-gold/30 transition-all ${
                i === currentIndex ? 'ring-2 ring-mardi-gold' : ''
              }`}
            >
              <div className="text-3xl mb-2">{p.emoji}</div>
              <div className="font-body text-sm text-white">{p.name}</div>
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
