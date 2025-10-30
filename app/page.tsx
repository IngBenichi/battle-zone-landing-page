import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Trailer } from "@/components/trailer"
import { Gallery } from "@/components/gallery"
import { Community } from "@/components/community"
import { Download } from "@/components/download"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Trailer />
      <Gallery />
      <Community />
      <Download />
      <Footer />
    </main>
  )
}
