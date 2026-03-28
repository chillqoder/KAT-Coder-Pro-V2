'use client';

import { useStore } from '@/lib/store';

export default function ModalViewer() {
  const isModalOpen = useStore((s) => s.isModalOpen);
  const modalItem = useStore((s) => s.modalItem);
  const closeModal = useStore((s) => s.closeModal);

  if (!isModalOpen || !modalItem) return null;

  const jsonStr = JSON.stringify(modalItem.original, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonStr);
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) closeModal();
  };

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-zinc-200">
          <h2 className="text-lg font-semibold">JSON Preview</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="px-3 py-1.5 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
            >
              Copy
            </button>
            <button
              onClick={closeModal}
              className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
        <pre className="flex-1 overflow-auto p-4 text-sm font-mono text-zinc-800 bg-zinc-50">
          {jsonStr}
        </pre>
      </div>
    </div>
  );
}
