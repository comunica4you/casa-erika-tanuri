import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Heart, Instagram, Facebook, Youtube, Phone, Calendar } from "lucide-react";
import { useEffect } from "react";

export default function ThankYou() {
  useEffect(() => {
    document.title = "Obrigado! | Casa Érika Tanuri";
  }, []);

  const socialLinks = [
    { 
      icon: Instagram, 
      href: "https://www.instagram.com/reabilitacaovisual.erikatanuri/",
      label: "Instagram",
      color: "hover:bg-pink-500"
    },
    { 
      icon: Facebook, 
      href: "https://www.facebook.com/erikatanuri.fisio/",
      label: "Facebook",
      color: "hover:bg-blue-600"
    },
    { 
      icon: Youtube, 
      href: "https://www.youtube.com/channel/UCvfCZCZaF5VMW8Af5yvOeJA",
      label: "YouTube",
      color: "hover:bg-red-600"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        {/* Success Message */}
        <Card className="text-center p-12 shadow-2xl border-2 border-primary/20">
          <div className="mb-6">
            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce">
              <CheckCircle2 className="w-16 h-16 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Mensagem Enviada com Sucesso! 🎉
            </h1>
            <p className="text-xl text-muted-foreground mb-2">
              Obrigada por entrar em contato conosco!
            </p>
            <p className="text-lg text-muted-foreground">
              Recebemos sua mensagem e retornaremos o mais breve possível.
            </p>
          </div>

          <div className="bg-accent/50 p-6 rounded-xl mb-6">
            <p className="text-sm text-muted-foreground mb-4">
              <strong className="text-foreground">Tempo de resposta:</strong> Geralmente respondemos em até 24 horas úteis.
            </p>
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">Urgência?</strong> Entre em contato diretamente pelo WhatsApp para atendimento mais rápido.
            </p>
          </div>

          <a href="/" className="inline-block">
            <Button size="lg" className="mb-4">
              Voltar para o Site
            </Button>
          </a>
        </Card>

        {/* Next Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* WhatsApp Card */}
          <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-green-500">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Precisa de Atendimento Rápido?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Fale conosco diretamente pelo WhatsApp e tire suas dúvidas em tempo real.
                  </p>
                  <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-[#25D366] hover:bg-[#20BA5A]">
                      Chamar no WhatsApp
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Video Card */}
          <Card className="hover:shadow-lg transition-shadow border-l-4 border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <Youtube className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-foreground mb-2">
                    Conheça Nossa Casa
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Assista ao vídeo institucional e veja como trabalhamos.
                  </p>
                  <a href="/#sobre">
                    <Button variant="outline" className="w-full">
                      Assistir Vídeo
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Social Media */}
        <Card className="bg-accent/30">
          <CardContent className="p-8 text-center">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Acompanhe Nosso Trabalho nas Redes Sociais
            </h3>
            <p className="text-muted-foreground mb-6">
              Compartilhamos dicas, histórias inspiradoras e conteúdo educativo sobre desenvolvimento visual infantil
            </p>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-4 bg-background border-2 border-border rounded-full hover:border-primary transition-all hover:scale-110 ${social.color} hover:text-white group`}
                  aria-label={social.label}
                >
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Footer Message */}
        <div className="text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-2">
            Desenvolvido com
            <Heart className="w-4 h-4 fill-red-500 text-red-500" />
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
    </div>
  );
}
