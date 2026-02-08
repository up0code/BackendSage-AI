import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { sidebarLinks, quickActions } from "@/lib/data";

export function DashboardSidebar() {
  return (
    <aside className="h-fit rounded-xl border bg-card p-4 shadow-sm lg:p-6 lg:sticky lg:top-20">
      <Accordion
        type="multiple"
        defaultValue={["learning-path", "quick-actions"]}
        className="w-full"
      >
        <AccordionItem value="learning-path">
          <AccordionTrigger className="py-2 text-lg font-semibold hover:no-underline">
            Learning Path
          </AccordionTrigger>
          <AccordionContent>
            <nav className="pt-2">
              <ul className="space-y-1">
                {sidebarLinks.map((link) => (
                  <li key={link.label}>
                    <Button
                      variant="ghost"
                      asChild
                      className="w-full justify-start gap-3 text-muted-foreground hover:text-primary"
                    >
                      <Link href={link.href}>
                        <link.icon className="h-4 w-4" />
                        <span>{link.label}</span>
                      </Link>
                    </Button>
                  </li>
                ))}
              </ul>
            </nav>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="quick-actions" className="border-b-0">
          <AccordionTrigger className="py-2 text-lg font-semibold hover:no-underline">
            Quick Actions
          </AccordionTrigger>
          <AccordionContent>
            <div className="flex flex-col space-y-2 pt-2">
              {quickActions.map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  asChild
                  className="w-full justify-start gap-3"
                >
                  <Link href={action.href}>
                    <action.icon className="h-4 w-4" />
                    <span>{action.label}</span>
                  </Link>
                </Button>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </aside>
  );
}