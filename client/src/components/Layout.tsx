import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu, Phone, Instagram, Facebook, Youtube } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Sobre", href: "/sobre" },
    { label: "Serviços", href: "/servicos" },
    { label: "Blog", href: "/blog" },
    { label: "Vídeos", href: "/videos" },
    { label: "Contato", href: "/contato" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/reabilitacaovisual.erikatanuri/" },
    { icon: Facebook, href: "https://www.facebook.com/erikatanuri.fisio/" },
    { icon: Youtube, href: "https://www.youtube.com/channel/UCvfCZCZaF5VMW8Af5yvOeJA" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      {/* Top Bar */}
      <div className="bg-primary/10 py-2 text-sm text-center text-primary-foreground/90 bg-primary hidden md:block">
        <div className="container flex justify-between items-center">
          <span>Reabilitação Visual e Desenvolvimento Infantil em Goiânia</span>
          <div className="flex items-center gap-4">
            <a href="tel:+5562999999999" className="hover:underline flex items-center gap-1">
              <Phone className="w-3 h-3" /> (62) 99999-9999
            </a>
            <div className="flex gap-2">
              {socialLinks.map((social, idx) => (
                <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" className="hover:text-white/80 transition-colors">
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-20 items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 font-display font-bold text-2xl text-primary hover:opacity-90 transition-opacity">
              <span className="text-3xl">👁️</span>
              <div className="flex flex-col leading-none">
                <span className="text-foreground">Casa</span>
                <span className="text-primary">Érika Tanuri</span>
              </div>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative group",
                  location === item.href ? "text-primary font-bold" : "text-muted-foreground"
                )}>
                  {item.label}
                  <span className={cn(
                    "absolute -bottom-1 left-0 w-full h-0.5 bg-primary scale-x-0 transition-transform group-hover:scale-x-100",
                    location === item.href && "scale-x-100"
                  )} />
                </a>
              </Link>
            ))}
            <Button className="rounded-full px-6 font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:-translate-y-0.5">
              Agendar Avaliação
            </Button>
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <a 
                        className={cn(
                          "text-lg font-medium py-2 border-b border-border/50 hover:text-primary transition-colors",
                          location === item.href && "text-primary font-bold"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                    </Link>
                  ))}
                  <Button className="mt-4 w-full rounded-full font-bold">
                    Agendar Avaliação
                  </Button>
                  
                  <div className="flex gap-4 mt-8 justify-center">
                    {socialLinks.map((social, idx) => (
                      <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" className="p-2 bg-muted rounded-full hover:bg-primary hover:text-white transition-colors">
                        <social.icon className="w-5 h-5" />
                      </a>
                    ))}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-muted/30 border-t pt-16 pb-8">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
              <div className="font-display font-bold text-xl flex items-center gap-2">
                <span>👁️</span> Casa Érika Tanuri
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Reabilitação visual e desenvolvimento infantil com acolhimento, ciência e amor. Um espaço onde cada criança é respeitada em seu tempo.
              </p>
              <div className="flex gap-2">
                {socialLinks.map((social, idx) => (
                  <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" className="p-2 bg-background border rounded-full hover:border-primary hover:text-primary transition-colors">
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-foreground">Serviços</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/servicos"><a className="hover:text-primary">Reabilitação Visual</a></Link></li>
                <li><Link href="/servicos"><a className="hover:text-primary">Estimulação Precoce</a></Link></li>
                <li><Link href="/servicos"><a className="hover:text-primary">Terapia Ocupacional</a></Link></li>
                <li><Link href="/servicos"><a className="hover:text-primary">Neuropsicopedagogia</a></Link></li>
                <li><Link href="/servicos"><a className="hover:text-primary">Integração Sensorial</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-foreground">Links Rápidos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/sobre"><a className="hover:text-primary">Sobre a Érika</a></Link></li>
                <li><Link href="/blog"><a className="hover:text-primary">Blog Educativo</a></Link></li>
                <li><Link href="/videos"><a className="hover:text-primary">Galeria de Vídeos</a></Link></li>
                <li><Link href="/ebook"><a className="hover:text-primary">Baixar E-book</a></Link></li>
                <li><Link href="/contato"><a className="hover:text-primary">Agendar Visita</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4 text-foreground">Contato</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="mt-1">📍</span>
                  <span>Rua J-03, Qd. 14, Lt. 16<br/>Setor Jaó, Goiânia – GO</span>
                </li>
                <li className="flex items-center gap-2">
                  <span>📞</span>
                  <a href="tel:+5562999999999" className="hover:text-primary">(62) 99999-9999</a>
                </li>
                <li className="flex items-center gap-2">
                  <span>✉️</span>
                  <a href="mailto:contato@erikatanuri.com.br" className="hover:text-primary">contato@erikatanuri.com.br</a>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1">🕒</span>
                  <span>Seg-Qui: 08h às 18h<br/>Sex: 08h às 17h</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t pt-8 text-center text-xs text-muted-foreground">
            <p>&copy; 2026 Casa Érika Tanuri. Todos os direitos reservados.</p>
            <p className="mt-2">Desenvolvido com ❤️ e Acessibilidade.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/5562999999999" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform animate-bounce-slow"
        aria-label="Fale conosco no WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="fill-white stroke-none">
          <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.07 0C5.537 0 .181 5.37.175 11.964a11.838 11.838 0 001.583 6.137l-1.721 6.29 6.42-1.705a11.77 11.77 0 006.157 1.763h.002c6.532 0 11.889-5.369 11.896-11.965a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
}
