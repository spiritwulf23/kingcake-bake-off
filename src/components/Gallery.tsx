'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import Image from 'next/image'

const cakes = [
  {
    id: 1,
    title: 'Traditional French Quarter',
    description: 'Classic New Orleans style with cinnamon filling',
    image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=800&q=80',
    colors: ['from-amber-600', 'to-amber-800'],
  },
  {
    id: 2,
    title: 'Purple Royalty',
    description: 'Purple glazed with cream cheese center',
    image: 'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?w=800&q=80',
    colors: ['from-purple-600', 'to-purple-800'],
  },
  {
    id: 3,
    title: 'Golden Dream',
    description: 'Gold dusted with praline pecan filling',
    image: 'https://images.unsplash.com/photo-1519340333755-56e9c1d04579?w=800&q=80',
    colors: ['from-yellow-600', 'to-yellow-800'],
  },
  {
    id: 4,
    title: 'Green Velvet',
    description: 'Matcha infused with red bean paste',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80',
    colors: ['from-green-600', 'to-green-800'],
  },
]

export default function Gallery() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])

  return (
    <section id="gallery" className="relative py-24 bg-mardi-black overflow-hidden">
      <div className="absolute inset-0 bg-mardi-pattern opacity-20" />

      <div ref={containerRef} className="relative max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="inline-flex items-center gap-2 mb-4"
          >
            <span className="text-4xl">🧁</span>
          </motion.div>
          <h2 className="font-display text-5xl md:text-7xl text-white mb-4">
            King Cake <span className="text-gradient-mardi">Gallery</span>
          </h2>
          <p className="font-body text-white/60 max-w-2xl mx-auto">
            A visual feast of royal cakes past and present
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {cakes.map((cake, i) => (
            <FrameBreakCard key={cake.id} cake={cake} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-mardi-black-light rounded-2xl border border-white/10">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl"
            >
              📸
            </motion.span>
            <p className="font-body text-white/70">
              More cake photos coming soon - submit your bakes to be featured!
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function FrameBreakCard({ cake, index }: { cake: typeof cakes[0]; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
      className="relative group"
    >
      <motion.div
        animate={isInView ? {
          borderWidth: ['0px', '3px', '4px'],
          borderRadius: ['20px', '16px', '12px'],
        } : {}}
        transition={{ duration: 1.2, delay: index * 0.15 + 0.3 }}
        className={`relative bg-gradient-to-br ${cake.colors[0]} ${cake.colors[1]} p-1`}
        style={{
          transformOrigin: index % 2 === 0 ? 'top left' : 'top right',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-mardi-gold/30 to-mardi-purple/30 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative bg-mardi-black rounded-xl overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src={cake.image}
              alt={cake.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-mardi-black via-transparent to-transparent" />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-0 left-0 right-0 p-6"
            >
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="font-display text-2xl text-white mb-1"
              >
                {cake.title}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="font-body text-white/60 text-sm"
              >
                {cake.description}
              </motion.p>
            </motion.div>
          </motion.div>

          <div className="absolute top-4 right-4 flex gap-2">
            {['✨', '👑', '💜'].map((emoji, i) => (
              <motion.span
                key={i}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.8 + i * 0.1, type: 'spring' }}
                className="text-xl"
              >
                {emoji}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute -z-10 top-4 left-4 right-4 bottom-4 border-2 border-mardi-gold/30 rounded-xl translate-x-2 translate-y-2"
      />
    </motion.div>
  )
}
