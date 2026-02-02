import { useAuth } from "@/_core/hooks/useAuth";
import { NotificationCenter } from "@/components/NotificationCenter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { AlertCircle, CheckCircle2, Info, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function NotificationDemo() {
  const { user } = useAuth();
  const utils = trpc.useUtils();

  const createNotification = trpc.notifications.create.useMutation({
    onSuccess: () => {
      utils.notifications.list.invalidate();
      utils.notifications.unreadCount.invalidate();
      toast.success("Notificação criada com sucesso!");
    },
    onError: (error) => {
      toast.error("Erro ao criar notificação: " + error.message);
    },
  });

  const handleCreateNotification = (type: "info" | "success" | "warning" | "error") => {
    if (!user) {
      toast.error("Você precisa estar logado para criar notificações");
      return;
    }

    const messages = {
      info: {
        title: "Informação",
        message: "Esta é uma notificação informativa de exemplo.",
      },
      success: {
        title: "Sucesso!",
        message: "Operação realizada com sucesso.",
      },
      warning: {
        title: "Atenção",
        message: "Esta é uma notificação de aviso importante.",
      },
      error: {
        title: "Erro",
        message: "Ocorreu um erro ao processar sua solicitação.",
      },
    };

    createNotification.mutate({
      userId: user.id,
      title: messages[type].title,
      message: messages[type].message,
      type,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-primary">Sistema de Notificações</h1>
          </div>
          <div className="flex items-center gap-4">
            <NotificationCenter />
            {user && (
              <div className="text-sm text-muted-foreground">
                Olá, <span className="font-semibold text-foreground">{user.name}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Intro */}
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-bold text-foreground">
              Sistema de Notificações Personalizadas
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Agora o site possui um sistema completo de notificações em tempo real. 
              Teste criando notificações de diferentes tipos abaixo.
            </p>
          </div>

          {/* Demo Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-500" />
                  Notificação Informativa
                </CardTitle>
                <CardDescription>
                  Para comunicados gerais e informações úteis
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleCreateNotification("info")}
                  disabled={createNotification.isPending}
                  className="w-full bg-blue-500 hover:bg-blue-600"
                >
                  Criar Notificação Info
                </Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-500" />
                  Notificação de Sucesso
                </CardTitle>
                <CardDescription>
                  Para confirmar ações bem-sucedidas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleCreateNotification("success")}
                  disabled={createNotification.isPending}
                  className="w-full bg-green-500 hover:bg-green-600"
                >
                  Criar Notificação Sucesso
                </Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-yellow-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-yellow-500" />
                  Notificação de Aviso
                </CardTitle>
                <CardDescription>
                  Para alertas e avisos importantes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleCreateNotification("warning")}
                  disabled={createNotification.isPending}
                  className="w-full bg-yellow-500 hover:bg-yellow-600"
                >
                  Criar Notificação Aviso
                </Button>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-red-500 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <XCircle className="w-5 h-5 text-red-500" />
                  Notificação de Erro
                </CardTitle>
                <CardDescription>
                  Para reportar erros e problemas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  onClick={() => handleCreateNotification("error")}
                  disabled={createNotification.isPending}
                  className="w-full bg-red-500 hover:bg-red-600"
                >
                  Criar Notificação Erro
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <Card>
            <CardHeader>
              <CardTitle>Recursos do Sistema</CardTitle>
              <CardDescription>
                O que está incluído no sistema de notificações
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Notificações em tempo real</strong> - Receba atualizações instantâneas
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Contador de não lidas</strong> - Veja quantas notificações novas você tem
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Marcar como lida</strong> - Individual ou todas de uma vez
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Remover notificações</strong> - Mantenha sua caixa organizada
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Tipos personalizados</strong> - Info, Sucesso, Aviso e Erro
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Design responsivo</strong> - Funciona perfeitamente em todos os dispositivos
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Usage Example */}
          <Card className="bg-accent/50">
            <CardHeader>
              <CardTitle>Como Usar no Código</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="bg-muted p-4 rounded-lg overflow-x-auto text-sm">
                <code>{`// Criar notificação
const createNotif = trpc.notifications.create.useMutation();

createNotif.mutate({
  userId: user.id,
  title: "Bem-vindo!",
  message: "Obrigado por se cadastrar.",
  type: "success"
});

// Listar notificações
const { data } = trpc.notifications.list.useQuery();

// Contador de não lidas
const { data: count } = trpc.notifications.unreadCount.useQuery();`}</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
