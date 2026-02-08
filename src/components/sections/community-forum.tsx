'use client'

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MessageSquare } from "lucide-react";
import { forumCategories, forumThreads } from "@/lib/data";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { summarizeCategorizeForumPosts } from "@/ai/flows/summarize-categorize-forum-posts";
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


export function CommunityForum() {
  const { toast } = useToast();
  const [postContent, setPostContent] = React.useState('');
  const [analysisResult, setAnalysisResult] = React.useState<{ summary: string; category: string } | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [isNewThreadModalOpen, setIsNewThreadModalOpen] = React.useState(false);
  
  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    setIsNewThreadModalOpen(false);
    toast({
      title: 'Thread Created!',
      description: 'Your new thread has been posted to the forum.',
    });
  };

  const handleAnalyzePost = async () => {
    if (!postContent.trim()) {
      toast({ title: 'Error', description: 'Post content cannot be empty.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    setAnalysisResult(null);
    try {
      const result = await summarizeCategorizeForumPosts({ post: postContent });
      setAnalysisResult(result);
      toast({
        title: 'Post Analysis Complete',
        description: `AI suggested category: ${result.category}. See summary below.`
      });
    } catch(error) {
       toast({ title: 'AI Error', description: 'Could not analyze post.', variant: 'destructive' });
    }
    setIsLoading(false);
  };


  return (
    <>
      <section id="community" className="scroll-mt-16">
        <Card className="shadow-lg">
          <CardHeader>
            <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
              <CardTitle className="flex items-center gap-3">
                <MessageSquare className="h-8 w-8 text-primary" />
                <h2 className="text-3xl font-bold">Community Forum</h2>
              </CardTitle>
              <Button onClick={() => setIsNewThreadModalOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> New Thread
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-3 mb-8">
              {forumCategories.map((category) => (
                <Card key={category.id} className="bg-background/50 text-center p-6">
                  <category.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h4 className="font-semibold text-lg">{category.title}</h4>
                  <p className="text-sm text-muted-foreground mt-1">{category.description}</p>
                  <p className="font-bold text-2xl mt-3 text-secondary">{category.threadCount.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">threads</p>
                </Card>
              ))}
            </div>

            <h3 className="text-2xl font-semibold mb-4">Recent Threads</h3>
            <div className="space-y-4 mb-8">
              {forumThreads.map((thread) => (
                  <div key={thread.id} className="p-4 rounded-lg border bg-card flex justify-between items-center hover:bg-muted/50 transition-colors">
                      <div>
                          <h4 className="font-semibold text-base">{thread.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">
                              Posted by {thread.author} • {thread.postedAt}
                          </p>
                      </div>
                      <div className="text-right">
                          <p className="font-bold text-lg">{thread.replyCount}</p>
                          <p className="text-xs text-muted-foreground">replies</p>
                      </div>
                  </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-semibold mb-4">AI Post Analyzer</h3>
              <Textarea
                placeholder="Paste a forum post here to get an AI summary and category suggestion..."
                className="min-h-[150px]"
                value={postContent}
                onChange={(e) => setPostContent(e.target.value)}
              />
              <Button onClick={handleAnalyzePost} className="mt-4" disabled={isLoading}>
                Analyze Post
              </Button>
              {analysisResult && (
                <div className="mt-4 p-4 border rounded-lg bg-muted">
                  <h4 className="font-semibold">AI Analysis Result:</h4>
                  <p><strong>Category:</strong> <span className="text-primary">{analysisResult.category}</span></p>
                  <p className="mt-2"><strong>Summary:</strong> {analysisResult.summary}</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* New Thread Modal */}
      <Dialog open={isNewThreadModalOpen} onOpenChange={setIsNewThreadModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Create a New Thread</DialogTitle>
            <DialogDescription>
              Share your thoughts with the community.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreateThread}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="thread-title" className="text-right">
                  Title
                </Label>
                <Input id="thread-title" required className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-start gap-4">
                <Label htmlFor="thread-content" className="text-right pt-2">
                  Content
                </Label>
                <Textarea id="thread-content" required className="col-span-3 min-h-[200px]" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Post Thread</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
