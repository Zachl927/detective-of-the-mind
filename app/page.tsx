import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookOpen, Plus, Settings } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
      <div className="absolute top-4 right-4">
        <Link href="/settings">
          <Button variant="ghost" size="icon">
            <Settings className="h-5 w-5" />
          </Button>
        </Link>
      </div>

      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-slate-800 dark:text-slate-100">
            Detective of the Mind
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Your CBT Journal & Analysis Tool
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/entry" className="block">
            <Button
              size="lg"
              className="w-full h-20 text-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <Plus className="mr-2 h-6 w-6" />
              New Entry
            </Button>
          </Link>

          <Link href="/history" className="block">
            <Button
              variant="outline"
              size="lg"
              className="w-full h-16 text-lg shadow hover:shadow-md transition-shadow"
            >
              <BookOpen className="mr-2 h-5 w-5" />
              View History
            </Button>
          </Link>
        </div>

        <div className="text-center text-sm text-slate-500 dark:text-slate-400 pt-8">
          <p>Track your thoughts, emotions, and cognitive patterns</p>
        </div>
      </div>
    </main>
  );
}
