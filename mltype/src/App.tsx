import { useCallback, useEffect, useState } from "react";
import { Cheatsheet } from "./components/Cheatsheet";
import { Header } from "./components/Header";
import { Practice } from "./components/Practice";
import { Stats } from "./components/Stats";
import { Topics } from "./components/Topics";
import { snippetById } from "./data/snippets";
import type { Settings, TestRecord } from "./lib/storage";
import {
  bestWpmFor,
  loadResults,
  loadSettings,
  saveResults,
  saveSettings,
} from "./lib/storage";

export type View = "practice" | "topics" | "cheatsheet" | "stats";

type Launch = { topic: string; snippetId?: string; key: number };

const VIEWS: View[] = ["practice", "topics", "cheatsheet", "stats"];

function viewFromHash(): View {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return VIEWS.find((view) => hash.startsWith(view)) ?? "practice";
}

export default function App() {
  const [view, setView] = useState<View>(viewFromHash);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [results, setResults] = useState<TestRecord[]>(loadResults);
  const [launch, setLaunch] = useState<Launch>({ topic: "mixed", key: 0 });

  useEffect(() => {
    const onHashChange = () => setView(viewFromHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const titles: Record<View, string> = {
      practice: "mltype — practice ML code",
      topics: "topics — mltype",
      cheatsheet: "cheatsheet — mltype",
      stats: "stats — mltype",
    };
    document.title = titles[view];
  }, [view]);

  const navigate = useCallback((next: View) => {
    window.location.hash = `#/${next}`;
    setView(next);
  }, []);

  const goPractice = useCallback(
    (snippetId?: string) => {
      const snippet = snippetId ? snippetById(snippetId) : undefined;
      setLaunch((current) => ({
        topic: snippet ? snippet.topic : settings.topic,
        snippetId,
        key: current.key + 1,
      }));
      if (snippet) {
        setSettings((current) => ({ ...current, topic: snippet.topic }));
      }
      navigate("practice");
    },
    [navigate, settings.topic],
  );

  const practiceTopic = useCallback(
    (topic: string) => {
      setSettings((current) => ({ ...current, topic }));
      setLaunch((current) => ({ topic, key: current.key + 1 }));
      navigate("practice");
    },
    [navigate],
  );

  const recordTest = useCallback((record: TestRecord) => {
    setResults((current) => {
      const next = [record, ...current];
      saveResults(next);
      return next;
    });
  }, []);

  const resetResults = useCallback(() => {
    if (!window.confirm("Clear all saved results from this browser?")) return;
    saveResults([]);
    setResults([]);
  }, []);

  const bestForSnippet = useCallback(
    (snippetId: string) => bestWpmFor(results, snippetId),
    [results],
  );

  return (
    <div className="app">
      <Header view={view} onNavigate={navigate} />
      <main>
        {view === "practice" ? (
          <Practice
            key={launch.key}
            launch={launch}
            settings={settings}
            onSettings={setSettings}
            onRecord={recordTest}
            bestFor={bestForSnippet}
            onNavigate={navigate}
            onUnpin={() => goPractice()}
          />
        ) : null}
        {view === "topics" ? (
          <Topics
            results={results}
            onPracticeTopic={practiceTopic}
            onPracticeSnippet={goPractice}
          />
        ) : null}
        {view === "cheatsheet" ? (
          <Cheatsheet onPracticeSnippet={goPractice} />
        ) : null}
        {view === "stats" ? (
          <Stats
            results={results}
            onReset={resetResults}
            onPracticeTopic={practiceTopic}
          />
        ) : null}
      </main>
      <footer className="site-footer">
        mltype · snippets follow the HSGuide2AI roadmap · results stay in this
        browser
      </footer>
    </div>
  );
}
