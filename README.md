
代码结构：
```
mini-strategy/
├── public/
│   └── data/               # 存放预设地图 JSON 或 静态资源
├── src/
│   ├── assets/             # 图片、图标、地形纹理
│   ├── components/         # 纯 React 组件
│   │   ├── Map/
│   │   │   ├── HexGrid.jsx     # 地图渲染核心
│   │   │   ├── Tile.jsx        # 单个地块展示
│   │   │   └── Overlay.jsx     # 城市/建筑图层
│   │   ├── UI/
│   │   │   ├── InfoPanel.jsx   # 侧边栏地块详情
│   │   │   ├── BuildMenu.jsx   # 建造指令菜单
│   │   │   └── ResourceBar.jsx # 顶部资源/人口统计栏
│   ├── hooks/              # 自定义钩子
│   │   ├── useGameLoop.js      # 处理人口增长、资源产出的定时器
│   │   └── useMapActions.js    # 处理建城、扩建的业务逻辑
│   ├── store/              # 状态管理 (如 Zustand 或 Context)
│   │   └── useGameStore.js     # 全局游戏状态（地图数据、当前玩家）
│   ├── utils/              # 纯逻辑工具函数
│   │   ├── mapGenerator.js     # 随机地图生成算法 (Noise/Random)
│   │   ├── hexHelpers.js       # 六边形坐标换算、邻居查找
│   │   └── constants.js        # 地形属性配置、建筑消耗数据
│   ├── App.jsx             # 游戏主入口
│   └── main.jsx
├── package.json
└── tailwind.config.js      # 强烈建议使用 Tailwind 处理 UI 布局
```