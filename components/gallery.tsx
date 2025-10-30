"use client"

import { motion } from "framer-motion"

const images = [
  {
    src: "/futuristic-shooter-gameplay-neon-city.jpg",
    alt: "Gameplay 1",
  },
  {
    src: "/battle-arena-combat-scene-explosions.jpg",
    alt: "Gameplay 2",
  },
  {
    src: "/character-customization-weapons-armor.jpg",
    alt: "Gameplay 3",
  },
  {
    src: "/multiplayer-team-battle-action.jpg",
    alt: "Gameplay 4",
  },
  {
    src: "/futuristic-map-environment-sci-fi.jpg",
    alt: "Gameplay 5",
  },
  {
    src: "/victory-screen-rewards-celebration.jpg",
    alt: "Gameplay 6",
  },
]

export function Gallery() {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Galería de Gameplay
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Explora capturas de pantalla del juego y descubre los impresionantes entornos y mecánicas.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-video overflow-hidden rounded-lg border border-border/50"
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
