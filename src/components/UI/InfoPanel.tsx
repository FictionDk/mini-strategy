import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { TerrainType } from '../../utils/mapGenerator';

const getTerrainIcon = (type: TerrainType): string => {
  switch (type) {
    case TerrainType.WASTELAND: return '🏜️';
    case TerrainType.GRASSLAND: return '🌾';
    case TerrainType.HILL: return '⛰️';
    case TerrainType.MOUNTAIN: return '🏔️';
    case TerrainType.RIVER: return '🌊';
    case TerrainType.DESERT: return '🏜️';
    case TerrainType.LAKE: return '💧';
    default: return '🌍';
  }
};

const InfoPanel: React.FC = () => {
  const selectedTileId = useGameStore((state) => state.selectedTileId);
  const tiles = useGameStore((state) => state.tiles);
  const selectedTile = selectedTileId ? tiles.find(tile => tile.id === selectedTileId) : null;

  if (!selectedTile) {
    return (
      <div className="w-80 bg-white shadow-xl rounded-2xl p-6 border border-gray-200">
        <div className="flex items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">地块详情</h2>
        </div>
        <p className="text-gray-400 italic">请点击地块查看信息</p>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white shadow-xl rounded-2xl p-6 border border-gray-200">
      <div className="flex items-center mb-4">
        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
          <span className="text-lg">{getTerrainIcon(selectedTile.type)}</span>
        </div>
        <h2 className="text-xl font-bold text-gray-800">地块详情</h2>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center">
          <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
          <span className="font-semibold text-gray-700">坐标:</span>
          <span className="ml-2 text-gray-600">({selectedTile.q}, {selectedTile.r})</span>
        </div>
        
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: '#2c3e50' }}></div>
          <span className="font-semibold text-gray-700">地形:</span>
          <span className="ml-2 text-gray-600">{selectedTile.type}</span>
          <span className="ml-2 text-lg">{getTerrainIcon(selectedTile.type)}</span>
        </div>
        
        {selectedTile.improvement && (
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
            <span className="font-semibold text-gray-700">建筑:</span>
            <span className="ml-2 text-gray-600">{selectedTile.improvement}</span>
          </div>
        )}
        
        <div className="flex items-center">
          <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
          <span className="font-semibold text-gray-700">人口:</span>
          <span className="ml-2 text-gray-600">{selectedTile.population}</span>
        </div>
      </div>
      
      <hr className="my-4 border-gray-200" />
      
      <div className="pt-2">
        <button 
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 disabled:bg-gray-300 transition-colors font-medium"
          onClick={() => {
            if (!selectedTile) return;
            
            // Check if the tile is buildable
            const buildableTerrains = [
              TerrainType.WASTELAND,
              TerrainType.GRASSLAND,
              TerrainType.HILL
            ];
            
            if (!buildableTerrains.includes(selectedTile.type)) {
              alert('只能在荒原、草地或丘陵上建城！');
              return;
            }
            
            // Update the tile to have a city
            useGameStore.getState().updateTile(selectedTile.id, {
              improvement: 'CITY',
              owner: 'PLAYER_1',
              population: 1
            });
          }}
          disabled={!selectedTile || selectedTile.improvement === 'CITY'}
        >
          在此建城
        </button>
      </div>
    </div>
  );
};

export default InfoPanel;
