"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Save } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { COGNITIVE_DISTORTIONS } from "@/lib/constants";
import Link from "next/link";

export default function EntryPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form state
  const [situation, setSituation] = useState("");
  const [automaticThought, setAutomaticThought] = useState("");
  const [thoughtBeliefRating, setThoughtBeliefRating] = useState([50]);
  const [emotion, setEmotion] = useState("");
  const [emotionIntensity, setEmotionIntensity] = useState([50]);
  const [reactionBehavior, setReactionBehavior] = useState("");
  const [cognitiveDistortion, setCognitiveDistortion] = useState("");
  const [evidenceFor, setEvidenceFor] = useState("");
  const [evidenceAgainst, setEvidenceAgainst] = useState("");
  const [newConclusion, setNewConclusion] = useState("");
  const [newThoughtBeliefRating, setNewThoughtBeliefRating] = useState([50]);
  const [oldThoughtBeliefRatingRevisit, setOldThoughtBeliefRatingRevisit] = useState([50]);
  const [newEmotion, setNewEmotion] = useState("");
  const [newEmotionIntensity, setNewEmotionIntensity] = useState([50]);
  const [oldEmotionIntensityRevisit, setOldEmotionIntensityRevisit] = useState([50]);
  const [intentionAction, setIntentionAction] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const { data, error } = await supabase.from("entries").insert([
        {
          situation,
          automatic_thought: automaticThought,
          thought_belief_rating: thoughtBeliefRating[0],
          emotion,
          emotion_intensity: emotionIntensity[0],
          reaction_behavior: reactionBehavior,
          cognitive_distortion: cognitiveDistortion,
          evidence_for: evidenceFor,
          evidence_against: evidenceAgainst,
          new_conclusion: newConclusion,
          new_thought_belief_rating: newThoughtBeliefRating[0],
          old_thought_belief_rating_revisit: oldThoughtBeliefRatingRevisit[0],
          new_emotion: newEmotion,
          new_emotion_intensity: newEmotionIntensity[0],
          old_emotion_intensity_revisit: oldEmotionIntensityRevisit[0],
          intention_action: intentionAction,
        },
      ]).select();

      if (error) throw error;

      router.push("/history");
    } catch (error) {
      console.error("Error saving entry:", error);
      alert("Failed to save entry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-blue-50 p-4 pb-20">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center mb-6">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-slate-800 ml-2">New CBT Entry</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Step 1: Situation */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">1. The Situation</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="situation">
                What happened? Where were you, who was there?
              </Label>
              <Textarea
                id="situation"
                value={situation}
                onChange={(e) => setSituation(e.target.value)}
                placeholder="Describe the situation..."
                required
              />
            </CardContent>
          </Card>

          {/* Step 2: Automatic Thought + Belief */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">2. Automatic Thought</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label htmlFor="automaticThought">
                  What went through your mind?
                </Label>
                <Textarea
                  id="automaticThought"
                  value={automaticThought}
                  onChange={(e) => setAutomaticThought(e.target.value)}
                  placeholder="What thought came to you automatically?"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="thoughtBeliefRating">
                  How much did you believe this thought? ({thoughtBeliefRating[0]}%)
                </Label>
                <Slider
                  id="thoughtBeliefRating"
                  value={thoughtBeliefRating}
                  onValueChange={setThoughtBeliefRating}
                  max={100}
                  step={1}
                />
              </div>
            </CardContent>
          </Card>

          {/* Step 3: Emotion + Intensity */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">3. Emotion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label htmlFor="emotion">
                  What emotion did you feel?
                </Label>
                <Input
                  id="emotion"
                  value={emotion}
                  onChange={(e) => setEmotion(e.target.value)}
                  placeholder="e.g., Anxious, Sad, Angry..."
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="emotionIntensity">
                  How intense was this emotion? ({emotionIntensity[0]}%)
                </Label>
                <Slider
                  id="emotionIntensity"
                  value={emotionIntensity}
                  onValueChange={setEmotionIntensity}
                  max={100}
                  step={1}
                />
              </div>
            </CardContent>
          </Card>

          {/* Step 4: Result/Action */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">4. Your Reaction</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="reactionBehavior">
                What did you do in response? How did you act?
              </Label>
              <Textarea
                id="reactionBehavior"
                value={reactionBehavior}
                onChange={(e) => setReactionBehavior(e.target.value)}
                placeholder="Describe your behavior or reaction..."
                required
              />
            </CardContent>
          </Card>

          {/* Step 5: Cognitive Distortion */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">5. Cognitive Distortion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="cognitiveDistortion">
                Which thinking pattern does this represent?
              </Label>
              <Select value={cognitiveDistortion} onValueChange={setCognitiveDistortion} required>
                <SelectTrigger id="cognitiveDistortion">
                  <SelectValue placeholder="Select a cognitive distortion" />
                </SelectTrigger>
                <SelectContent>
                  {COGNITIVE_DISTORTIONS.map((distortion) => (
                    <SelectItem key={distortion} value={distortion}>
                      {distortion}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          {/* Step 6: Evidence For */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">6. Evidence For</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="evidenceFor">
                What evidence supports your automatic thought?
              </Label>
              <Textarea
                id="evidenceFor"
                value={evidenceFor}
                onChange={(e) => setEvidenceFor(e.target.value)}
                placeholder="List facts that support your thought..."
                required
              />
            </CardContent>
          </Card>

          {/* Step 7: Evidence Against */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">7. Evidence Against</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="evidenceAgainst">
                What evidence contradicts your automatic thought?
              </Label>
              <Textarea
                id="evidenceAgainst"
                value={evidenceAgainst}
                onChange={(e) => setEvidenceAgainst(e.target.value)}
                placeholder="List facts that contradict your thought..."
                required
              />
            </CardContent>
          </Card>

          {/* Step 8: Conclusion + New Belief + Old Belief Revisit */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">8. New Conclusion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label htmlFor="newConclusion">
                  Based on the evidence, what&apos;s a more balanced thought?
                </Label>
                <Textarea
                  id="newConclusion"
                  value={newConclusion}
                  onChange={(e) => setNewConclusion(e.target.value)}
                  placeholder="Write a more balanced perspective..."
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="newThoughtBeliefRating">
                  How much do you believe this new thought? ({newThoughtBeliefRating[0]}%)
                </Label>
                <Slider
                  id="newThoughtBeliefRating"
                  value={newThoughtBeliefRating}
                  onValueChange={setNewThoughtBeliefRating}
                  max={100}
                  step={1}
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="oldThoughtBeliefRatingRevisit">
                  How much do you believe the old thought now? ({oldThoughtBeliefRatingRevisit[0]}%)
                </Label>
                <Slider
                  id="oldThoughtBeliefRatingRevisit"
                  value={oldThoughtBeliefRatingRevisit}
                  onValueChange={setOldThoughtBeliefRatingRevisit}
                  max={100}
                  step={1}
                />
              </div>
            </CardContent>
          </Card>

          {/* Step 9: New Emotion + New Intensity + Old Emotion Revisit */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">9. Updated Emotion</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label htmlFor="newEmotion">
                  What emotion do you feel now?
                </Label>
                <Input
                  id="newEmotion"
                  value={newEmotion}
                  onChange={(e) => setNewEmotion(e.target.value)}
                  placeholder="e.g., Hopeful, Calm, Neutral..."
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="newEmotionIntensity">
                  How intense is this new emotion? ({newEmotionIntensity[0]}%)
                </Label>
                <Slider
                  id="newEmotionIntensity"
                  value={newEmotionIntensity}
                  onValueChange={setNewEmotionIntensity}
                  max={100}
                  step={1}
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="oldEmotionIntensityRevisit">
                  How intense is the old emotion now? ({oldEmotionIntensityRevisit[0]}%)
                </Label>
                <Slider
                  id="oldEmotionIntensityRevisit"
                  value={oldEmotionIntensityRevisit}
                  onValueChange={setOldEmotionIntensityRevisit}
                  max={100}
                  step={1}
                />
              </div>
            </CardContent>
          </Card>

          {/* Step 10: Intention */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">10. Moving Forward</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Label htmlFor="intentionAction">
                What&apos;s one thing you&apos;ll do differently next time?
              </Label>
              <Textarea
                id="intentionAction"
                value={intentionAction}
                onChange={(e) => setIntentionAction(e.target.value)}
                placeholder="Describe your intention or action plan..."
                required
              />
            </CardContent>
          </Card>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
          >
            <Save className="mr-2 h-5 w-5" />
            {isSubmitting ? "Saving..." : "Save Entry"}
          </Button>
        </form>
      </div>
    </div>
  );
}
