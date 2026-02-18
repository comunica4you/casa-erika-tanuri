import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ArrowRight, 
  CheckCircle2, 
  Heart,
  Eye,
  Brain,
  Award,
  Users,
  Target
} from "lucide-react";
import { Link } from "wouter";

export default function Sobre() {
  useEffect(() => {
    document.title = "Sobre a Casa Érika Tanuri - Reabilitação Visual";
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* HERO SECTION */}
      <section className="relative pt-20 pb-16 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-primary font-bold tracking-wider uppercase text-sm">Nossa História</span>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground mt-4 mb-6">
              Sobre a Casa Érika Tanuri
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Mais de 25 anos dedicados a transformar vidas através da reabilitação visual e desenvolvimento infantil integrado.
            </p>
          </div>
        </div>
      </section>

      {/* MISSÃO E VALORES */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-12">
              Nossa Missão e Valores
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              <Card className="border-none shadow-lg bg-primary/5">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Missão</h3>
                  <p className="text-muted-foreground">
                    Levar desenvolvimento e alívio aos pacientes e seus pais. Focados no presente, sem tirar os olhos do futuro.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-secondary/5">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Eye className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Visão</h3>
                  <p className="text-muted-foreground">
                    Ser referência em reabilitação visual infantil, reconhecida pela excelência técnica e acolhimento humanizado.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-none shadow-lg bg-primary/5">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Valores</h3>
                  <p className="text-muted-foreground">
                    Empatia, excelência profissional, respeito à individualidade e compromisso com resultados reais.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="bg-gradient-to-r from-primary/10 to-secondary/10 p-8 md:p-12 rounded-3xl">
              <p className="text-lg text-foreground leading-relaxed text-center italic">
                "Na Casa de Desenvolver, unimos reabilitação visual especializada e desenvolvimento infantil integrado. Levamos desenvolvimento e alívio aos pais, para que sintam confiança e esperança no futuro de seus filhos."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* METODOLOGIA */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-6">
              Metodologia Érika Tanuri
            </h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
              Nossa abordagem integrada combina avaliação detalhada, diagnóstico funcional e plano terapêutico personalizado.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              {[
                {
                  icon: Users,
                  title: "Acolhimento Inicial",
                  desc: "Escutamos a história completa da família antes de qualquer avaliação técnica."
                },
                {
                  icon: Brain,
                  title: "Avaliação Integrada",
                  desc: "Analisamos visão, corpo, linguagem e comportamento de forma holística."
                },
                {
                  icon: Target,
                  title: "Diagnóstico Funcional",
                  desc: "Identificamos o que reabilitar, tratar e prevenir com base em evidências."
                },
                {
                  icon: CheckCircle2,
                  title: "Plano Terapêutico",
                  desc: "Definimos metas claras, frequência ideal e direção do tratamento."
                }
              ].map((item, index) => (
                <Card key={index} className="border-none shadow-md hover:shadow-lg transition-all">
                  <CardContent className="p-6 flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="bg-secondary/20 p-6 rounded-2xl border border-secondary/30 text-center">
              <p className="font-medium text-foreground text-lg">
                Você sai da avaliação entendendo exatamente o que seu filho precisa.
                <br/>
                <span className="font-bold text-primary">É assim que começamos um tratamento seguro!</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DRA. ÉRIKA */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-12">
              Dra. Érika Tanuri
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
              <div className="relative">
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/30 rounded-full blur-2xl"></div>
                <img 
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663032417731/ICauWqccVgwiAzKG.png" 
                  alt="Dra. Érika Tanuri" 
                  className="rounded-[2rem] shadow-2xl w-full h-auto object-cover relative z-10 aspect-[3/4]"
                />
                <div className="absolute -bottom-10 -right-10 w-full h-full border-4 border-primary/20 rounded-[2rem] -z-0 transform translate-x-4 translate-y-4"></div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <p className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Nossa Especialista</p>
                  <h3 className="text-2xl font-bold text-foreground mb-1">
                    Dra. Érika Tanuri
                  </h3>
                  <p className="text-primary text-lg">CREFITO 19-36518F</p>
                </div>
                
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Fisioterapeuta graduada há mais de 25 anos, com vasta experiência em <strong>Ortóptica e Ciências da Visão</strong>. Dedica sua carreira a transformar a vida de crianças e adultos com baixa visão.
                </p>
                
                <div className="bg-white/50 p-6 rounded-[2rem] border border-primary/10">
                  <h4 className="font-bold text-foreground mb-3">Formação e Especializações:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>Ortóptica e Ciências da Visão (Celso Lisboa)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>Ludoterapia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>A Criança com Baixa Visão e Deficiência Múltipla (Perkins School, EUA)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>Distúrbios de Aprendizagem Relacionados à Visão / Síndrome de Irlen</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>Orientação e Mobilidade, Treino de Adaptação de Auxílios Ópticos</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>Métodos ABA, PECS e Programa Hanen</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                      <span>Neuromodulação TDCs</span>
                    </li>
                  </ul>
                </div>

                <blockquote className="border-l-4 border-primary pl-4 italic text-primary font-medium text-lg">
                  "Minha missão é levar desenvolvimento e alívio aos pacientes e seus pais. Focados no presente, sem tirar os olhos do futuro."
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-gradient-to-b from-primary/10 to-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Pronto para Começar?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Agende uma avaliação e descubra como podemos ajudar seu filho a desvendar o mundo com novos olhos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://wa.me/5562999884398" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full px-8 text-lg h-14 shadow-xl">
                  Agendar Avaliação
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </a>
              <Link href="/servicos">
                <Button variant="outline" size="lg" className="rounded-full px-8 text-lg h-14 border-2">
                  Conhecer Serviços
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
