"use client"

import { Card } from "@/components/ui/card"
import { Zap, Cpu, TrendingUp, Trophy } from "lucide-react"
import { motion } from "framer-motion"

const features = [
  {
    icon: Zap,
    title: "Batallas en Tiempo Real",
    description: "Combates multijugador intensos con hasta 100 jugadores simultáneos en mapas masivos.",
  },
  {
    icon: Cpu,
    title: "Gráficos de Última Generación",
    description: "Motor gráfico avanzado con ray tracing, iluminación dinámica y efectos visuales impresionantes.",
  },
  {
    icon: TrendingUp,
    title: "Sistema de Progresión",
    description:
      "Desbloquea armas, habilidades y personalizaciones mientras subes de nivel y dominas el campo de batalla.",
  },
  {
    icon: Trophy,
    title: "Eventos y Recompensas",
    description: "Participa en eventos semanales, torneos competitivos y gana recompensas exclusivas.",
  },
]

export function Features() {
  return (
    <section id="caracteristicas" className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Características Épicas
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Experimenta la próxima generación de shooters con tecnología de vanguardia y mecánicas innovadoras.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="group relative overflow-hidden border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all hover:border-primary/50 hover:bg-card/80">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform group-hover:scale-110">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-card-foreground">{feature.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
