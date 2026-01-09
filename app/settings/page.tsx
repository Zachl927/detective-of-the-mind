"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ArrowLeft, Moon, Sun, Monitor } from "lucide-react";
import { useSettings, AI_MODES, type AIMode } from "@/lib/settings-context";
import { useEffect, useState } from "react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const { aiMode, setAIMode } = useSettings();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex items-center mb-6">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 ml-2">
              App Settings
            </h1>
          </div>
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400">Loading settings...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4 pb-20">
      <div className="max-w-md mx-auto space-y-6">
        <div className="flex items-center mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 ml-2">
            App Settings
          </h1>
        </div>

        {/* Appearance Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Appearance</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label className="text-sm text-muted-foreground">
              Choose your preferred theme
            </Label>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant={theme === "light" ? "default" : "outline"}
                className="flex flex-col items-center gap-2 h-auto py-4"
                onClick={() => setTheme("light")}
              >
                <Sun className="h-5 w-5" />
                <span className="text-xs">Light</span>
              </Button>
              <Button
                variant={theme === "dark" ? "default" : "outline"}
                className="flex flex-col items-center gap-2 h-auto py-4"
                onClick={() => setTheme("dark")}
              >
                <Moon className="h-5 w-5" />
                <span className="text-xs">Dark</span>
              </Button>
              <Button
                variant={theme === "system" ? "default" : "outline"}
                className="flex flex-col items-center gap-2 h-auto py-4"
                onClick={() => setTheme("system")}
              >
                <Monitor className="h-5 w-5" />
                <span className="text-xs">System</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Therapist Persona Section */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Therapist Persona</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Label className="text-sm text-muted-foreground">
              Choose how the AI analyzes your CBT entries
            </Label>
            <div className="space-y-3">
              {(Object.keys(AI_MODES) as AIMode[]).map((mode) => {
                const modeInfo = AI_MODES[mode];
                const isSelected = aiMode === mode;
                return (
                  <button
                    key={mode}
                    onClick={() => setAIMode(mode)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      isSelected
                        ? "border-primary bg-primary/10 dark:bg-primary/20"
                        : "border-border hover:border-primary/50 hover:bg-muted/50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{modeInfo.icon}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-foreground">
                            {modeInfo.label}
                          </h3>
                          {isSelected && (
                            <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {modeInfo.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Preview Section */}
        <Card className="border-dashed">
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">
              Preview: {AI_MODES[aiMode].label}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {aiMode === "gentle" && (
              <p className="text-sm italic text-slate-600 dark:text-slate-400">
                &ldquo;I can see this situation was really challenging for you. Let&apos;s explore
                your thoughts together and find a more balanced perspective...&rdquo;
              </p>
            )}
            {aiMode === "stoic" && (
              <p className="text-sm italic text-slate-600 dark:text-slate-400">
                &ldquo;The obstacle is not in the event itself, but in your judgment of it.
                Let us examine what is within your control...&rdquo;
              </p>
            )}
            {aiMode === "debugger" && (
              <div className="bg-slate-950 p-3 rounded-lg font-mono text-xs text-green-400">
                <p>[STATUS: ANALYZING COGNITIVE THREAD...]</p>
                <p className="mt-1">
                  &gt; Initializing root cause analysis...
                </p>
                <p className="mt-1 terminal-cursor">
                  &gt; Scanning for logic errors
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
