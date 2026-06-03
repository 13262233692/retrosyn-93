## 1. 架构设计

```mermaid
graph TD
    A["前端 React 应用"] --> B["3D分子渲染 (Three.js)"]
    A --> C["路线树可视化 (D3.js)"]
    A --> D["分子编辑器 (SMILES解析)"]
    A --> E["API服务层"]
    E --> F["逆合成预测服务 (Mock)"]
    E --> G["反应条件数据库 (Mock)"]
    F --> H["模板匹配算法"]
    G --> I["反应条件JSON数据"]
```

## 2. 技术描述
- **前端**：React@18 + TypeScript + Vite + TailwindCSS@3
- **3D渲染**：Three.js + @react-three/fiber + @react-three/drei
- **可视化**：D3.js (树状图)
- **化学信息学**：RDKit.js (SMILES解析、分子操作)
- **状态管理**：Zustand
- **路由**：React Router@6
- **后端**：无后端架构，使用Mock数据模拟AI预测
- **数据存储**：LocalStorage (用户历史记录)

## 3. 路由定义
| 路由 | 页面组件 | 功能说明 |
|------|---------|---------|
| / | HomePage | 主页面 - 分子编辑、3D预览 |
| /analysis | AnalysisPage | 逆合成分析 - 路线树展示 |
| /history | HistoryPage | 历史记录 |

## 4. 数据模型

### 4.1 分子数据模型
```typescript
interface Molecule {
  id: string;
  smiles: string;
  name?: string;
  formula?: string;
  molecularWeight?: number;
}
```

### 4.2 反应节点模型
```typescript
interface ReactionNode {
  id: string;
  type: 'product' | 'reactant' | 'reaction';
  molecule?: Molecule;
  reaction?: {
    name: string;
    reagents: string[];
    solvent: string;
    temperature: string;
    time: string;
    yield: string;
    references?: string[];
  };
  children: ReactionNode[];
  isExpanded: boolean;
}
```

### 4.3 分析记录模型
```typescript
interface AnalysisRecord {
  id: string;
  targetMolecule: Molecule;
  routes: ReactionNode[];
  createdAt: string;
  updatedAt: string;
}
```

### 4.4 API接口定义
```typescript
// 逆合成预测请求
interface RetrosynthesisRequest {
  smiles: string;
  maxDepth?: number;
  maxRoutes?: number;
}

// 逆合成预测响应
interface RetrosynthesisResponse {
  success: boolean;
  target: Molecule;
  routes: ReactionNode[];
  metadata: {
    totalRoutes: number;
    processingTime: number;
  };
}

// 反应条件查询
interface ReactionConditionRequest {
  reactionName: string;
}

interface ReactionConditionResponse {
  name: string;
  typicalConditions: Array<{
    reagents: string[];
    solvent: string;
    temperature: string;
    catalyst?: string;
    notes?: string;
  }>;
}
```

## 5. 组件架构

```mermaid
graph TD
    App --> Router
    Router --> HomePage
    Router --> AnalysisPage
    Router --> HistoryPage
    
    HomePage --> MoleculeEditor
    HomePage --> MoleculeViewer3D
    HomePage --> AnalysisControls
    
    AnalysisPage --> RouteTree
    AnalysisPage --> ReactionDetailPanel
    AnalysisPage --> RouteSelector
    
    HistoryPage --> HistoryList
    HistoryPage --> SearchFilter
    
    MoleculeViewer3D --> ThreeCanvas
    MoleculeViewer3D --> MoleculeControls
    
    RouteTree --> TreeNode
    RouteTree --> TreeEdge
```

## 6. 核心模块说明

### 6.1 分子编辑模块
- **SMILES输入验证**：实时验证SMILES字符串有效性
- **快捷分子选择**：预设常用药物分子和中间体
- **分子信息显示**：显示分子式、分子量等基本信息

### 6.2 3D可视化模块
- **分子结构渲染**：球棍模型、空间填充模型切换
- **交互控制**：旋转、缩放、平移、自动旋转
- **原子高亮**：鼠标悬停显示原子信息

### 6.3 逆合成预测模块
- **模板匹配算法**：基于反应规则库的逆合成分析
- **多路线生成**：生成多条可能的合成路线
- **路线评分**：基于步骤数、产率等因素的路线评分

### 6.4 路线树渲染模块
- **交互式树状图**：可展开/折叠节点
- **节点详情**：点击节点显示分子或反应详情
- **导出功能**：导出路线图为图片或SVG

### 6.5 反应条件查询模块
- **条件数据库**：常见反应的典型条件
- **多方案展示**：展示同一反应的多种条件方案
- **参考文献**：关联原始文献信息
