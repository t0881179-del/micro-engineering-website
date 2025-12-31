import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Pencil, Trash2, Loader2, Car, Plane, Heart, Cpu, Shield, Zap, Cog, Factory } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Industry } from "@shared/schema";

const iconMap: Record<string, any> = { Car, Plane, Heart, Cpu, Shield, Zap, Cog, Factory };

export default function AdminIndustries() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Industry | null>(null);
  const [formData, setFormData] = useState({ name: "", description: "", icon: "Cog", order: 0 });

  const { data: industries = [], isLoading } = useQuery<Industry[]>({ queryKey: ["/api/industries"] });

  const createMutation = useMutation({
    mutationFn: (data: typeof formData) => apiRequest("POST", "/api/industries", data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/industries"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Industry added" }); resetForm(); },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<typeof formData> }) => apiRequest("PATCH", `/api/industries/${id}`, data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/industries"] }); toast({ title: "Success", description: "Industry updated" }); resetForm(); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/industries/${id}`),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/industries"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Industry deleted" }); },
  });

  const resetForm = () => { setFormData({ name: "", description: "", icon: "Cog", order: 0 }); setEditingItem(null); setDialogOpen(false); };

  const handleSubmit = () => {
    if (!formData.name || !formData.description) { toast({ title: "Error", description: "Please fill required fields", variant: "destructive" }); return; }
    if (editingItem) updateMutation.mutate({ id: editingItem.id, data: formData });
    else createMutation.mutate(formData);
  };

  const handleEdit = (item: Industry) => { setEditingItem(item); setFormData({ name: item.name, description: item.description, icon: item.icon, order: item.order }); setDialogOpen(true); };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div><h1 className="text-3xl font-bold mb-2">Industries</h1><p className="text-muted-foreground">Manage industries you serve</p></div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) resetForm(); else setDialogOpen(true); }}>
            <DialogTrigger asChild><Button data-testid="button-add-industry"><Plus className="h-4 w-4 mr-2" />Add Industry</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>{editingItem ? "Edit Industry" : "Add New Industry"}</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-4">
                <div><label className="text-sm font-medium">Name *</label><Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Industry name" /></div>
                <div><label className="text-sm font-medium">Description *</label><Textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} placeholder="Description" /></div>
                <div>
                  <label className="text-sm font-medium">Icon</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {Object.keys(iconMap).map((iconName) => {
                      const IconComponent = iconMap[iconName];
                      return <Button key={iconName} type="button" variant={formData.icon === iconName ? "default" : "outline"} size="icon" onClick={() => setFormData({ ...formData, icon: iconName })}><IconComponent className="h-4 w-4" /></Button>;
                    })}
                  </div>
                </div>
                <Button onClick={handleSubmit} className="w-full" disabled={isPending}>{isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}{editingItem ? "Update" : "Add"} Industry</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {isLoading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div> : industries.length === 0 ? (
          <Card><CardContent className="py-12 text-center text-muted-foreground">No industries yet</CardContent></Card>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((item) => {
              const IconComponent = iconMap[item.icon] || Cog;
              return (
                <Card key={item.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-10 w-10 bg-primary/10 rounded-md flex items-center justify-center"><IconComponent className="h-5 w-5 text-primary" /></div>
                      <h3 className="font-semibold">{item.name}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={() => handleEdit(item)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="destructive" size="sm" onClick={() => deleteMutation.mutate(item.id)}><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
