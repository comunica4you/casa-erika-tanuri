import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { CheckCircle2, Download, Mail, Phone, Trash2, Users } from "lucide-react";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function AdminLeads() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();

  const { data: leads = [], refetch } = trpc.leads.list.useQuery();
  const { data: leadsCount = 0 } = trpc.leads.count.useQuery();
  const { data: uncontactedCount = 0 } = trpc.leads.uncontactedCount.useQuery();

  const markAsContacted = trpc.leads.markAsContacted.useMutation({
    onSuccess: () => {
      toast.success("Lead marcado como contatado!");
      refetch();
    },
    onError: (error) => {
      toast.error("Erro ao marcar lead: " + error.message);
    },
  });

  const deleteLead = trpc.leads.delete.useMutation({
    onSuccess: () => {
      toast.success("Lead removido!");
      refetch();
    },
    onError: (error) => {
      toast.error("Erro ao remover lead: " + error.message);
    },
  });

  useEffect(() => {
    if (!loading && (!user || user.role !== "admin")) {
      setLocation("/");
    }
  }, [user, loading, setLocation]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== "admin") {
    return null;
  }

  const exportToCSV = () => {
    const headers = ["Nome", "Email", "WhatsApp", "Origem", "Contatado", "Data"];
    const rows = leads.map((lead) => [
      lead.name,
      lead.email,
      lead.whatsapp || "",
      lead.source,
      lead.contacted ? "Sim" : "Não",
      new Date(lead.createdAt).toLocaleString("pt-BR"),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((row) => row.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `leads-${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="outline" onClick={() => setLocation("/admin")}>
              ← Voltar
            </Button>
            <h1 className="text-xl font-bold text-primary">Leads do E-book</h1>
          </div>
          <Button onClick={exportToCSV} variant="outline">
            <Download className="mr-2 w-4 h-4" />
            Exportar CSV
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total de Leads</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{leadsCount}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  Pessoas interessadas no e-book
                </p>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-yellow-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Aguardando Contato</CardTitle>
                <Phone className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{uncontactedCount}</div>
                <p className="text-xs text-muted-foreground mt-1">Leads não contatados</p>
              </CardContent>
            </Card>
          </div>

          {/* Leads Table */}
          <Card>
            <CardHeader>
              <CardTitle>Lista de Leads</CardTitle>
              <CardDescription>
                Pessoas que baixaram o e-book e deixaram seus contatos
              </CardDescription>
            </CardHeader>
            <CardContent>
              {leads.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium text-foreground mb-2">
                    Nenhum lead ainda
                  </p>
                  <p className="text-muted-foreground">
                    Os leads que baixarem o e-book aparecerão aqui
                  </p>
                </div>
              ) : (
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>WhatsApp</TableHead>
                        <TableHead>Origem</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Data</TableHead>
                        <TableHead className="text-right">Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {leads.map((lead) => (
                        <TableRow key={lead.id}>
                          <TableCell className="font-medium">{lead.name}</TableCell>
                          <TableCell>
                            <a
                              href={`mailto:${lead.email}`}
                              className="text-primary hover:underline flex items-center gap-1"
                            >
                              <Mail className="w-4 h-4" />
                              {lead.email}
                            </a>
                          </TableCell>
                          <TableCell>
                            {lead.whatsapp ? (
                              <a
                                href={`https://wa.me/55${lead.whatsapp.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline flex items-center gap-1"
                              >
                                <Phone className="w-4 h-4" />
                                {lead.whatsapp}
                              </a>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{lead.source}</Badge>
                          </TableCell>
                          <TableCell>
                            {lead.contacted ? (
                              <Badge className="bg-green-500">Contatado</Badge>
                            ) : (
                              <Badge variant="secondary">Pendente</Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {new Date(lead.createdAt).toLocaleString("pt-BR")}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              {!lead.contacted && (
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    markAsContacted.mutate({ id: lead.id })
                                  }
                                  disabled={markAsContacted.isPending}
                                >
                                  <CheckCircle2 className="w-4 h-4" />
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  if (
                                    confirm(
                                      "Tem certeza que deseja remover este lead?"
                                    )
                                  ) {
                                    deleteLead.mutate({ id: lead.id });
                                  }
                                }}
                                disabled={deleteLead.isPending}
                              >
                                <Trash2 className="w-4 h-4 text-red-500" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
