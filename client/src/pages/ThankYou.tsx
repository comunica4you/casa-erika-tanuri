import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Download, Users, AlertCircle } from "lucide-react";
import { useEffect } from "react";

export default function ThankYou() {
  useEffect(() => {
    document.title = "Obrigada! | Casa Érika Tanuri";
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 via-background to-secondary/10 flex items-center justify-center p-4 py-12">
      <div className="max-w-3xl w-full space-y-8">
        {/* Main Thank You Card */}
        <Card className="text-center p-8 md:p-12 shadow-2xl border-2 border-primary/20">
          <div className="mb-8">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-primary fill-primary" />
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              💛 Obrigada por confiar em nós
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed mb-6 max-w-2xl mx-auto">
              Você acaba de dar um passo importante para entender melhor o desenvolvimento visual do seu filho.
            </p>
            
            <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
              Este material foi preparado com muito cuidado para orientar, acolher e ajudar você a observar sinais importantes no dia a dia — sempre com carinho e respeito ao tempo de cada criança.
            </p>
            
            <div className="bg-accent/50 p-6 rounded-xl mb-6">
              <p className="text-sm font-medium text-foreground mb-3">
                👉 Clique abaixo para baixar seu e-book:
              </p>
              <p className="text-lg font-bold text-primary mb-4">
                📘 Desvendando o Mundo com Novos Olhos
              </p>
              <a href="https://drive.google.com/uc?export=download&id=1bUg6kLee52dTprVQbdGSglo7JmFMMHQR" target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button size="lg" className="rounded-full px-8 text-lg h-14 bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                  <Download className="mr-3 w-6 h-6" />
                  Baixar agora
                </Button>
              </a>
            </div>
          </div>
        </Card>

        {/* Support Group Invitation */}
        <Card className="p-8 md:p-10 shadow-xl border-2 border-secondary/30 bg-gradient-to-br from-secondary/5 to-background">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-secondary" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              Você não está sozinha 💬
            </h2>
          </div>
          
          <p className="text-base text-muted-foreground leading-relaxed mb-6 text-center max-w-xl mx-auto">
            Criamos um <strong className="text-foreground">Grupo de Apoio para Mães</strong> que estão vivendo desafios semelhantes.
          </p>
          
          <div className="bg-background/80 p-6 rounded-xl mb-6">
            <p className="text-sm font-medium text-foreground mb-3">
              Esse espaço é para:
            </p>
            <ul className="space-y-2 text-left max-w-md mx-auto">
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-primary font-bold">✓</span>
                <span>Troca de experiências</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-primary font-bold">✓</span>
                <span>Orientações gerais</span>
              </li>
              <li className="flex items-start gap-2 text-muted-foreground">
                <span className="text-primary font-bold">✓</span>
                <span>Acolhimento emocional</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 rounded-r-lg mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-yellow-800">
                <strong>Importante:</strong> O grupo não substitui avaliação profissional e não realizamos análises individuais de casos.
              </p>
            </div>
          </div>
          
          <div className="text-center">
            <p className="text-sm font-medium text-foreground mb-4">
              👉 Clique aqui para entrar no grupo
            </p>
            <a href="https://chat.whatsapp.com/LINK_DO_GRUPO" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="rounded-full px-8 text-lg h-14 bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                <Users className="mr-3 w-6 h-6" />
                Entrar no grupo
              </Button>
            </a>
          </div>
        </Card>

        {/* Back to Home */}
        <div className="text-center">
          <a href="/" className="inline-block">
            <Button variant="outline" size="lg" className="rounded-full px-8">
              Voltar para o Site
            </Button>
          </a>
        </div>

        {/* Footer Message */}
        <div className="text-center text-sm text-muted-foreground pt-4">
          <p className="flex items-center justify-center gap-2 flex-wrap">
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
