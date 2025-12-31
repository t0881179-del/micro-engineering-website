import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2, Mail, Phone, Building, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { ContactSubmission } from "@shared/schema";

export default function AdminInquiries() {
  const { toast } = useToast();

  const { data: inquiries = [], isLoading } = useQuery<ContactSubmission[]>({ queryKey: ["/api/inquiries"] });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/inquiries/${id}`),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Inquiry deleted" }); },
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div><h1 className="text-3xl font-bold mb-2">Contact Inquiries</h1><p className="text-muted-foreground">Manage contact form submissions</p></div>
        {isLoading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div> : inquiries.length === 0 ? (
          <Card><CardContent className="py-12 text-center"><p className="text-muted-foreground">No inquiries yet</p></CardContent></Card>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry) => (
              <Card key={inquiry.id} data-testid={`card-inquiry-${inquiry.id}`}>
                <CardHeader className="flex flex-row items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <CardTitle className="text-lg">{inquiry.name}</CardTitle>
                      <Badge variant="outline">{inquiry.category}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1"><Mail className="h-4 w-4" />{inquiry.email}</span>
                      {inquiry.phone && <span className="flex items-center gap-1"><Phone className="h-4 w-4" />{inquiry.phone}</span>}
                      {inquiry.company && <span className="flex items-center gap-1"><Building className="h-4 w-4" />{inquiry.company}</span>}
                    </div>
                  </div>
                  <span className="text-sm text-muted-foreground whitespace-nowrap">{new Date(inquiry.createdAt).toLocaleDateString()}</span>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{inquiry.message}</p>
                  <Button variant="destructive" size="sm" onClick={() => deleteMutation.mutate(inquiry.id)} disabled={deleteMutation.isPending}><Trash2 className="h-4 w-4 mr-1" />Delete</Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
