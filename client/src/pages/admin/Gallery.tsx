import { useState } from "react";
import AdminLayout from "@/components/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { GalleryImage } from "@shared/schema";

export default function AdminGallery() {
  const { toast } = useToast();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ title: "", category: "", imageUrl: "/placeholder.jpg" });

  const { data: items = [], isLoading } = useQuery<GalleryImage[]>({ queryKey: ["/api/gallery"] });

  const createMutation = useMutation({
    mutationFn: (data: typeof formData) => apiRequest("POST", "/api/gallery", data),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/gallery"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Image added" }); resetForm(); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiRequest("DELETE", `/api/gallery/${id}`),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ["/api/gallery"] }); queryClient.invalidateQueries({ queryKey: ["/api/stats"] }); toast({ title: "Success", description: "Image removed" }); },
  });

  const resetForm = () => { setFormData({ title: "", category: "", imageUrl: "/placeholder.jpg" }); setDialogOpen(false); };

  const handleSubmit = () => {
    if (!formData.title || !formData.category) { toast({ title: "Error", description: "Please fill required fields", variant: "destructive" }); return; }
    createMutation.mutate(formData);
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div><h1 className="text-3xl font-bold mb-2">Gallery</h1><p className="text-muted-foreground">Manage your portfolio images</p></div>
          <Dialog open={dialogOpen} onOpenChange={(open) => { if (!open) resetForm(); else setDialogOpen(true); }}>
            <DialogTrigger asChild><Button data-testid="button-add-gallery"><Plus className="h-4 w-4 mr-2" />Add Image</Button></DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Add Gallery Image</DialogTitle></DialogHeader>
              <div className="space-y-4 pt-4">
                <div><label className="text-sm font-medium">Title *</label><Input value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="Image title" /></div>
                <div><label className="text-sm font-medium">Category *</label><Input value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} placeholder="e.g. aerospace, automotive" /></div>
                <div><label className="text-sm font-medium">Image URL</label><Input value={formData.imageUrl} onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })} placeholder="Image URL" /></div>
                <Button onClick={handleSubmit} className="w-full" disabled={createMutation.isPending}>{createMutation.isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Add to Gallery</Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        {isLoading ? <div className="flex justify-center py-12"><Loader2 className="h-8 w-8 animate-spin" /></div> : items.length === 0 ? (
          <Card><div className="py-12 text-center text-muted-foreground">No gallery images yet</div></Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {items.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <div className="aspect-square overflow-hidden relative group">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" onError={(e) => (e.currentTarget.src = "/placeholder.jpg")} />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                    <Button variant="destructive" size="icon" className="self-end" onClick={() => deleteMutation.mutate(item.id)}><Trash2 className="h-4 w-4" /></Button>
                    <div><p className="text-white text-sm font-medium">{item.title}</p><p className="text-white/70 text-xs">{item.category}</p></div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
