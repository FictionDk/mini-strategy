import { createNoise2D } from 'simplex-noise';

// 1. 定义地形枚举和属性
export enum TerrainType {
  WASTELAND = 'WASTELAND', // 荒原
  GRASSLAND = 'GRASSLAND', // 草地
  HILL = 'HILL',           // 丘陵
  MOUNTAIN = 'MOUNTAIN',   // 高山
  RIVER = 'RIVER',         // 河流
  DESERT = 'DESERT',       // 沙漠
  LAKE = 'LAKE'            // 湖泊
}

export interface Tile {
  id: string;
  q: number;
  r: number;
  type: TerrainType;
  owner: string | null;      // 国家归属
  improvement: 'CITY' | 'FARM' | 'MINE' | null;
  population: number;
}

// 2. 噪声值到地形的映射逻辑
const getTerrainFromNoise = (noiseValue: number): TerrainType => {
  // noiseValue 范围通常在 -1 到 1 之间
  if (noiseValue < -0.4) return TerrainType.LAKE;      // 低洼处为湖泊
  if (noiseValue < -0.2) return TerrainType.WASTELAND; // 边缘为荒原
  if (noiseValue < 0.2) return TerrainType.GRASSLAND;  // 中间广阔地带为草地
  if (noiseValue < 0.5) return TerrainType.HILL;       // 稍高处为丘陵
  return TerrainType.MOUNTAIN;                        // 最高处为高山
};

// 3. 核心生成函数
export const generateMapData = (radius: number): Tile[] => {
  const tiles: Tile[] = [];
  const noise2D = createNoise2D(); // 创建噪声生成器
  const scale = 0.15; // 噪声缩放系数，值越小地形越“平滑/大块”

  for (let q = -radius; q <= radius; q++) {
    for (let r = Math.max(-radius, -q - radius); r <= Math.min(radius, -q + radius); r++) {
      
      // 使用噪声函数决定地形
      const nx = q * scale;
      const ny = r * scale;
      let type = getTerrainFromNoise(noise2D(nx, ny));

      // 随机注入沙漠或河流的逻辑（可选增强）
      if (type === TerrainType.GRASSLAND && Math.random() > 0.92) {
        type = TerrainType.DESERT;
      }

      tiles.push({
        id: `${q},${r}`,
        q,
        r,
        type,
        owner: null,
        improvement: null,
        population: 0
      });
    }
  }
  return tiles;
};

// 4. 导出地形颜色配置供 UI 使用
export const TERRAIN_CONFIG: Record<TerrainType, { color: string; buildable: boolean }> = {
  [TerrainType.WASTELAND]: { color: '#d5dbdb', buildable: true },
  [TerrainType.GRASSLAND]: { color: '#68df9bff', buildable: true },
  [TerrainType.HILL]: { color: '#568b81ff', buildable: true },
  [TerrainType.MOUNTAIN]: { color: '#566573', buildable: false },
  [TerrainType.RIVER]: { color: '#5dade2', buildable: false },
  [TerrainType.DESERT]: { color: '#f5e4a3ff', buildable: true },
  [TerrainType.LAKE]: { color: '#76c0f1ff', buildable: false },
};