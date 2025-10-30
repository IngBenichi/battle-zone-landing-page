export function Footer() {
  const footerLinks = {
    Juego: ["Características", "Mapas", "Personajes", "Armas"],
    Comunidad: ["Discord", "Foros", "Torneos", "Streamers"],
    Soporte: ["FAQ", "Contacto", "Reportar Bug", "Estado del Servidor"],
    Legal: ["Términos de Servicio", "Política de Privacidad", "EULA", "Cookies"],
  }

  return (
    <footer className="border-t border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
                <span className="text-xl font-bold text-primary-foreground">BZ</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground">BattleZone</span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              El shooter del futuro. Disponible próximamente en todas las plataformas.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="mb-4 text-sm font-semibold text-foreground">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>© 2025 BattleZone Studios. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
