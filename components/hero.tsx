"use client"

import { Button } from "@/components/ui/button"
import { Play, Download } from "lucide-react"
import { motion } from "framer-motion"

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/futuristic-battle-arena-dark-neon-blue-purple.jpg"
          alt="BattleZone Background"
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      </div>

      {/* Animated Grid Overlay */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="h-full w-full bg-[linear-gradient(to_right,#4f46e520_1px,transparent_1px),linear-gradient(to_bottom,#4f46e520_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto flex min-h-screen flex-col items-center justify-center px-4 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-block rounded-full border border-primary/50 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            Próximo Lanzamiento 2025
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6 max-w-5xl text-balance text-5xl font-bold leading-tight tracking-tight text-foreground md:text-7xl lg:text-8xl"
        >
          Entra a la batalla.{" "}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Conquista la zona.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-10 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
        >
          El nuevo shooter multiplataforma que redefine la acción. Combates intensos, gráficos de última generación y
          una experiencia inmersiva sin precedentes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col gap-4 sm:flex-row"
        >
          <Button size="lg" className="group bg-primary text-lg text-primary-foreground hover:bg-primary/90">
            <Download className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
            Descargar para PC
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="group border-primary/50 text-lg text-foreground hover:bg-primary/10 bg-transparent"
          >
            <Play className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
            Ver Trailer
          </Button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 grid grid-cols-3 gap-8 md:gap-16"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-primary md:text-4xl">100K+</span>
            <span className="mt-1 text-sm text-muted-foreground">Jugadores</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-primary md:text-4xl">50+</span>
            <span className="mt-1 text-sm text-muted-foreground">Mapas</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-primary md:text-4xl">24/7</span>
            <span className="mt-1 text-sm text-muted-foreground">Servidores</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}
