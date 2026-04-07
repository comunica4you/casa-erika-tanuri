import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { trpc } from "@/lib/trpc";
import { CheckCircle2, Download, Heart, Shield, Star } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function EbookLanding() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const createLead = trpc.leads.create.useMutation({
    onSuccess: (data) => {
      if (data.alreadyExists) {
        toast.info("Você já baixou o e-book! Verifique seu email.");
      } else {
        toast.success("Cadastro realizado com sucesso!");
      }
      setSubmitted(true);
      // Trigger download
      window.open("https://drive.google.com/uc?export=download&id=1bUg6kLee52dTprVQbdGSglo7JmFMMHQR", "_blank");
    },
    onError: (error) => {
      toast.error("Erro ao processar cadastro: " + error.message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createLead.mutate({
      ...formData,
      source: "ebook",
    });
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full text-center p-12 shadow-2xl">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Tudo Pronto! 🎉
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Seu e-book está sendo baixado automaticamente. Se o download não iniciar, clique no botão abaixo.
            </p>
            <a href="https://drive.google.com/uc?export=download&id=1bUg6kLee52dTprVQbdGSglo7JmFMMHQR" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="mb-6">
                <Download className="mr-2 w-5 h-5" />
                Baixar E-book Novamente
              </Button>
            </a>
            <div className="bg-accent/50 p-6 rounded-xl">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Próximo passo:</strong> Leia o material com atenção e, quando estiver pronta, agende uma avaliação especializada para receber orientações personalizadas.
              </p>
              <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="mt-4">
                  Agendar Avaliação via WhatsApp
                </Button>
              </a>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 via-background to-secondary/10">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/40 text-secondary-foreground font-bold text-sm">
                <Star className="w-4 h-4 fill-secondary-foreground" />
                <span>MATERIAL GRATUITO</span>
              </div>

              <h1 className="text-4xl md:text-5xl font-display font-bold leading-tight text-foreground">
                Guia Essencial para Mães:
                <br />
                <span className="text-primary">
                  Como Entender e Estimular a Visão do Seu Filho em Casa
                </span>
              </h1>

              <p className="text-xl text-muted-foreground leading-relaxed">
                Descubra passos práticos para apoiar o desenvolvimento visual do seu filho mesmo antes da avaliação clínica.
              </p>

              <div className="space-y-3">
                {[
                  "Atividades simples para estimular a visão funcional",
                  "Como interpretar observações comuns em casa",
                  "Rotina mais segura e confiante para a família",
                  "Preparação emocional e prática para a consulta",
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* Social Proof */}
              <div className="pt-4 flex items-center gap-4 text-sm">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-background bg-muted flex items-center justify-center overflow-hidden"
                    >
                      <img
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 456}`}
                        alt="Avatar"
                      />
                    </div>
                  ))}
                </div>
                <p className="text-muted-foreground">
                  <span className="font-bold text-foreground">+500 famílias</span> já baixaram
                </p>
              </div>
            </div>

            {/* Right Column - Form */}
            <Card className="shadow-2xl border-2 border-primary/20">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    Baixe Grátis Agora! 📥
                  </h3>
                  <p className="text-muted-foreground">
                    Preencha os dados abaixo para receber o e-book
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nome Completo *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      required
                      className="h-12"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp (opcional)</Label>
                    <Input
                      id="whatsapp"
                      type="tel"
                      placeholder="(62) 99999-9999"
                      value={formData.whatsapp}
                      onChange={(e) =>
                        setFormData({ ...formData, whatsapp: e.target.value })
                      }
                      className="h-12"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-14 text-lg font-bold"
                    disabled={createLead.isPending}
                  >
                    {createLead.isPending ? (
                      "Processando..."
                    ) : (
                      <>
                        <Download className="mr-2 w-5 h-5" />
                        Quero meu guia agora!
                      </>
                    )}
                  </Button>

                  <p className="text-xs text-center text-muted-foreground">
                    Ao preencher o formulário, você concorda em receber conteúdos educativos sobre desenvolvimento visual infantil.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What's Inside Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              O que você vai encontrar no e-book
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: "📋",
                  title: "10 Atividades Práticas",
                  desc: "Passo a passo detalhado para estimular a visão em casa",
                },
                {
                  icon: "🎨",
                  title: "Cartões de Alto Contraste",
                  desc: "Materiais prontos para imprimir e usar imediatamente",
                },
                {
                  icon: "🧠",
                  title: "Entendendo o Diagnóstico",
                  desc: "Explicações claras sobre Baixa Visão, CVI e outros",
                },
                {
                  icon: "🏠",
                  title: "Dicas de Ambiente",
                  desc: "Como adaptar a casa para maior segurança e autonomia",
                },
              ].map((item, i) => (
                <Card key={i} className="border-l-4 border-l-primary hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-3">{item.icon}</div>
                    <h3 className="text-lg font-bold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="bg-accent/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8 text-center">
                <Shield className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Promessa Real e Ética
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Este material oferece informações educativas e não substitui avaliação especializada. Para orientações individualizadas, agende um atendimento.
                </p>
                <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="lg" className="mt-6">
                    Agendar Avaliação Especializada
                  </Button>
                </a>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm flex items-center justify-center gap-2 flex-wrap">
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
      </footer>
    </div>
  );
}
