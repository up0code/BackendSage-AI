'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Check, BrainCircuit } from "lucide-react";
import { modules } from "@/lib/data";
import type { Module } from "@/lib/types";
import { suggestNextModule, type SuggestNextModuleOutput } from '@/ai/flows/suggest-next-module';
import { useToast } from '@/hooks/use-toast';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

export function LearningPath() {
  const [isLoading, setIsLoading] = React.useState(false);
  const [suggestion, setSuggestion] = React.useState<SuggestNextModuleOutput | null>(null);
  const [isSuggestionModalOpen, setIsSuggestionModalOpen] = React.useState(false);
  const { toast } = useToast();

  const handleGetSuggestion = async (module: Module) => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const result = await suggestNextModule({
        currentModule: module.title,
        progressPercentage: module.progress,
        performanceSummary: "User is progressing well, but has some trouble with asynchronous concepts.",
      });
      setSuggestion(result);
      setIsSuggestionModalOpen(true);
    } catch (error) {
      toast({ title: 'AI Error', description: 'Could not get a suggestion.', variant: 'destructive' });
    }
    setIsLoading(false);
  };

  return (
    <>
      <section id="learning-path" className="scroll-mt-16">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>
              <h2 className="text-3xl font-bold">Learning Modules</h2>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <Card key={module.id} className="flex flex-col">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3">
                      <module.icon className="h-6 w-6 text-primary" />
                      <span>{module.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <ul className="space-y-2 text-muted-foreground">
                      {module.topics.map((topic) => (
                        <li key={topic} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-500" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="mt-auto flex-col items-start gap-2 pt-4">
                     <div className="w-full">
                      <div className="flex justify-between text-sm text-muted-foreground mb-1">
                          <span>Progress</span>
                          <span>{module.progress}%</span>
                      </div>
                      <Progress value={module.progress} aria-label={`${module.title} progress`} />
                     </div>
                    <Button className="w-full mt-2">
                      {module.progress > 0 ? "Continue" : "Start Module"}
                    </Button>
                    <Button variant="outline" className="w-full" onClick={() => handleGetSuggestion(module)} disabled={isLoading}>
                      <BrainCircuit className="mr-2 h-4 w-4 text-purple-500" />
                      Suggest Next Step
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Suggestion Modal */}
      <Dialog open={isSuggestionModalOpen} onOpenChange={setIsSuggestionModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BrainCircuit className="h-6 w-6 text-primary" />
              AI Learning Suggestion
            </DialogTitle>
            {suggestion && (
              <DialogDescription className="pt-4">
                <p className="text-lg">Based on your progress, we suggest you tackle:</p>
                <p className="text-xl font-bold text-accent my-2">{suggestion.suggestedModule}</p>
                <p className="text-muted-foreground">{suggestion.reason}</p>
              </DialogDescription>
            )}
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}