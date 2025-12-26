import { create } from 'zustand';

// 导入 Tile 接口定义
import type { Tile } from '../utils/mapGenerator';

interface GameStore {
  tiles: Tile[];
  selectedTileId: string | null;
  updateTile: (id: string, updates: Partial<Tile>) => void;
  setSelectedTile: (id: string | null) => void;
}

export const useGameStore = create<GameStore>((set) => ({
  tiles: [],
  selectedTileId: null,
  updateTile: (id, updates) =>
    set((state) => ({
      tiles: state.tiles.map((tile) =>
        tile.id === id ? { ...tile, ...updates } : tile
      ),
    })),
  setSelectedTile: (id) => set({ selectedTileId: id }),
}));
