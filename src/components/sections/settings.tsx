'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SlidersHorizontal, UserCog, Code, Languages, Save } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from 'next-themes';

export function Settings() {
  const { toast } = useToast();
  const { theme } = useTheme();

  // State for settings
  const [emailNotifications, setEmailNotifications] = React.useState(true);
  const [progressReminders, setProgressReminders] = React.useState(true);
  const [fontSize, setFontSize] = React.useState("medium");
  const [autoSave, setAutoSave] = React.useState(true);
  const [language, setLanguage] = React.useState("en");
  const [timezone, setTimezone] = React.useState("est");


  const handleSave = () => {
    const settings = {
      theme,
      emailNotifications,
      progressReminders,
      fontSize,
      autoSave,
      language,
      timezone
    };
    // In a real app, you'd save this to a backend or localStorage
    console.log("Settings saved:", settings);
    toast({
      title: "Settings Saved!",
      description: "Your preferences have been updated.",
    });
  };

  return (
    <section id="settings">
      <Card className="shadow-lg">
        <CardHeader>
          <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <CardTitle className="flex items-center gap-3">
              <SlidersHorizontal className="h-8 w-8 text-primary" />
              <h2 className="text-3xl font-bold">Settings</h2>
            </CardTitle>
            <Button onClick={handleSave}>
              <Save className="mr-2 h-4 w-4" /> Save All
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-8 md:grid-cols-3">
          <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold"><UserCog/> Account</h3>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="dark-mode">Dark Mode</Label>
              <ThemeToggle />
            </div>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="email-notifications">Email Notifications</Label>
              <Switch id="email-notifications" checked={emailNotifications} onCheckedChange={setEmailNotifications}/>
            </div>
             <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="progress-reminders">Progress Reminders</Label>
              <Switch id="progress-reminders" checked={progressReminders} onCheckedChange={setProgressReminders}/>
            </div>
          </div>
           <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold"><Code/> Editor</h3>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="font-size">Font Size</Label>
              <Select value={fontSize} onValueChange={setFontSize}>
                <SelectTrigger className="w-full sm:w-[120px]">
                    <SelectValue/>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="small">Small</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="large">Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="auto-save">Auto-save</Label>
              <Switch id="auto-save" checked={autoSave} onCheckedChange={setAutoSave}/>
            </div>
          </div>
           <div className="space-y-6">
            <h3 className="flex items-center gap-2 text-xl font-semibold"><Languages/> Language</h3>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="language">Interface Language</Label>
               <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-full sm:w-[120px]">
                    <SelectValue/>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="es">Spanish</SelectItem>
                    <SelectItem value="fr">French</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Label htmlFor="timezone">Time Zone</Label>
               <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger className="w-full sm:w-[120px]">
                    <SelectValue/>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="utc">UTC</SelectItem>
                    <SelectItem value="est">EST</SelectItem>
                    <SelectItem value="pst">PST</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
