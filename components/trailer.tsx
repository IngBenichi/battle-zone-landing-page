"use client"

import { motion } from "framer-motion"

export function Trailer() {
  return (
    <section id="trailer" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Mira el Trailer Oficial
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Sumérgete en la acción y descubre lo que te espera en BattleZone.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-5xl"
        >
          <div className="relative aspect-video overflow-hidden rounded-xl border border-border/50 bg-card/50 shadow-2xl">
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary bg-background/80 backdrop-blur-sm transition-transform hover:scale-110">
                <svg className="h-8 w-8 text-primary" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
            <img
              src="/epic-game-trailer-screenshot-futuristic-battle.jpg"
              alt="Trailer Preview"
              className="h-full w-full object-cover opacity-60"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
