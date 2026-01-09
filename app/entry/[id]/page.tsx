"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowLeft, Sparkles, Settings } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { supabase, type Entry } from "@/lib/supabase";
import { useSettings, AI_MODES, type AIMode } from "@/lib/settings-context";

export default function EntryDetailPage() {
  const params = useParams();
  const { aiMode } = useSettings();
  const [entry, setEntry] = useState<Entry | null>(null);
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState<string>("");
  const [analysisMode, setAnalysisMode] = useState<AIMode | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    const fetchEntry = async () => {
      try {
        const { data, error } = await supabase
          .from("entries")
          .select("*")
          .eq("id", params.id)
          .single();

        if (error) throw error;
        setEntry(data);
      } catch (error) {
        console.error("Error fetching entry:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEntry();
  }, [params.id]);

  const handleAnalyze = async () => {
    if (!entry) return;

    setAnalyzing(true);
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ entry, mode: aiMode }),
      });

      if (!response.ok) throw new Error("Failed to analyze");

      const data = await response.json();
      setAnalysis(data.analysis);
      setAnalysisMode(data.mode);
    } catch (error) {
      console.error("Error analyzing entry:", error);
      alert("Failed to analyze entry. Please check your Gemini API key.");
    } finally {
      setAnalyzing(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4">
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-slate-600 dark:text-slate-400">Loading entry...</p>
        </div>
      </div>
    );
  }

  if (!entry) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4">
        <div className="max-w-2xl mx-auto text-center py-12">
          <p className="text-slate-600 dark:text-slate-400 mb-4">Entry not found.</p>
          <Link href="/history">
            <Button>Back to History</Button>
          </Link>
        </div>
      </div>
    );
  }

  const isDebuggerMode = analysisMode === "debugger";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <Link href="/history">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 ml-2">
              Entry Details
            </h1>
          </div>
          <Link href="/settings">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </Link>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm text-slate-600 dark:text-slate-400">
                {formatDate(entry.created_at)}
              </CardTitle>
            </CardHeader>
          </Card>

          <Accordion type="multiple" defaultValue={["item-1"]} className="space-y-4">
            <AccordionItem value="item-1">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">The Situation</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{entry.situation}</p>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-2">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Automatic Thought</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                        Thought:
                      </p>
                      <p className="whitespace-pre-wrap">
                        {entry.automatic_thought}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                        Initial Belief:
                      </p>
                      <p>{entry.thought_belief_rating}%</p>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-3">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Initial Emotion</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                        Emotion:
                      </p>
                      <p>{entry.emotion}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                        Intensity:
                      </p>
                      <p>{entry.emotion_intensity}%</p>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-4">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Reaction</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent>
                    <p className="whitespace-pre-wrap">
                      {entry.reaction_behavior}
                    </p>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-5">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Cognitive Distortion</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent>
                    <p>{entry.cognitive_distortion}</p>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-6">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Evidence</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">
                        Evidence For:
                      </p>
                      <p className="whitespace-pre-wrap">{entry.evidence_for}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-2">
                        Evidence Against:
                      </p>
                      <p className="whitespace-pre-wrap">
                        {entry.evidence_against}
                      </p>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-7">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">New Conclusion</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                        Balanced Thought:
                      </p>
                      <p className="whitespace-pre-wrap">{entry.new_conclusion}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                          New Belief:
                        </p>
                        <p>{entry.new_thought_belief_rating}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                          Old Belief Now:
                        </p>
                        <p>{entry.old_thought_belief_rating_revisit}%</p>
                      </div>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-8">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Updated Emotion</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                        New Emotion:
                      </p>
                      <p>{entry.new_emotion}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                          New Intensity:
                        </p>
                        <p>{entry.new_emotion_intensity}%</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-1">
                          Old Intensity Now:
                        </p>
                        <p>{entry.old_emotion_intensity_revisit}%</p>
                      </div>
                    </div>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>

            <AccordionItem value="item-9">
              <Card>
                <CardHeader>
                  <AccordionTrigger className="hover:no-underline">
                    <CardTitle className="text-lg">Moving Forward</CardTitle>
                  </AccordionTrigger>
                </CardHeader>
                <AccordionContent>
                  <CardContent>
                    <p className="whitespace-pre-wrap">{entry.intention_action}</p>
                  </CardContent>
                </AccordionContent>
              </Card>
            </AccordionItem>
          </Accordion>

          {/* AI Analysis Card */}
          <Card
            className={
              isDebuggerMode && analysis
                ? "border-2 border-green-500/30 bg-slate-950"
                : "border-2 border-primary/20 bg-gradient-to-br from-blue-50 to-teal-50 dark:from-blue-950/50 dark:to-teal-950/50"
            }
          >
            <CardHeader>
              <CardTitle
                className={`text-lg flex items-center justify-between ${
                  isDebuggerMode && analysis ? "text-green-400 font-mono" : ""
                }`}
              >
                <span className="flex items-center">
                  <Sparkles
                    className={`mr-2 h-5 w-5 ${
                      isDebuggerMode && analysis ? "text-green-400" : "text-primary"
                    }`}
                  />
                  {isDebuggerMode && analysis
                    ? "SYSTEM_ANALYSIS.log"
                    : `AI Therapeutic Analysis`}
                </span>
                {!analysis && (
                  <span className="text-xs font-normal text-muted-foreground">
                    Mode: {AI_MODES[aiMode].label}
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {!analysis && (
                <div className="space-y-3">
                  <Button
                    onClick={handleAnalyze}
                    disabled={analyzing}
                    className="w-full"
                    size="lg"
                  >
                    {analyzing ? "Analyzing..." : `Analyze with ${AI_MODES[aiMode].icon} ${AI_MODES[aiMode].label}`}
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    Change AI persona in{" "}
                    <Link href="/settings" className="underline hover:text-primary">
                      Settings
                    </Link>
                  </p>
                </div>
              )}
              {analysis && (
                <div
                  className={
                    isDebuggerMode
                      ? "font-mono text-sm text-green-400 whitespace-pre-wrap leading-relaxed terminal-cursor"
                      : "prose prose-sm max-w-none dark:prose-invert"
                  }
                >
                  {isDebuggerMode ? (
                    <p>{analysis}</p>
                  ) : (
                    <ReactMarkdown>{analysis}</ReactMarkdown>
                  )}
                </div>
              )}
              {analysis && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAnalysis("");
                    setAnalysisMode(null);
                  }}
                  className={isDebuggerMode ? "border-green-500/50 text-green-400 hover:bg-green-500/10" : ""}
                >
                  Re-analyze
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
