import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AdminDashboard } from "@/components/sections/admin-dashboard";
import { Settings } from "@/components/sections/settings";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container mx-auto w-full flex-grow space-y-8 px-4 py-6 md:py-8">
        <AdminDashboard />
        <Settings />
      </main>
      <Footer />
    </div>
  );
}
