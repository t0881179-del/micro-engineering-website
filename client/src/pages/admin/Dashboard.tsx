import AdminLayout from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, Lightbulb, Wrench, Image, MessageSquare, Factory } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { ContactSubmission } from "@shared/schema";

export default function AdminDashboard() {
  const { data: stats } = useQuery<{
    products: number;
    solutions: number;
    services: number;
    industries: number;
    gallery: number;
    inquiries: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const { data: inquiries } = useQuery<ContactSubmission[]>({
    queryKey: ["/api/inquiries"],
  });

  const statItems = [
    { label: "Products", count: stats?.products ?? 0, icon: Package },
    { label: "Solutions", count: stats?.solutions ?? 0, icon: Lightbulb },
    { label: "Services", count: stats?.services ?? 0, icon: Wrench },
    { label: "Industries", count: stats?.industries ?? 0, icon: Factory },
    { label: "Gallery Items", count: stats?.gallery ?? 0, icon: Image },
    { label: "Inquiries", count: stats?.inquiries ?? 0, icon: MessageSquare },
  ];

  const recentInquiries = inquiries?.slice(0, 3) ?? [];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome to Micro Engineering admin panel</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {statItems.map((stat, index) => (
            <Card key={index} data-testid={`card-stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
              <CardHeader className="flex flex-row items-center justify-between gap-2 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.label}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stat.count}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Recent Inquiries</CardTitle>
          </CardHeader>
          <CardContent>
            {recentInquiries.length === 0 ? (
              <p className="text-muted-foreground text-center py-4">No inquiries yet</p>
            ) : (
              <div className="space-y-4">
                {recentInquiries.map((inquiry) => (
                  <div key={inquiry.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-md">
                    <div>
                      <p className="font-medium">{inquiry.name}</p>
                      <p className="text-sm text-muted-foreground line-clamp-1">{inquiry.message}</p>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {new Date(inquiry.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
