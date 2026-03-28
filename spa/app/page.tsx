'use client';

import { useStore } from '@/lib/store';
import UploadPanel from '@/components/UploadPanel';
import ImageValidator from '@/components/ImageValidator';
import MetricsPanel from '@/components/MetricsPanel';
import TabsBar from '@/components/TabsBar';
import CardsGrid from '@/components/CardsGrid';
import ActionBar from '@/components/ActionBar';
import ModalViewer from '@/components/ModalViewer';

export default function Home() {
  const hasData = useStore((s) => s.hasData);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-zinc-200 py-4">
        <h1 className="text-xl font-semibold text-center text-teal-700">
          JSON Image Cleaner
        </h1>
      </header>

      <main className="flex-1">
        <UploadPanel />

        {hasData && (
          <>
            <ImageValidator />
            <MetricsPanel />
            <TabsBar />
            <CardsGrid />
            <ActionBar />
          </>
        )}
      </main>

      <ModalViewer />
    </div>
  );
}
