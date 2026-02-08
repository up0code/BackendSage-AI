'use client';

import Image from "next/image";
import * as React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { GitFork, Plus } from "lucide-react";
import { projects } from "@/lib/data";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from "@/components/ui/textarea";

export function ProjectGallery() {
  const { toast } = useToast();
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = React.useState(false);

  const handleNotImplemented = () => {
    toast({
      title: "Feature not available",
      description: "This feature is coming soon!",
    });
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNewProjectModalOpen(false);
    toast({
      title: 'Project Created!',
      description: 'Your new project has been added to the gallery.',
    });
  };

  return (
    <>
      <section id="projects" className="scroll-mt-16">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
              <CardTitle className="flex items-center gap-3">
                <GitFork className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Project Gallery</h2>
              </CardTitle>
              <Button onClick={() => setIsNewProjectModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> New Project
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-2">
              {projects.map((project) => (
                <Card key={project.id} className="overflow-hidden transition-all hover:shadow-xl">
                  <div className="relative h-48 w-full">
                    <Image
                      src={project.image.url}
                      alt={project.title}
                      fill
                      className="object-cover"
                      data-ai-hint={project.image.hint}
                    />
                  </div>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <project.icon className="h-5 w-5 text-secondary" />
                      {project.title}
                    </CardTitle>
                    <CardDescription className="pt-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full" onClick={handleNotImplemented}>Open Project</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* New Project Modal */}
      <Dialog open={isNewProjectModalOpen} onOpenChange={setIsNewProjectModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create a New Project</DialogTitle>
            <DialogDescription>
              Fill in the details below to start a new project.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateProject}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="project-title" className="text-right">
                  Title
                </Label>
                <Input id="project-title" required className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="project-desc" className="text-right pt-2">
                  Description
                </Label>
                <Textarea id="project-desc" required className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="project-tags" className="text-right">
                  Tags
                </Label>
                <Input id="project-tags" placeholder="e.g., Express, JWT" className="col-span-3" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Create Project</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
