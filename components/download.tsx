"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"

const platforms = [
  {
    name: "Windows",
    icon: (
      <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801" />
      </svg>
    ),
  },
  {
    name: "Android",
    icon: (
      <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.523 15.341c-.759 0-1.379-.62-1.379-1.379s.62-1.379 1.379-1.379 1.379.62 1.379 1.379-.62 1.379-1.379 1.379zm-11.046 0c-.759 0-1.379-.62-1.379-1.379s.62-1.379 1.379-1.379 1.379.62 1.379 1.379-.62 1.379-1.379 1.379zm11.209-7.45l1.551-2.687a.375.375 0 0 0-.65-.375l-1.562 2.706c-1.401-.615-2.977-.959-4.646-.959-1.669 0-3.245.344-4.646.959L6.171 4.829a.375.375 0 1 0-.65.375l1.551 2.687C3.775 9.851 1.5 13.256 1.5 17.25h21c0-3.994-2.275-7.399-5.572-9.359z" />
      </svg>
    ),
  },
  {
    name: "iOS",
    icon: (
      <svg className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
      </svg>
    ),
  },
]

export function Download() {
  return (
    <section id="descarga" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h2 className="mb-4 text-balance text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Disponible Próximamente
          </h2>
          <p className="mb-12 text-pretty text-lg leading-relaxed text-muted-foreground">
            BattleZone estará disponible en todas las plataformas principales. Regístrate ahora para acceso anticipado.
          </p>

          <div className="mb-12 grid gap-6 md:grid-cols-3">
            {platforms.map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="group cursor-pointer border-border/50 bg-card/50 p-8 backdrop-blur-sm transition-all hover:border-primary hover:bg-card/80">
                  <div className="mb-4 flex justify-center text-muted-foreground transition-colors group-hover:text-primary">
                    {platform.icon}
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground">{platform.name}</h3>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col gap-4 sm:flex-row sm:justify-center"
          >
            <Button size="lg" className="bg-primary text-lg text-primary-foreground hover:bg-primary/90">
              Registrarse para Beta
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary/50 text-lg text-foreground hover:bg-primary/10 bg-transparent"
            >
              Notificarme al Lanzamiento
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
