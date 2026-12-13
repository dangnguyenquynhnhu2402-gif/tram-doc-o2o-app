import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { HERITAGE_ITEMS, type HeritageItem } from './data/heritageData';
import { smoothScrollTo } from './utils/smoothScroll';
import { HeroSection } from './components/HeroSection';
import { StationsOverview } from './components/StationsOverview';
import { HeritageMapSection } from './components/HeritageMapSection';
import { TramDocLibrary } from './components/TramDocLibrary';
import { BookReaderO2OModal } from './components/BookReaderO2OModal';
import { TramNgamStudio, type WorksheetRecord } from './components/TramNgamStudio';
import { TramHanhStudio, type CreationRecord } from './components/TramHanhStudio';
import { CoNttAssistant } from './components/CoNttAssistant';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedPlaceId, setSelectedPlaceId] = useState<string>(HERITAGE_ITEMS[0].id);
  const [criticalBookId, setCriticalBookId] = useState<string>(HERITAGE_ITEMS[0].id);

  const [activeBookItem, setActiveBookItem] = useState<HeritageItem | null>(null);
  const [activeBookTab, setActiveBookTab] = useState<'read' | '3d' | 'borrow'>('read');

  const [worksheets, setWorksheets] = useState<WorksheetRecord[]>([]);
  const [creations, setCreations] = useState<CreationRecord[]>([]);
  const [toastMsg, setToastMsg] = useState<string>('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = window.setTimeout(() => setToastMsg(''), 3200);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const fetchAllData = useCallback(async () => {
    try {
      const [wsRes, crRes] = await Promise.all([
        fetch('/api/worksheets'),
        fetch('/api/creations'),
      ]);

      if (wsRes.ok) {
        const d = await wsRes.json();
        setWorksheets(d.worksheets || []);
      }
      if (crRes.ok) {
        const d = await crRes.json();
        setCreations(d.creations || []);
      }
    } catch {
      // Keep graceful defaults if offline
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  const trackEvent = useCallback(
    async (type: 'preview_read' | 'qr_or_map_locate') => {
      try {
        await fetch('/api/analytics/event', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type }),
        });
      } catch {
        // ignore
      }
    },
    []
  );

  const handleOpenBook = useCallback(
    (item: HeritageItem, tab: 'read' | '3d' | 'borrow' = 'read') => {
      setActiveBookItem(item);
      setActiveBookTab(tab);
      if (tab === 'read') {
        trackEvent('preview_read');
      }
    },
    [trackEvent]
  );

  const handleBookTabChange = useCallback(
    (tab: 'read' | '3d' | 'borrow') => {
      setActiveBookTab(tab);
      if (tab === 'read') {
        trackEvent('preview_read');
      }
    },
    [trackEvent]
  );

  const handleOpenCritical = useCallback((item: HeritageItem) => {
    setCriticalBookId(item.id);
    smoothScrollTo('#tram-ngam');
  }, []);

  const handleJumpToMap = () => {
    smoothScrollTo('#ban-do-gps');
  };

  const handleJumpToTramDoc = () => {
    smoothScrollTo('#tram-doc');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fcf7e6] text-[#1e2d34] print:hidden">
        {/* Silky scroll progress indicator along top edge */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#CB0804] via-[#F9A43E] to-[#1E4352]"
        />

        <main>
          <HeroSection
            onJumpToTramDoc={handleJumpToTramDoc}
            onJumpToMap={handleJumpToMap}
          />

          <StationsOverview />

          <HeritageMapSection
            selectedPlaceId={selectedPlaceId}
            onSelectPlace={setSelectedPlaceId}
            onOpenBook={handleOpenBook}
            onOpenCritical={handleOpenCritical}
            onTrackMapEvent={() => trackEvent('qr_or_map_locate')}
            onNotify={showToast}
          />

          <TramDocLibrary
            onOpenBook={handleOpenBook}
            onOpenCritical={handleOpenCritical}
            onNotify={showToast}
          />

          <TramNgamStudio
            selectedBookId={criticalBookId}
            onSelectBookId={setCriticalBookId}
            worksheets={worksheets}
            onWorksheetSaved={fetchAllData}
            onNotify={showToast}
          />

          <TramHanhStudio
            creations={creations}
            onCreationPublished={fetchAllData}
            onNotify={showToast}
          />
        </main>

        <Footer />

        <BookReaderO2OModal
          item={activeBookItem}
          activeTab={activeBookTab}
          onTabChange={handleBookTabChange}
          onClose={() => setActiveBookItem(null)}
          onBorrowSuccess={fetchAllData}
          onOpenCritical={handleOpenCritical}
          onNotify={showToast}
        />

        <CoNttAssistant />

        <AnimatePresence>
          {toastMsg && (
            <motion.div
              key="global-toast"
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full border border-[#d5b77f]/40 bg-[#142b36] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] shadow-xl"
            >
              {toastMsg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
