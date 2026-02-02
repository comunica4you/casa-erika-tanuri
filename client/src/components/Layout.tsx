import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Menu, Phone, Instagram, Facebook, Youtube, Linkedin, MapPin, Mail, Clock } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "wouter";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Handle smooth scroll to section
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(id);
      setIsMobileMenuOpen(false);
    }
  };

  const navItems = [
    { label: "Home", id: "home", isScroll: true },
    { label: "Sobre", id: "sobre", isScroll: true },
    { label: "Serviços", id: "servicos", isScroll: true },
    { label: "E-book", id: "/ebook", isScroll: false },
    { label: "Depoimentos", id: "depoimentos", isScroll: true },
    { label: "Contato", id: "contato", isScroll: true },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/reabilitacaovisual.erikatanuri/" },
    { icon: Facebook, href: "https://www.facebook.com/erikatanuri.fisio/" },
    
    { icon: Youtube, href: "https://www.youtube.com/channel/UCvfCZCZaF5VMW8Af5yvOeJA" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">
      {/* Top Bar */}
      <div className="bg-primary py-2 text-sm text-center text-primary-foreground hidden md:block">
        <div className="container flex justify-between items-center">
          <span className="font-medium tracking-wide">Casa de Desenvolver — Érika Tanuri (CREFITO 19-36518F)</span>
          <div className="flex items-center gap-6">
            <a href="tel:+5562999884398" className="hover:underline flex items-center gap-1 font-bold">
              <Phone className="w-3 h-3" /> (62) 99988-4398
            </a>
            <div className="flex gap-3">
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
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-24 items-center justify-between">
          <a href="#home" onClick={(e) => scrollToSection(e, "home")} className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <img src="/images/logo-icon.png" alt="Logo Ícone" className="h-12 w-auto" />
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-2xl text-foreground">Casa Érika Tanuri</span>
              <span className="text-sm text-muted-foreground tracking-widest uppercase">Reabilitação Visual</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              item.isScroll ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                  className={cn(
                    "text-sm font-bold uppercase tracking-wide transition-colors hover:text-primary relative group cursor-pointer",
                    activeSection === item.id ? "text-primary" : "text-foreground/80"
                  )}
                >
                  {item.label}
                  <span className={cn(
                    "absolute -bottom-2 left-0 w-full h-0.5 bg-primary scale-x-0 transition-transform group-hover:scale-x-100",
                    activeSection === item.id && "scale-x-100"
                  )} />
                </a>
              ) : (
                <Link key={item.id} href={item.id}>
                  <span className="text-sm font-bold uppercase tracking-wide transition-colors hover:text-primary relative group cursor-pointer text-foreground/80">
                    {item.label}
                    <span className="absolute -bottom-2 left-0 w-full h-0.5 bg-primary scale-x-0 transition-transform group-hover:scale-x-100" />
                  </span>
                </Link>
              )
            ))}
            <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
              <Button className="rounded-full px-8 font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:-translate-y-0.5 bg-primary text-primary-foreground hover:bg-primary/90">
                Agendar Avaliação
              </Button>
            </a>
          </nav>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-foreground">
                  <Menu className="h-8 w-8" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-background border-l-primary/20">
                <div className="flex justify-center mb-8 mt-4">
                  <img src="/images/logo-icon.png" alt="Logo" className="h-16 w-auto" />
                </div>
                <nav className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={cn(
                        "text-lg font-bold py-3 border-b border-border/50 hover:text-primary transition-colors text-center cursor-pointer",
                        activeSection === item.id && "text-primary"
                      )}
                      onClick={(e) => scrollToSection(e, item.id)}
                    >
                      {item.label}
                    </a>
                  ))}
                  <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button className="mt-6 w-full rounded-full font-bold h-12 text-lg">
                      Agendar Avaliação
                    </Button>
                  </a>
                  
                  <div className="flex gap-6 mt-8 justify-center">
                    {socialLinks.map((social, idx) => (
                      <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" className="p-3 bg-muted rounded-full hover:bg-primary hover:text-primary-foreground transition-colors text-foreground">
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
      <footer className="bg-muted/50 border-t pt-20 pb-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <img src="/images/logo-icon.png" alt="Logo" className="h-10 w-auto" />
                <span className="font-display font-bold text-xl text-foreground">Casa Érika Tanuri</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Missão: levar desenvolvimento e alívio aos pais. Que eles sintam confiança e esperança. Um espaço especializado no desenvolvimento visual e infantil.
              </p>
              <div className="flex gap-3">
                {socialLinks.map((social, idx) => (
                  <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" className="p-2 bg-background border rounded-full hover:border-primary hover:text-primary transition-colors text-muted-foreground">
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-6 text-foreground text-lg">Especialidades</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#servicos" onClick={(e) => scrollToSection(e, "servicos")} className="hover:text-primary transition-colors">Reabilitação Visual</a></li>
                <li><a href="#servicos" onClick={(e) => scrollToSection(e, "servicos")} className="hover:text-primary transition-colors">Estimulação Neurovisual</a></li>
                <li><a href="#servicos" onClick={(e) => scrollToSection(e, "servicos")} className="hover:text-primary transition-colors">Ortóptica</a></li>
                <li><a href="#servicos" onClick={(e) => scrollToSection(e, "servicos")} className="hover:text-primary transition-colors">Orientação e Mobilidade</a></li>
                <li><a href="#servicos" onClick={(e) => scrollToSection(e, "servicos")} className="hover:text-primary transition-colors">Terapia Ocupacional</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-6 text-foreground text-lg">Links Rápidos</h3>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li><a href="#sobre" onClick={(e) => scrollToSection(e, "sobre")} className="hover:text-primary transition-colors">Sobre a Érika</a></li>
                <li><a href="#ebook" onClick={(e) => scrollToSection(e, "ebook")} className="hover:text-primary transition-colors">E-book Gratuito</a></li>
                <li><a href="#depoimentos" onClick={(e) => scrollToSection(e, "depoimentos")} className="hover:text-primary transition-colors">Depoimentos</a></li>
                <li><a href="#contato" onClick={(e) => scrollToSection(e, "contato")} className="hover:text-primary transition-colors">Agendar Visita</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-6 text-foreground text-lg">Contato</h3>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <a href="https://share.google/MnlrivfcljP0FmxnZ" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                    Rua J-03, Nº 42, Qd. 14, Lt. 16<br/>Setor Jaó, Goiânia – GO
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <a href="tel:+5562999884398" className="hover:text-primary transition-colors">(62) 99988-4398</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <a href="mailto:contato@erikatanuri.com.br" className="hover:text-primary transition-colors">contato@erikatanuri.com.br</a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Seg-Qui: 08h às 18h<br/>Sex: 08h às 17h</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-border pt-8 text-center text-xs text-muted-foreground">
            <p>&copy; 2026 Casa Érika Tanuri. Todos os direitos reservados. CREFITO 19-36518F.</p>
            <p className="mt-2 flex items-center justify-center gap-1 flex-wrap">
              Desenvolvido com
              <span className="text-red-500">❤️</span>
              e Acessibilidade por
              <a
                href="https://www.comunica4you.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold hover:text-primary transition-colors underline"
              >
                Comunica 4 You - Marketing Médico
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/5562999884398" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform animate-bounce-slow flex items-center gap-2 group pr-6 hover:pr-4"
        aria-label="Fale conosco no WhatsApp"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="fill-white stroke-none">
          <path d="M17.498 14.382c-.301-.15-1.767-.867-2.04-.966-.273-.101-.473-.15-.673.15-.197.295-.771.964-.944 1.162-.175.195-.349.21-.646.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.07 0C5.537 0 .181 5.37.175 11.964a11.838 11.838 0 001.583 6.137l-1.721 6.29 6.42-1.705a11.77 11.77 0 006.157 1.763h.002c6.532 0 11.889-5.369 11.896-11.965a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
        <span className="font-bold hidden group-hover:inline-block transition-all duration-300">Agendar Agora</span>
      </a>
    </div>
  );
}
