import { useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import { 
  GitBranch, FlaskConical, ArrowUpDown, DollarSign, 
  Layers, Percent, Star, AlertTriangle, Leaf, Zap
} from 'lucide-react';
import { useAppStore } from '../store';
import { ReactionNode, SortCriteria } from '../types';
import { getCostCategory, getScoreRating } from '../services/costCalculator';

interface HierarchyNode {
  id: string;
  type: 'product' | 'reactant' | 'reaction' | 'starting';
  name: string;
  moleculeName?: string;
  reactionName?: string;
  children?: HierarchyNode[];
  data: ReactionNode;
}

const transformToHierarchy = (node: ReactionNode): HierarchyNode => {
  const getName = (): string => {
    if (node.molecule) {
      return node.molecule.name || node.molecule.formula || 'Molecule';
    }
    if (node.reaction) {
      return node.reaction.name;
    }
    return 'Unknown';
  };

  return {
    id: node.id,
    type: node.type,
    name: getName(),
    moleculeName: node.molecule?.name,
    reactionName: node.reaction?.name,
    children: node.isExpanded && node.children.length > 0
      ? node.children.map(transformToHierarchy)
      : undefined,
    data: node,
  };
};

const sortOptions: { criteria: SortCriteria; label: string; icon: React.ReactNode }[] = [
  { criteria: 'overall', label: '综合评分', icon: <Star className="w-4 h-4" /> },
  { criteria: 'cost', label: '成本最低', icon: <DollarSign className="w-4 h-4" /> },
  { criteria: 'steps', label: '步骤最少', icon: <Layers className="w-4 h-4" /> },
  { criteria: 'yield', label: '总产率', icon: <Percent className="w-4 h-4" /> },
];

export const RouteTree = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { 
    getScoredRoutes, 
    selectedRouteIndex, 
    setSelectedRouteIndex,
    sortCriteria,
    setSortCriteria,
    setSelectedReactionNode, 
    toggleNodeExpand, 
    isAnalyzing,
    getCurrentRouteScore,
  } = useAppStore();

  const scoredRoutes = useMemo(() => getScoredRoutes(), [getScoredRoutes, sortCriteria]);
  const currentRouteScore = getCurrentRouteScore();
  const currentScoredRoute = scoredRoutes[selectedRouteIndex];
  const currentRoute = currentScoredRoute?.route;

  const hierarchyData = useMemo(() => {
    if (!currentRoute) return null;
    return transformToHierarchy(currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    if (!svgRef.current || !hierarchyData || !containerRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const containerWidth = containerRef.current.clientWidth;
    const containerHeight = containerRef.current.clientHeight;

    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const width = containerWidth - margin.left - margin.right;
    const height = containerHeight - margin.top - margin.bottom;

    const g = svg
      .attr('width', containerWidth)
      .attr('height', containerHeight)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const root = d3.hierarchy(hierarchyData);

    const treeLayout = d3
      .tree<HierarchyNode>()
      .size([height, width - 150])
      .separation((a, b) => (a.parent === b.parent ? 1.5 : 2));

    treeLayout(root);

    g.selectAll('.link')
      .data(root.links())
      .enter()
      .append('path')
      .attr('class', 'link')
      .attr('d', (d) => {
        return `M ${d.source.y},${d.source.x}
                C ${(d.source.y + d.target.y) / 2},${d.source.x}
                  ${(d.source.y + d.target.y) / 2},${d.target.x}
                  ${d.target.y},${d.target.x}`;
      })
      .attr('fill', 'none')
      .attr('stroke', '#475569')
      .attr('stroke-width', 2)
      .style('opacity', 0)
      .transition()
      .duration(500)
      .style('opacity', 1);

    const nodes = g
      .selectAll('.node')
      .data(root.descendants())
      .enter()
      .append('g')
      .attr('class', 'node')
      .attr('transform', (d) => `translate(${d.y},${d.x})`)
      .style('cursor', 'pointer')
      .style('opacity', 0)
      .transition()
      .duration(500)
      .style('opacity', 1);

    nodes.each(function (d) {
      const node = d3.select(this);
      const nodeData = d.data;
      const hasChildren = d.data.data.children.length > 0;

      const getNodeBg = () => {
        switch (nodeData.type) {
          case 'product':
            return '#0891b2';
          case 'reaction':
            return '#7c3aed';
          case 'starting':
            return '#16a34a';
          default:
            return '#475569';
        }
      };

      node
        .append('rect')
        .attr('rx', 8)
        .attr('ry', 8)
        .attr('x', -10)
        .attr('y', -20)
        .attr('width', 140)
        .attr('height', 40)
        .attr('fill', getNodeBg())
        .attr('opacity', 0.9)
        .style('filter', 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))');

      node
        .append('text')
        .attr('dx', 10)
        .attr('dy', 5)
        .attr('text-anchor', 'start')
        .attr('fill', '#ffffff')
        .attr('font-size', '11px')
        .attr('font-weight', '600')
        .text(nodeData.name.substring(0, 16) + (nodeData.name.length > 16 ? '...' : ''));

      node
        .append('text')
        .attr('dx', 10)
        .attr('dy', 18)
        .attr('text-anchor', 'start')
        .attr('fill', 'rgba(255,255,255,0.6)')
        .attr('font-size', '9px')
        .text(nodeData.type === 'reaction' ? '反应' : nodeData.type === 'starting' ? '原料' : '产物');

      if (hasChildren) {
        node
          .append('circle')
          .attr('cx', 120)
          .attr('cy', 0)
          .attr('r', 10)
          .attr('fill', 'rgba(255,255,255,0.2)')
          .attr('stroke', 'rgba(255,255,255,0.5)')
          .attr('stroke-width', 1);

        node
          .append('text')
          .attr('dx', 120)
          .attr('dy', 4)
          .attr('text-anchor', 'middle')
          .attr('fill', '#ffffff')
          .attr('font-size', '12px')
          .attr('font-weight', 'bold')
          .text(d.data.data.isExpanded ? '−' : '+');
      }

      node.on('click', (event) => {
        event.stopPropagation();
        if (hasChildren) {
          toggleNodeExpand(d.data.id);
        } else {
          setSelectedReactionNode(d.data.data);
        }
      });
    });
  }, [hierarchyData, toggleNodeExpand, setSelectedReactionNode]);

  if (isAnalyzing) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl p-6 flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-16 h-16 border-4 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin mb-4" />
        <p className="text-white font-medium">正在进行逆合成分析...</p>
        <p className="text-slate-400 text-sm mt-2">AI模型正在预测可能的合成路线</p>
      </div>
    );
  }

  if (!currentRoute || scoredRoutes.length === 0) {
    return (
      <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl p-6 flex flex-col items-center justify-center min-h-[400px]">
        <div className="p-4 bg-slate-700/50 rounded-full mb-4">
          <GitBranch className="w-12 h-12 text-slate-500" />
        </div>
        <p className="text-white font-medium">暂无合成路线</p>
        <p className="text-slate-400 text-sm mt-2">输入分子并开始分析以查看结果</p>
      </div>
    );
  }

  const costCategory = currentRouteScore ? getCostCategory(currentRouteScore.totalCost) : 'medium';
  const scoreRating = currentRouteScore ? getScoreRating(currentRouteScore.totalScore) : { label: '-', color: 'text-slate-400' };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
              <GitBranch className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">合成路线树</h2>
              <p className="text-xs text-slate-400">
                共 {scoredRoutes.length} 条路线
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ArrowUpDown className="w-4 h-4 text-slate-400" />
            <span className="text-sm text-slate-400">排序:</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {sortOptions.map((option) => (
            <button
              key={option.criteria}
              onClick={() => setSortCriteria(option.criteria)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                sortCriteria === option.criteria
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700 hover:text-white'
              }`}
            >
              {option.icon}
              {option.label}
            </button>
          ))}
        </div>

        {currentRouteScore && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 p-3 bg-slate-900/50 rounded-xl">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Star className="w-3 h-3 text-amber-400" />
                <span className="text-xs text-slate-500">综合评分</span>
              </div>
              <p className={`text-lg font-bold ${scoreRating.color}`}>
                {currentRouteScore.totalScore}
              </p>
              <p className={`text-xs ${scoreRating.color}`}>{scoreRating.label}</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <DollarSign className={`w-3 h-3 ${
                  costCategory === 'low' ? 'text-emerald-400' :
                  costCategory === 'medium' ? 'text-amber-400' : 'text-red-400'
                }`} />
                <span className="text-xs text-slate-500">预估成本</span>
              </div>
              <p className="text-lg font-bold text-white">
                ${currentRouteScore.totalCost.toFixed(2)}
              </p>
              <p className="text-xs text-slate-500">/g 规模</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Layers className="w-3 h-3 text-cyan-400" />
                <span className="text-xs text-slate-500">反应步骤</span>
              </div>
              <p className="text-lg font-bold text-white">{currentRouteScore.totalSteps}</p>
              <p className="text-xs text-slate-500">步</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Percent className="w-3 h-3 text-emerald-400" />
                <span className="text-xs text-slate-500">总产率</span>
              </div>
              <p className="text-lg font-bold text-emerald-400">
                {(currentRouteScore.overallYield * 100).toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500">理论值</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 mb-1">
                <Leaf className="w-3 h-3 text-green-400" />
                <span className="text-xs text-slate-500">绿色评分</span>
              </div>
              <p className="text-lg font-bold text-green-400">
                {currentRouteScore.sustainabilityScore}
              </p>
              <p className="text-xs text-slate-500">/ 100</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-cyan-500" />
              <span className="text-slate-400">目标产物</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-violet-500" />
              <span className="text-slate-400">反应步骤</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-emerald-500" />
              <span className="text-slate-400">起始原料</span>
            </div>
          </div>
          {scoredRoutes.length > 1 && (
            <div className="flex gap-2">
              {scoredRoutes.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedRouteIndex(idx)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-all duration-200 ${
                    idx === selectedRouteIndex
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'bg-slate-700/50 text-slate-400 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {currentRouteScore && (
          <div className="mt-4 p-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg">
            <div className="flex items-center gap-2 text-xs">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 font-medium">推荐理由:</span>
              <span className="text-slate-300">
                {sortCriteria === 'cost' && `此路线成本最低，预估 $${currentRouteScore.totalCost.toFixed(2)}/g`}
                {sortCriteria === 'steps' && `此路线步骤最少，仅需 ${currentRouteScore.totalSteps} 步反应`}
                {sortCriteria === 'yield' && `此路线理论总产率最高，达 ${(currentRouteScore.overallYield * 100).toFixed(1)}%`}
                {sortCriteria === 'overall' && `综合评分 ${currentRouteScore.totalScore} 分，在成本、步骤数和产率间取得最佳平衡`}
              </span>
            </div>
          </div>
        )}
      </div>

      <div ref={containerRef} className="h-[450px] overflow-auto">
        <svg ref={svgRef} className="w-full h-full" />
      </div>
    </div>
  );
};
