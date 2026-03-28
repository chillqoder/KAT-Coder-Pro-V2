import { create } from 'zustand';

export type ImageStatus = 'loading' | 'valid' | 'broken';
export type CardStatus = 'all_valid' | 'any_valid' | 'all_broken' | 'some_broken' | 'no_images';
export type TabKey = 'all' | 'all_valid' | 'any_valid' | 'some_broken' | 'all_broken' | 'no_images' | 'selected';

export interface ImageValidationResult {
  url: string;
  status: ImageStatus;
}

export interface CardData {
  index: number;
  original: Record<string, unknown>;
  imageCandidates: string[];
  imageResults: Map<string, ImageStatus>;
  status: CardStatus;
  totalImages: number;
  validCount: number;
  brokenCount: number;
}

interface AppState {
  items: CardData[];
  urlCache: Map<string, ImageStatus>;
  selectedIndices: Set<number>;
  activeTab: TabKey;
  isModalOpen: boolean;
  modalItem: CardData | null;
  validationProgress: { validated: number; total: number };
  hasData: boolean;

  setItems: (items: CardData[]) => void;
  updateImageStatus: (index: number, url: string, status: ImageStatus) => void;
  toggleSelection: (index: number) => void;
  selectAll: (indices: number[]) => void;
  deselectAll: () => void;
  invertSelection: () => void;
  setActiveTab: (tab: TabKey) => void;
  openModal: (item: CardData) => void;
  closeModal: () => void;
  setValidationProgress: (validated: number, total: number) => void;
  setHasData: (has: boolean) => void;
  reset: () => void;
}

function computeCardStatus(
  imageResults: Map<string, ImageStatus>
): { status: CardStatus; totalImages: number; validCount: number; brokenCount: number } {
  let totalImages = 0;
  let validCount = 0;
  let brokenCount = 0;

  for (const status of imageResults.values()) {
    totalImages++;
    if (status === 'valid') validCount++;
    else if (status === 'broken') brokenCount++;
  }

  let status: CardStatus;
  if (totalImages === 0) {
    status = 'no_images';
  } else if (brokenCount === 0 && validCount > 0) {
    status = 'all_valid';
  } else if (validCount > 0 && brokenCount > 0) {
    status = 'some_broken';
  } else if (brokenCount > 0 && validCount === 0) {
    status = 'all_broken';
  } else {
    status = 'any_valid';
  }

  return { status, totalImages, validCount, brokenCount };
}

export const useStore = create<AppState>((set) => ({
  items: [],
  urlCache: new Map(),
  selectedIndices: new Set(),
  activeTab: 'all',
  isModalOpen: false,
  modalItem: null,
  validationProgress: { validated: 0, total: 0 },
  hasData: false,

  setItems: (items) => set({ items, hasData: true }),

  updateImageStatus: (index, url, status) => {
    set((state) => {
      const newItems = [...state.items];
      const card = { ...newItems[index] };
      const newResults = new Map(card.imageResults);

      if (!newResults.has(url)) {
        newResults.set(url, status);
      }

      const computed = computeCardStatus(newResults);
      newItems[index] = {
        ...card,
        imageResults: newResults,
        ...computed,
      };

      return { items: newItems, urlCache: new Map(state.urlCache).set(url, status) };
    });
  },

  toggleSelection: (index) => {
    set((state) => {
      const newSelected = new Set(state.selectedIndices);
      if (newSelected.has(index)) {
        newSelected.delete(index);
      } else {
        newSelected.add(index);
      }
      return { selectedIndices: newSelected };
    });
  },

  selectAll: (indices) => {
    set(() => ({ selectedIndices: new Set(indices) }));
  },

  deselectAll: () => {
    set({ selectedIndices: new Set() });
  },

  invertSelection: () => {
    set((state) => {
      const newSelected = new Set<number>();
      state.items.forEach((item) => {
        if (!state.selectedIndices.has(item.index)) {
          newSelected.add(item.index);
        }
      });
      return { selectedIndices: newSelected };
    });
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  openModal: (item) => set({ isModalOpen: true, modalItem: item }),

  closeModal: () => set({ isModalOpen: false, modalItem: null }),

  setValidationProgress: (validated, total) => set({ validationProgress: { validated, total } }),

  setHasData: (has) => set({ hasData: has }),

  reset: () => set({
    items: [],
    urlCache: new Map(),
    selectedIndices: new Set(),
    activeTab: 'all',
    isModalOpen: false,
    modalItem: null,
    validationProgress: { validated: 0, total: 0 },
    hasData: false,
  }),
}));
