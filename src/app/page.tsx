import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { DashboardSidebar } from "@/components/dashboard-sidebar";
import { LearningPath } from "@/components/sections/learning-path";
import { CodeEditor } from "@/components/sections/code-editor";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { CommunityForum } from "@/components/sections/community-forum";
import { Gamification } from "@/components/sections/gamification";
import { ScrollToTop } from "@/components/scroll-to-top";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="container mx-auto w-full flex-grow px-4 py-6 md:py-8">
        <Hero />
        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-[280px_1fr] xl:grid-cols-[320px_1fr]">
          <DashboardSidebar />
          <div className="flex flex-col gap-12">
            <LearningPath />
            <CodeEditor />
            <ProjectGallery />
            <CommunityForum />
            <Gamification />
          </div>
        </div>
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
