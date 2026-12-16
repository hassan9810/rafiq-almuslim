import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { AppLayout } from "./components/AppLayout";
import { useAppStore } from "./store/useAppStore";
import Index from "./pages/Index";

const QuranPage = lazy(() => import("./pages/QuranPage"));
const RecitersPage = lazy(() => import("./pages/RecitersPage"));
const SurahReader = lazy(() => import("./pages/SurahReader"));
const MushafPage = lazy(() => import("./pages/MushafPage"));
const TextMushafPage = lazy(() => import("./pages/TextMushafPage"));
const PrayerTimesPage = lazy(() => import("./pages/PrayerTimesPage"));
const QiblaPage = lazy(() => import("./pages/QiblaPage"));
const RadioPage = lazy(() => import("./pages/RadioPage"));
const TafsirPage = lazy(() => import("./pages/TafsirPage"));
const TafsirComparePage = lazy(() => import("./pages/TafsirComparePage"));
const ZakatPage = lazy(() => import("./pages/ZakatPage"));
const VideoGeneratorPage = lazy(() => import("./pages/VideoGeneratorPage"));
const HadithPage = lazy(() => import("./pages/HadithPage"));
const AzkarPage = lazy(() => import("./pages/AzkarPage"));
const HisnMuslimPage = lazy(() => import("./pages/HisnMuslimPage"));
const TranslationsPage = lazy(() => import("./pages/TranslationsPage"));
const TranslationReaderPage = lazy(() => import("./pages/TranslationReaderPage"));
const E3rabPage = lazy(() => import("./pages/E3rabPage"));
const AyahByAyahPage = lazy(() => import("./pages/AyahByAyahPage"));
const BookmarksPage = lazy(() => import("./pages/BookmarksPage"));
const SearchPage = lazy(() => import("./pages/SearchPage"));
const MemorizationPage = lazy(() => import("./pages/MemorizationPage"));
const ReadingPlanPage = lazy(() => import("./pages/ReadingPlanPage"));
const TasbeehPage = lazy(() => import("./pages/TasbeehPage"));
const ShareAyahPage = lazy(() => import("./pages/ShareAyahPage"));
const NotFound = lazy(() => import("./pages/NotFound"));
const CalendarPage = lazy(() => import("./pages/CalendarPage"));
const TilawahPage = lazy(() => import("./pages/TilawahPage"));

const queryClient = new QueryClient();

const App = () => {
  const theme = useAppStore((state) => state.theme);

  // Apply theme on initial load and when it changes
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Suspense fallback={<div className="min-h-[60vh] bg-background" />}>
            <Routes>
              <Route element={<AppLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/quran" element={<QuranPage />} />
            <Route path="/reciters" element={<RecitersPage />} />
            <Route path="/quran/:surahNumber" element={<SurahReader />} />
            <Route path="/mushaf" element={<MushafPage />} />
            <Route path="/mushaf-text" element={<TextMushafPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/tafsir" element={<TafsirPage />} />
            <Route path="/tafsir-compare" element={<TafsirComparePage />} />
            <Route path="/zakat" element={<ZakatPage />} />
            <Route path="/video-generator" element={<VideoGeneratorPage />} />
            <Route path="/hadith" element={<HadithPage />} />
            <Route path="/azkar" element={<AzkarPage />} />
            <Route path="/hisn-muslim" element={<HisnMuslimPage />} />
            <Route path="/translations" element={<TranslationsPage />} />
            <Route path="/translations/:translationKey/:surahNumber" element={<TranslationReaderPage />} />
            <Route path="/e3rab" element={<E3rabPage />} />
            <Route path="/ayah-player" element={<AyahByAyahPage />} />
            <Route path="/ayah-player/:surahNumber" element={<AyahByAyahPage />} />
            <Route path="/prayer-times" element={<PrayerTimesPage />} />
            <Route path="/qibla" element={<QiblaPage />} />
            <Route path="/radio" element={<RadioPage />} />
            <Route path="/memorization" element={<MemorizationPage />} />
            <Route path="/reading-plan" element={<ReadingPlanPage />} />
            <Route path="/tasbeeh" element={<TasbeehPage />} />
            <Route path="/share-ayah" element={<ShareAyahPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/tilawah" element={<TilawahPage />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
  </ErrorBoundary>
  );
};

export default App;