🗺️ React 地图策略游戏开发指南 (TODO List)
本项目是一个基于 React + TypeScript 的六边形网格策略游戏。核心玩法包括地形生成、建城、资源开发和人口增长。

📅 第一阶段：基础设施与地图渲染 (基础)
[x] 项目初始化：使用 Vite + TS + Tailwind CSS。

[x] 数据结构定义：定义 Tile 接口与 TerrainType 枚举。

[x] 地图生成算法：实现基于 Simplex Noise 的地形生成逻辑。

[x] 六边形渲染核心：

[x] 引入 react-hexgrid。

[x] 编写 HexGrid 组件，根据生成的 Tile[] 渲染不同颜色的地块。

[x] 实现地图的缩放与平移预览。

📅 第二阶段：状态管理与交互 (核心)
[x] 全局状态搭建 (Zustand)：

[x] 存储 tiles 数组、selectedTileId。

[x] 编写 updateTile 的 Action。

[x] 交互逻辑实现：

[x] 点击地块高亮显示。

[x] 开发详情面板（InfoPanel），显示当前地块地形、坐标。

[x] 建城系统：

[x] 实现 buildCity 函数。

[x] 校验逻辑：仅限 GRASSLAND, HILL, WASTELAND 类型地块。

[x] 建城后，地块 improvement 变为 CITY，owner 设为当前玩家。

[ ] 将详情面板迁移到右侧为一个困难点（多次尝试均失败）

📅 第三阶段：城市扩张与资源开发 (玩法)
[ ] 邻居判定逻辑：

[ ] 编写 getNeighbors(q, r) 函数。

[ ] 实现“只能在城市相邻地块建造农田/矿井”的校验逻辑。

[ ] 建筑功能实现：

[ ] 在城市周边地块新建 FARM（农田）或 MINE（矿产）。

[ ] 视觉反馈：在六边形中显示文字标签或图标。

[ ] 人口增长系统：

[ ] 实现 gameLoop（回合制或实时）。

[ ] 逻辑：Population = Base + (Farms * Factor)。

📅 第四阶段：保存与优化 (完善)
[ ] 数据持久化：

[ ] “保存地图”功能：将当前状态导出为 JSON。

[ ] “加载地图”功能：从 JSON 文件恢复游戏进度。

[ ] 视觉效果增强：

[ ] 使用颜色渐变或简单的 SVG 图标替换纯色。

[ ] 添加战争迷雾（Fog of War）基础代码。

[ ] 性能优化：

[ ] 针对大地图使用 React.memo 优化地块渲染。

🛠 关键技术栈参考
框架: React 18 (TypeScript)

状态管理: Zustand

地图数学: Axial Coordinates (q, r)

UI 组件库: Tailwind CSS

渲染引擎: SVG (via react-hexgrid)
