import Link from "next/link";
import { Server } from "lucide-react";

export function Footer() {
  const quickLinks = [
    { href: "#home", label: "Home" },
    { href: "#learning-path", label: "Courses" },
    { href: "#projects", label: "Projects" },
    { href: "#community", label: "Community" },
  ];

  const legalLinks = [
    { href: "#", label: "Privacy Policy" },
    { href: "#", label: "Terms of Service" },
    { href: "#", label: "Cookie Policy" },
  ];

  return (
    <footer className="mt-auto bg-card text-card-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="md:col-span-2 lg:col-span-1">
             <Link href="/" className="flex items-center gap-2 mb-4">
              <Server className="h-7 w-7 text-primary" />
              <span className="text-xl font-bold">BackendSage AI</span>
            </Link>
            <p className="text-muted-foreground text-sm">
              The ultimate platform to learn backend development from scratch to advanced levels.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BackendSage AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
