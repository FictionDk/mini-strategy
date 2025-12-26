import React, { useState, useRef, useCallback, useEffect } from 'react';
import { HexGrid, Layout, Hexagon, Text, Pattern } from 'react-hexgrid';
import { type Tile, TerrainType, TERRAIN_CONFIG } from '../../utils/mapGenerator';

interface MapDisplayProps {
  tiles: Tile[];
  onTileClick: (tile: Tile) => void;
  selectedTileId: string | null;
}

const MapDisplay: React.FC<MapDisplayProps> = ({ tiles, onTileClick, selectedTileId }) => {
  const [scale, setScale] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startDrag, setStartDrag] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // 键盘控制地图移动
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 防止页面滚动
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }

      const step = 20; // 每次移动的像素值
      switch (e.key) {
        case 'ArrowUp':
          setTranslate(prev => ({ ...prev, y: prev.y + step }));
          break;
        case 'ArrowDown':
          setTranslate(prev => ({ ...prev, y: prev.y - step }));
          break;
        case 'ArrowLeft':
          setTranslate(prev => ({ ...prev, x: prev.x + step }));
          break;
        case 'ArrowRight':
          setTranslate(prev => ({ ...prev, x: prev.x - step }));
          break;
      }
    };

    // 添加键盘事件监听器
    window.addEventListener('keydown', handleKeyDown);

    // 清理函数
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(prev => Math.max(0.5, Math.min(prev * delta, 3)));
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) { // Only left mouse button
      setIsDragging(true);
      setStartDrag({ x: e.clientX, y: e.clientY });
    }
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging) {
      // 修正拖拽方向：使地图移动方向与鼠标拖拽方向一致
      setTranslate(prev => ({
        x: prev.x + (e.clientX - startDrag.x),
        y: prev.y + (e.clientY - startDrag.y)
      }));
      // 更新起始位置为当前鼠标位置，确保下一次移动计算正确
      setStartDrag({ x: e.clientX, y: e.clientY });
    }
  }, [isDragging, startDrag]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  // Calculate viewBox based on scale and translate
  const viewBoxWidth = 100 / scale;
  const viewBoxHeight = 100 / scale;
  const viewBoxX = -50 + (translate.x * viewBoxWidth) / 800;
  const viewBoxY = -50 + (translate.y * viewBoxHeight) / 600;

  return (
    <div 
      className="w-full h-full bg-slate-900 p-4 rounded-xl overflow-hidden cursor-grab active:cursor-grabbing"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      ref={containerRef}
    >
      <HexGrid 
        width={800} 
        height={600} 
        viewBox={`${viewBoxX} ${viewBoxY} ${viewBoxWidth} ${viewBoxHeight}`}
      >
        <Layout size={{ x: 6 * scale, y: 6 * scale }} flat={true} spacing={1.05} origin={{ x: 0, y: 0 }}>
          {tiles.map((tile) => {
            const isSelected = selectedTileId === tile.id;
            const config = TERRAIN_CONFIG[tile.type];
            
            // 动态计算当前缩放下的顶点，确保 clipPath 随地图缩放
            const s = 6 * scale;
            const h = s * Math.sqrt(3) / 2; // 六边形的高度的一半
            const points = `${s},0 ${s/2},${h} ${-s/2},${h} ${-s},0 ${-s/2},${-h} ${s/2},${-h}`;

            return (
              <Hexagon
                key={tile.id}
                q={tile.q}
                r={tile.r}
                s={-tile.q - tile.r}
                onClick={() => onTileClick(tile)}
                cellStyle={{
                  fill: config.color,
                  stroke: isSelected ? '#ffffff' : '#2c3e50',
                  strokeWidth: isSelected ? 1.5 : 0.1,
                  transition: 'all 0.2s'
                }}
                className="cursor-pointer hover:opacity-80"
              >
                {tile.improvement === 'CITY' && (
                  <g>
                    <defs>
                      <clipPath id={`clip-${tile.id}`}>
                        {/* 使用动态生成的 points，保证裁剪区域与六边形完全重合 */}
                        <polygon points={points} />
                      </clipPath>
                    </defs>

                    <image
                      href="/town.png"
                      x={-s} 
                      y={-h} // y 偏移应该是高度的一半，这样能垂直居中
                      width={s * 2}
                      height={h * 2}
                      clipPath={`url(#clip-${tile.id})`}
                      preserveAspectRatio="xMidYMid slice"
                      style={{ pointerEvents: 'none' }}
                    />
                  </g>
                )}
              </Hexagon>
            );
          })}
        </Layout>
      </HexGrid>
    </div>
  );
};

export default MapDisplay;
