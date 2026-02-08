'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Play, Save, Trash2, Code, BrainCircuit, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { aiPoweredCodeCompletion } from '@/ai/flows/ai-powered-code-completion';
import { getPersonalizedCodeFeedback } from '@/ai/flows/personalized-code-feedback';

const defaultCode = `// Welcome to BackendSage AI Code Editor!
// Try running some JavaScript code.

function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("Developer"));
`;

export function CodeEditor() {
  const [code, setCode] = React.useState(defaultCode);
  const [output, setOutput] = React.useState('');
  const [language, setLanguage] = React.useState('javascript');
  const [isLoading, setIsLoading] = React.useState(false);
  const { toast } = useToast();

  const handleRunCode = () => {
    setOutput('Running code...\n');
    try {
      // This is a simple simulation and not safe for production
      const logs: string[] = [];
      const originalLog = console.log;
      console.log = (...args) => {
        logs.push(
          args
            .map((arg) =>
              typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
            )
            .join(' ')
        );
      };
      // eslint-disable-next-line no-eval
      eval(code);
      console.log = originalLog;
      setOutput(logs.join('\n'));
      toast({ title: 'Code executed!', status: 'success' });
    } catch (error: any) {
      setOutput(`Error: ${error.message}`);
      toast({ title: 'Execution Error', description: error.message, variant: 'destructive' });
    }
  };

  const handleSaveCode = () => {
    localStorage.setItem('backendSageCode', code);
    toast({ title: 'Code Saved!', description: 'Your code has been saved to local storage.' });
  };
  
  const handleClearCode = () => {
    setCode('');
    setOutput('');
  }

  const handleCodeCompletion = async () => {
    setIsLoading(true);
    try {
      const result = await aiPoweredCodeCompletion({ codePrefix: code, language });
      setCode(code + result.completedCode);
      toast({ title: 'AI Code Completion', description: 'Code snippet added.' });
    } catch (error) {
      toast({ title: 'AI Error', description: 'Could not get code completion.', variant: 'destructive' });
    }
    setIsLoading(false);
  };

  const handleGetFeedback = async () => {
    setIsLoading(true);
    try {
      const result = await getPersonalizedCodeFeedback({ code, language, userLevel: 'beginner' });
      setOutput(`AI Feedback:\n\n${result.feedback}`);
      toast({ title: 'AI Feedback Received', description: 'Check the output area for feedback.' });
    } catch (error) {
      toast({ title: 'AI Error', description: 'Could not get feedback.', variant: 'destructive' });
    }
    setIsLoading(false);
  };


  return (
    <section id="editor" className="scroll-mt-16">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle className="flex items-center gap-3">
              <Code className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Interactive Code Editor</h2>
            </CardTitle>
            <div className="flex w-full flex-wrap items-center justify-start gap-2 md:w-auto md:justify-end">
              <Button onClick={handleRunCode} disabled={isLoading}>
                <Play className="mr-2 h-4 w-4" /> Run
              </Button>
              <Button onClick={handleSaveCode} variant="outline" disabled={isLoading}>
                <Save className="mr-2 h-4 w-4" /> Save
              </Button>
              <Button onClick={handleClearCode} variant="destructive" disabled={isLoading}>
                <Trash2 className="mr-2 h-4 w-4" /> Clear
              </Button>
              <Select defaultValue="javascript" onValueChange={setLanguage}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Language" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="javascript">JavaScript</SelectItem>
                  <SelectItem value="python">Python</SelectItem>
                  <SelectItem value="typescript">TypeScript</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Write your code here..."
            className="min-h-[400px] font-code text-base bg-card-foreground/5 dark:bg-black/20"
          />
          <div className="mt-4 flex flex-wrap gap-2">
             <Button onClick={handleCodeCompletion} variant="outline" disabled={isLoading}>
                <Sparkles className="mr-2 h-4 w-4 text-yellow-500" /> AI Complete
              </Button>
              <Button onClick={handleGetFeedback} variant="outline" disabled={isLoading}>
                <BrainCircuit className="mr-2 h-4 w-4 text-purple-500" /> Get AI Feedback
              </Button>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold">Output:</h4>
            <pre className="mt-2 min-h-[100px] w-full rounded-md bg-muted p-4 font-code text-sm text-muted-foreground">
              {output || '// Output will be shown here'}
            </pre>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
