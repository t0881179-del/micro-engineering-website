import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Solution } from "@shared/schema";

export default function AdminSolutions() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Solution | null>(null);
  const [formData, setFormData] = useState({ title: "", description: "", imageUrl: "/placeholder.jpg" });

  const { data: solutions = [], isLoading } = useQuery<Solution[]>({ queryKey: ["/api/solutions"] });

  const createMutation = useMutation({
    mutationFn: (data: typeof formData) => apiRequest("POST", "/api/solutions", data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/solutions"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Solution added" }); resetForm(); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<typeof formData> }) => apiRequest("PATCH", `/api/solutions/${id}`, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/solutions"] }); toast({ title: "Success", description: "Solution updated" }); resetForm(); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/solutions/${id}`),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/solutions"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Solution deleted" }); },
  });

  const resetForm = () => { setFormData({ title: "", description: "", imageUrl: "/placeholder.jpg" }); setEditingItem(null); setDialogOpen(false); };

  const handleSubmit = () => {
    if (!formData.title || !formData.description) { toast({ title: "Error", description: "Please fill required fields", variant: "destructive" }); return; }
    if (editingItem) updateMutation.mutate({ id: editingItem.id, data: formData });
    else createMutation.mutate(formData);
  };

  const handleEdit = (item: Solution) => { setEditingItem(item); setFormData({ title: item.title, description: item.description, imageUrl: item.imageUrl }); setDialogOpen(true); };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div><h1 className="text-3xl font-bold mb-2">Solutions</h1><p className="text-muted-foreground">Manage your solutions</p></div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) resetForm(); else setDialogOpen(true); }}>
            <DialogTrigger asChild><Button data-testid="button-add-solution"><Plus className="h-4 w-4 mr-2" />Add Solution</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>{editingItem ? "Edit Solution" : "Add New Solution"}</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-4">
                <div><label className="text-sm font-medium">Title *</label><Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Title" /></div>
                <div><label className="text-sm font-medium">Image URL</label><Input value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="Image URL" /></div>
                <div><label className="text-sm font-medium">Description *</label><Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description" /></div>
                <Button onClick={handleSubmit} className="w-full" disabled={isPending}>{isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{editingItem ? "Update" : "Add"} Solution</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {isLoading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div> : solutions.length === 0 ? (
          <Card><CardContent className="py-12 text-center text-muted-foreground">No solutions yet</CardContent></Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {solutions.map((item) => (
              <Card key={item.id}>
                <div className="aspect-video overflow-hidden rounded-t-md bg-muted"><img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "/placeholder.jpg")} /></div>
                <CardHeader><CardTitle className="text-lg">{item.title}</CardTitle></CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.description}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(item)}><Pencil className="h-4 w-4 mr-1" />Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => deleteMutation.mutate(item.id)}><Trash2 className="h-4 w-4 mr-1" />Delete</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
