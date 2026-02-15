'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Crown, PartyPopper, Sparkles, Star, Heart, Music } from 'lucide-react'

const winners = [
  { name: 'Christy', title: 'Golden Spatula', emoji: '🏆', color: 'from-yellow-500 to-amber-600' },
  { name: 'Leslie', title: 'Most Creative', emoji: '🎨', color: 'from-green-500 to-emerald-600' },
  { name: 'Steven', title: 'People\'s Choice', emoji: '❤️', color: 'from-purple-500 to-violet-600' },
  { name: 'Lance', title: 'Best Decoration', emoji: '✨', color: 'from-pink-500 to-rose-600' },
  { name: 'Misty', title: 'Most Delicious', emoji: '😋', color: 'from-orange-500 to-red-500' },
  { name: 'Crystal', title: 'Tradition Keeper', emoji: '👑', color: 'from-indigo-500 to-purple-600' },
  { name: 'Lori', title: 'Crowd Favorite', emoji: '🌟', color: 'from-cyan-500 to-blue-600' },
]

const confettiPieces = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  emoji: ['🎉', '🎊', '✨', '👑', '💜', '💚', '💛', '⭐', '🎈'][i % 9],
  delay: Math.random() * 5,
  left: `${Math.random() * 100}%`,
}))

export default function Winners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="winners" className="relative py-24 bg-mardi-black overflow-hidden">
      {confettiPieces.map((piece) => (
        <motion.div
          key={piece.id}
          className="absolute text-2xl"
          style={{ left: piece.left }}
          initial={{ y: -100, opacity: 0, rotate: 0 }}
          animate={{
            y: ['-10%', '110%'],
            opacity: [0, 1, 1, 0],
            rotate: [0, 360, 720],
          }}
          transition={{
            duration: 8,
            delay: piece.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          {piece.emoji}
        </motion.div>
      ))}

      <div ref={ref} className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <motion.div
            animate={{ 
              rotate: [0, -10, 10, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <Crown className="w-12 h-12 text-mardi-gold" />
            <span className="font-script text-3xl text-mardi-gold">Drumroll Please...</span>
            <Crown className="w-12 h-12 text-mardi-gold" />
          </motion.div>

          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl text-white mb-6">
            <span className="gold-shimmer-text">Everyone</span> Wins!
          </h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-mardi-purple via-mardi-green to-mardi-gold rounded-full"
          >
            <PartyPopper className="w-6 h-6 text-white animate-bounce" />
            <span className="font-display text-xl text-white">
              Everyone&apos;s Invited!
            </span>
            <PartyPopper className="w-6 h-6 text-white animate-bounce" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-2xl md:text-3xl text-white/80 max-w-3xl mx-auto">
            Because in this competition, the real prize is{' '}
            <span className="text-mardi-gold font-semibold">friendship</span>,{' '}
            <span className="text-mardi-purple-light font-semibold">fun</span>, and{' '}
            <span className="text-mardi-green-light font-semibold">delicious cake</span>!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {winners.map((winner, i) => (
            <WinnerCard key={winner.name} winner={winner} index={i} isInView={isInView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="text-center"
        >
          <div className="relative inline-block">
            <motion.div
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(212, 175, 55, 0.3)',
                  '0 0 40px rgba(212, 175, 55, 0.6)',
                  '0 0 20px rgba(212, 175, 55, 0.3)',
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative px-12 py-8 bg-mardi-black rounded-3xl border-2 border-mardi-gold"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="flex items-center gap-4"
              >
                <Star className="w-10 h-10 text-mardi-gold fill-mardi-gold" />
                <div>
                  <h3 className="font-display text-3xl text-white">Date Coming Soon</h3>
                  <p className="font-body text-white/60">Mark your calendars!</p>
                </div>
                <Star className="w-10 h-10 text-mardi-gold fill-mardi-gold" />
              </motion.div>
            </motion.div>

            <motion.div
              className="absolute -top-4 -right-4 text-4xl"
              animate={{ 
                rotate: [0, 15, -15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎊
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -left-4 text-4xl"
              animate={{ 
                rotate: [0, -15, 15, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              🎉
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 2 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-4">
            {['👑', '🧁', '💜', '💚', '💛', '✨', '🎉', '🎊'].map((emoji, i) => (
              <motion.span
                key={i}
                className="text-3xl"
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ 
                  duration: 2,
                  delay: i * 0.2,
                  repeat: Infinity,
                }}
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function WinnerCard({ winner, index, isInView }: { winner: typeof winners[0]; index: number; isInView: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ 
        delay: 0.6 + index * 0.1, 
        duration: 0.6,
        type: 'spring',
        stiffness: 200,
      }}
      whileHover={{ 
        scale: 1.05,
        y: -10,
        transition: { duration: 0.3 }
      }}
      className="group cursor-pointer"
    >
      <div className={`relative p-1 rounded-3xl bg-gradient-to-br ${winner.color}`}>
        <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="relative bg-mardi-black rounded-3xl p-6 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ 
              delay: 0.8 + index * 0.1, 
              type: 'spring',
              stiffness: 200,
            }}
            className="text-5xl mb-4 inline-block"
          >
            {winner.emoji}
          </motion.div>

          <motion.h3
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1 + index * 0.1 }}
            className="font-display text-2xl text-white mb-1"
          >
            {winner.name}
          </motion.h3>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1.1 + index * 0.1 }}
            className="font-body text-white/60 text-sm"
          >
            {winner.title}
          </motion.p>

          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ delay: 1.2 + index * 0.1 }}
            className="mt-3 flex justify-center gap-1"
          >
            {[...Array(3)].map((_, i) => (
              <motion.span
                key={i}
                animate={{ 
                  scale: [1, 1.3, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{ 
                  duration: 1.5, 
                  delay: 1.3 + index * 0.1 + i * 0.2,
                  repeat: Infinity,
                }}
                className="text-mardi-gold"
              >
                ✨
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
