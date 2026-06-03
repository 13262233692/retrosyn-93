import { create } from 'zustand';
import { Molecule, ReactionNode, ViewMode, AnalysisRecord, SortCriteria, RouteScore } from '../types';
import { performRetrosynthesis } from '../services/mockData';
import { sortRoutes, calculateRouteScore } from '../services/costCalculator';

interface AppState {
  currentMolecule: Molecule | null;
  setCurrentMolecule: (molecule: Molecule | null) => void;
  
  routes: ReactionNode[];
  setRoutes: (routes: ReactionNode[]) => void;
  selectedRouteIndex: number;
  setSelectedRouteIndex: (index: number) => void;
  
  sortCriteria: SortCriteria;
  setSortCriteria: (criteria: SortCriteria) => void;
  
  getScoredRoutes: () => { route: ReactionNode; score: RouteScore }[];
  getCurrentRouteScore: () => RouteScore | null;
  
  isAnalyzing: boolean;
  analysisError: string | null;
  
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  
  selectedReactionNode: ReactionNode | null;
  setSelectedReactionNode: (node: ReactionNode | null) => void;
  
  analysisHistory: AnalysisRecord[];
  addToHistory: (record: AnalysisRecord) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
  loadHistory: () => void;
  
  performAnalysis: (smiles: string, maxDepth?: number, maxRoutes?: number) => Promise<void>;
  toggleNodeExpand: (nodeId: string) => void;
}

const toggleNodeExpandRecursive = (nodes: ReactionNode[], nodeId: string): ReactionNode[] => {
  return nodes.map((node) => {
    if (node.id === nodeId) {
      return { ...node, isExpanded: !node.isExpanded };
    }
    if (node.children.length > 0) {
      return {
        ...node,
        children: toggleNodeExpandRecursive(node.children, nodeId),
      };
    }
    return node;
  });
};

export const useAppStore = create<AppState>((set, get) => ({
  currentMolecule: null,
  setCurrentMolecule: (molecule) => set({ currentMolecule: molecule }),

  routes: [],
  setRoutes: (routes) => set({ routes }),
  selectedRouteIndex: 0,
  setSelectedRouteIndex: (index) => set({ selectedRouteIndex: index }),

  sortCriteria: 'overall',
  setSortCriteria: (criteria) => set({ sortCriteria: criteria, selectedRouteIndex: 0 }),

  getScoredRoutes: () => {
    const routes = get().routes;
    const criteria = get().sortCriteria;
    return sortRoutes(routes, criteria);
  },

  getCurrentRouteScore: () => {
    const routes = get().routes;
    const index = get().selectedRouteIndex;
    if (!routes[index]) return null;
    return calculateRouteScore(routes[index]);
  },

  isAnalyzing: false,
  analysisError: null,

  viewMode: {
    mode: 'ballstick',
    showHydrogens: true,
    autoRotate: true,
  },
  setViewMode: (mode) => set({ viewMode: mode }),

  selectedReactionNode: null,
  setSelectedReactionNode: (node) => set({ selectedReactionNode: node }),

  analysisHistory: [],
  addToHistory: (record) => {
    const history = [record, ...get().analysisHistory].slice(0, 50);
    set({ analysisHistory: history });
    localStorage.setItem('retrosynthesis-history', JSON.stringify(history));
  },
  removeFromHistory: (id) => {
    const history = get().analysisHistory.filter((r) => r.id !== id);
    set({ analysisHistory: history });
    localStorage.setItem('retrosynthesis-history', JSON.stringify(history));
  },
  clearHistory: () => {
    set({ analysisHistory: [] });
    localStorage.removeItem('retrosynthesis-history');
  },
  loadHistory: () => {
    const saved = localStorage.getItem('retrosynthesis-history');
    if (saved) {
      try {
        set({ analysisHistory: JSON.parse(saved) });
      } catch {
        console.error('Failed to load history');
      }
    }
  },

  performAnalysis: async (smiles: string, maxDepth = 3, maxRoutes = 2) => {
    set({ isAnalyzing: true, analysisError: null });
    try {
      const result = await performRetrosynthesis(smiles, maxDepth, maxRoutes);
      set({
        currentMolecule: result.target,
        routes: result.routes,
        isAnalyzing: false,
        selectedRouteIndex: 0,
      });

      const record: AnalysisRecord = {
        id: Date.now().toString(),
        targetMolecule: result.target,
        routes: result.routes,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      get().addToHistory(record);
    } catch (error) {
      set({
        isAnalyzing: false,
        analysisError: error instanceof Error ? error.message : '分析失败',
      });
    }
  },

  toggleNodeExpand: (nodeId: string) => {
    const routes = get().routes;
    const newRoutes = routes.map((route) => ({
      ...route,
      children: toggleNodeExpandRecursive(route.children, nodeId),
    }));
    set({ routes: newRoutes });
  },
}));
