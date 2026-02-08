'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Users, BarChart3, Wrench, Circle, Database, Trash2, RotateCw, Send } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { ResponsiveContainer, BarChart, XAxis, YAxis, Bar } from "recharts";

const usersData = [
  { name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
  { name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
];

const analyticsData = [
    { name: 'Jan', users: 200 },
    { name: 'Feb', users: 300 },
    { name: 'Mar', users: 450 },
    { name: 'Apr', users: 400 },
    { name: 'May', users: 600 },
    { name: 'Jun', users: 800 },
];

export function AdminDashboard() {
  return (
    <section id="admin">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle className="flex items-center gap-3">
              <Wrench className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Admin Dashboard</h2>
            </CardTitle>
            <Button variant="destructive">
              <Download className="mr-2 h-4 w-4" /> Export Data
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Users className="h-5 w-5"/> User Management</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {usersData.map(user => (
                                <TableRow key={user.email}>
                                    <TableCell>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.role}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BarChart3 className="h-5 w-5"/> Analytics</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[200px] w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={analyticsData}>
                                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                                <Bar dataKey="users" fill="hsl(var(--primary))" radius={4} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Wrench className="h-5 w-5"/> System Management</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-4 mb-6">
                        <Button variant="outline"><Database className="mr-2 h-4 w-4"/> Backup Database</Button>
                        <Button variant="outline"><Trash2 className="mr-2 h-4 w-4"/> Clear Cache</Button>
                        <Button variant="outline" className="text-destructive hover:text-destructive"><RotateCw className="mr-2 h-4 w-4"/> Reset Test Data</Button>
                    </div>
                     <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Server Status</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm">
                             <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between"><span>API Server:</span> <span className="flex items-center gap-2 text-green-500"><Circle className="h-2 w-2 fill-current"/> Online</span></div>
                             <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between"><span>Database:</span> <span className="flex items-center gap-2 text-green-500"><Circle className="h-2 w-2 fill-current"/> Connected</span></div>
                             <div className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:justify-between"><span>Uptime:</span> <span>99.9%</span></div>
                        </CardContent>
                     </Card>
                </CardContent>
            </Card>
             <Card className="lg:col-span-2">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">Announcements</CardTitle>
                </CardHeader>
                <CardContent>
                    <Textarea placeholder="Type announcement here..." className="mb-4"/>
                    <Button><Send className="mr-2 h-4 w-4"/> Send Announcement</Button>
                </CardContent>
            </Card>
        </CardContent>
      </Card>
    </section>
  );
}
