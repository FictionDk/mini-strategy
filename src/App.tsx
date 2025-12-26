import { useState, useMemo } from 'react';
import { generateMapData, type Tile } from './utils/mapGenerator';
import MapDisplay from './components/Map/MapDisplay';
import { useGameStore } from './store/useGameStore';
import InfoPanel from './components/UI/InfoPanel';

function App() {
  // 1. 初始化地图数据（使用 useMemo 保证只在点击按钮时重新生成）
  const { tiles, selectedTileId, updateTile, setSelectedTile } = useGameStore();
  useMemo(() => {
    if (tiles.length === 0) {
      useGameStore.setState({ tiles: generateMapData(8) });
    }
  }, [tiles]);
  
  const handleRefreshMap = () => {
    useGameStore.setState({ tiles: generateMapData(8), selectedTileId: null });
  };

  // 查找当前选中的地块数据
  const selectedTile = useMemo(() => 
    tiles.find(t => t.id === selectedTileId), 
    [tiles, selectedTileId]
  );

  const handleTileClick = (tile: Tile) => {
    setSelectedTile(tile.id);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col p-8">
      <header className="mb-6 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Hex Strategy Engine</h1>
        <button 
          onClick={handleRefreshMap}
          className="bg-blue-600 text-white px-4 py-2 rounded shadow hover:bg-blue-700"
        >
          重新生成地图
        </button>
      </header>

      <main className="flex flex-row gap-6 w-full p-4 flex-1">
        {/* 左侧：地图区域 */}
        <div className="flex-1 min-w-0">
          <MapDisplay 
            tiles={tiles} 
            onTileClick={handleTileClick} 
            selectedTileId={selectedTileId}
          />
        </div>
        {/* 右侧：信息面板区域 */}
        <InfoPanel />
      </main>
    </div>
  );
}

export default App;
