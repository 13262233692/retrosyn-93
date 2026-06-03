import { ReagentPrice, ReactionCostEstimate, ReactionCondition, ReactionNode, RouteScore, SortCriteria } from '../types';

export const reagentPriceDatabase: ReagentPrice[] = [
  { name: '水杨酸', pricePerGram: 0.05, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '乙酸酐', pricePerGram: 0.08, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '苯胺', pricePerGram: 0.12, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '苯甲酰氯', pricePerGram: 0.25, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '吡啶', pricePerGram: 0.06, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '浓硫酸', pricePerGram: 0.02, currency: 'USD', category: 'hazardous', supplier: 'Sigma-Aldrich' },
  { name: '浓盐酸', pricePerGram: 0.015, currency: 'USD', category: 'hazardous', supplier: 'Sigma-Aldrich' },
  { name: '乙醇', pricePerGram: 0.03, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '甲醇', pricePerGram: 0.025, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '二氯甲烷', pricePerGram: 0.04, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '乙酸乙酯', pricePerGram: 0.035, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '乙醚', pricePerGram: 0.05, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '正己烷', pricePerGram: 0.045, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '甲苯', pricePerGram: 0.04, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '四氢呋喃', pricePerGram: 0.08, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: 'DMF', pricePerGram: 0.06, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: 'DMSO', pricePerGram: 0.07, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: 'DCC', pricePerGram: 2.5, currency: 'USD', category: 'specialty', supplier: 'Sigma-Aldrich' },
  { name: 'EDCI', pricePerGram: 3.2, currency: 'USD', category: 'specialty', supplier: 'Sigma-Aldrich' },
  { name: 'HOBt', pricePerGram: 1.8, currency: 'USD', category: 'specialty', supplier: 'Sigma-Aldrich' },
  { name: 'DMAP', pricePerGram: 1.2, currency: 'USD', category: 'specialty', supplier: 'Sigma-Aldrich' },
  { name: '三氯化铝', pricePerGram: 0.15, currency: 'USD', category: 'hazardous', supplier: 'Sigma-Aldrich' },
  { name: '铁粉', pricePerGram: 0.08, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '氯化铵', pricePerGram: 0.02, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: 'Pd/C', pricePerGram: 15.0, currency: 'USD', category: 'rare', supplier: 'Sigma-Aldrich' },
  { name: 'PCC', pricePerGram: 4.5, currency: 'USD', category: 'specialty', supplier: 'Sigma-Aldrich' },
  { name: 'NaOH', pricePerGram: 0.015, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: 'KOH', pricePerGram: 0.02, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: 'NaBH4', pricePerGram: 0.35, currency: 'USD', category: 'specialty', supplier: 'Sigma-Aldrich' },
  { name: 'LiAlH4', pricePerGram: 1.2, currency: 'USD', category: 'hazardous', supplier: 'Sigma-Aldrich' },
  { name: '羧酸', pricePerGram: 0.1, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '醇', pricePerGram: 0.08, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '胺', pricePerGram: 0.15, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '酰氯', pricePerGram: 0.3, currency: 'USD', category: 'common', supplier: 'Sigma-Aldrich' },
  { name: '氢气', pricePerGram: 0.05, currency: 'USD', category: 'common', supplier: 'Industrial Gas' },
  { name: '硝基化合物', pricePerGram: 0.2, currency: 'USD', category: 'hazardous', supplier: 'Sigma-Aldrich' },
];

export const solventPriceDatabase: Record<string, number> = {
  '水': 0.001,
  '乙醇': 0.03,
  '甲醇': 0.025,
  '二氯甲烷': 0.04,
  '乙酸乙酯': 0.035,
  '乙醚': 0.05,
  '正己烷': 0.045,
  '甲苯': 0.04,
  '四氢呋喃': 0.08,
  'DMF': 0.06,
  'DMSO': 0.07,
  '吡啶': 0.06,
  '二硫化碳': 0.08,
  'NaOH溶液': 0.015,
  '水/乙醇': 0.015,
};

export const catalystPriceDatabase: Record<string, number> = {
  '浓硫酸': 0.02,
  '浓盐酸': 0.015,
  '三氯化铝': 0.15,
  '氯化铵': 0.02,
  'Pd/C': 15.0,
  'DMAP': 1.2,
  'HOBt': 1.8,
};

export const getReagentPrice = (name: string): number => {
  const reagent = reagentPriceDatabase.find(r => 
    name.toLowerCase().includes(r.name.toLowerCase()) || 
    r.name.toLowerCase().includes(name.toLowerCase())
  );
  return reagent?.pricePerGram || 0.5;
};

export const getSolventPrice = (name: string): number => {
  for (const [solvent, price] of Object.entries(solventPriceDatabase)) {
    if (name.toLowerCase().includes(solvent.toLowerCase())) {
      return price;
    }
  }
  return 0.05;
};

export const getCatalystPrice = (name: string): number => {
  for (const [catalyst, price] of Object.entries(catalystPriceDatabase)) {
    if (name.toLowerCase().includes(catalyst.toLowerCase())) {
      return price;
    }
  }
  return 1.0;
};

export const estimateReactionCost = (
  condition: ReactionCondition,
  scale: 'mg' | 'g' | 'kg' = 'g'
): ReactionCostEstimate => {
  const scaleMultiplier = scale === 'mg' ? 0.001 : scale === 'kg' ? 1000 : 1;
  
  const reagentsCost = condition.reagents.reduce((sum, reagent) => {
    return sum + getReagentPrice(reagent) * scaleMultiplier * 5;
  }, 0);
  
  const solventCost = getSolventPrice(condition.solvent) * scaleMultiplier * 50;
  
  const catalystCost = condition.catalyst 
    ? getCatalystPrice(condition.catalyst) * scaleMultiplier * 0.1 
    : 0;
  
  const temperatureMatch = condition.temperature.match(/-?\d+/);
  const tempCelsius = temperatureMatch ? parseInt(temperatureMatch[0]) : 25;
  const energyCost = Math.abs(tempCelsius - 25) * 0.01 * scaleMultiplier;
  
  const timeMatch = condition.time.match(/\d+/);
  const timeHours = timeMatch ? parseInt(timeMatch[0]) / (condition.time.includes('min') ? 60 : 1) : 4;
  const laborCost = timeHours * 50 * 0.01;
  
  const wasteDisposalCost = (reagentsCost + solventCost) * 0.15;
  
  const totalCost = reagentsCost + solventCost + catalystCost + energyCost + wasteDisposalCost + laborCost;
  
  return {
    reagentsCost: Math.round(reagentsCost * 100) / 100,
    solventCost: Math.round(solventCost * 100) / 100,
    catalystCost: Math.round(catalystCost * 100) / 100,
    energyCost: Math.round(energyCost * 100) / 100,
    wasteDisposalCost: Math.round(wasteDisposalCost * 100) / 100,
    laborCost: Math.round(laborCost * 100) / 100,
    totalCost: Math.round(totalCost * 100) / 100,
    costPerGram: Math.round((totalCost / Math.max(scaleMultiplier, 0.001)) * 100) / 100,
    scale,
  };
};

export const countTotalSteps = (route: ReactionNode): number => {
  let count = 0;
  const traverse = (node: ReactionNode) => {
    if (node.type === 'reaction') {
      count++;
    }
    node.children.forEach(traverse);
  };
  traverse(route);
  return count;
};

export const calculateOverallYield = (route: ReactionNode): number => {
  const yields: number[] = [];
  const traverse = (node: ReactionNode) => {
    if (node.reaction?.yield) {
      const yieldMatch = node.reaction.yield.match(/\d+/);
      if (yieldMatch) {
        yields.push(parseInt(yieldMatch[0]) / 100);
      }
    }
    node.children.forEach(traverse);
  };
  traverse(route);
  
  if (yields.length === 0) return 0.5;
  return yields.reduce((acc, y) => acc * y, 1);
};

export const calculateHazardLevel = (route: ReactionNode): 'low' | 'medium' | 'high' => {
  let hazardScore = 0;
  const traverse = (node: ReactionNode) => {
    if (node.reaction) {
      const allReagents = [...node.reaction.reagents, node.reaction.solvent];
      if (node.reaction.catalyst) allReagents.push(node.reaction.catalyst);
      
      allReagents.forEach(reagent => {
        const info = reagentPriceDatabase.find(r => 
          reagent.toLowerCase().includes(r.name.toLowerCase())
        );
        if (info?.category === 'hazardous') hazardScore += 2;
        if (info?.category === 'rare') hazardScore += 1;
      });
      
      if (node.reaction.temperature.includes('°C')) {
        const tempMatch = node.reaction.temperature.match(/-?\d+/);
        if (tempMatch) {
          const temp = parseInt(tempMatch[0]);
          if (temp > 100 || temp < 0) hazardScore += 1;
        }
      }
    }
    node.children.forEach(traverse);
  };
  traverse(route);
  
  if (hazardScore <= 2) return 'low';
  if (hazardScore <= 5) return 'medium';
  return 'high';
};

export const calculateSustainabilityScore = (route: ReactionNode): number => {
  let score = 100;
  const traverse = (node: ReactionNode) => {
    if (node.reaction) {
      const allReagents = [...node.reaction.reagents, node.reaction.solvent];
      if (node.reaction.catalyst) allReagents.push(node.reaction.catalyst);
      
      allReagents.forEach(reagent => {
        const info = reagentPriceDatabase.find(r => 
          reagent.toLowerCase().includes(r.name.toLowerCase())
        );
        if (info?.category === 'hazardous') score -= 10;
        if (info?.category === 'rare') score -= 15;
        if (info?.category === 'specialty') score -= 5;
      });
      
      if (node.reaction.temperature.includes('°C')) {
        const tempMatch = node.reaction.temperature.match(/-?\d+/);
        if (tempMatch) {
          const temp = parseInt(tempMatch[0]);
          if (temp > 80) score -= 5;
          if (temp < 0) score -= 5;
        }
      }
    }
    node.children.forEach(traverse);
  };
  traverse(route);
  
  return Math.max(0, Math.min(100, score));
};

export const calculateRouteScore = (route: ReactionNode): RouteScore => {
  const totalSteps = countTotalSteps(route);
  const totalCost = calculateTotalCost(route);
  const overallYield = calculateOverallYield(route);
  const hazardLevel = calculateHazardLevel(route);
  const sustainabilityScore = calculateSustainabilityScore(route);
  
  const normalizedSteps = Math.max(0, 100 - (totalSteps - 1) * 15);
  const normalizedCost = Math.max(0, 100 - totalCost * 20);
  const normalizedYield = overallYield * 100;
  const hazardPenalty = hazardLevel === 'low' ? 0 : hazardLevel === 'medium' ? 15 : 30;
  
  const totalScore = (
    normalizedSteps * 0.25 +
    normalizedCost * 0.30 +
    normalizedYield * 0.25 +
    sustainabilityScore * 0.15 -
    hazardPenalty * 0.10
  );
  
  return {
    totalSteps,
    totalCost,
    overallYield,
    hazardLevel,
    sustainabilityScore,
    totalScore: Math.round(Math.max(0, totalScore) * 10) / 10,
    costRank: 0,
    stepRank: 0,
    yieldRank: 0,
  };
};

export const calculateTotalCost = (route: ReactionNode): number => {
  let totalCost = 0;
  const traverse = (node: ReactionNode) => {
    if (node.reaction) {
      const costEstimate = estimateReactionCost(node.reaction);
      totalCost += costEstimate.totalCost;
    }
    node.children.forEach(traverse);
  };
  traverse(route);
  return Math.round(totalCost * 100) / 100;
};

export const sortRoutes = (
  routes: ReactionNode[],
  criteria: SortCriteria
): { route: ReactionNode; score: RouteScore }[] => {
  const scoredRoutes = routes.map(route => ({
    route,
    score: calculateRouteScore(route),
  }));
  
  scoredRoutes.sort((a, b) => b.score.totalScore - a.score.totalScore);
  scoredRoutes.forEach((item, index) => {
    item.score.stepRank = index + 1;
  });
  
  scoredRoutes.sort((a, b) => a.score.totalCost - b.score.totalCost);
  scoredRoutes.forEach((item, index) => {
    item.score.costRank = index + 1;
  });
  
  scoredRoutes.sort((a, b) => b.score.overallYield - a.score.overallYield);
  scoredRoutes.forEach((item, index) => {
    item.score.yieldRank = index + 1;
  });
  
  switch (criteria) {
    case 'cost':
      scoredRoutes.sort((a, b) => a.score.totalCost - b.score.totalCost);
      break;
    case 'steps':
      scoredRoutes.sort((a, b) => a.score.totalSteps - b.score.totalSteps);
      break;
    case 'yield':
      scoredRoutes.sort((a, b) => b.score.overallYield - a.score.overallYield);
      break;
    case 'overall':
    default:
      scoredRoutes.sort((a, b) => b.score.totalScore - a.score.totalScore);
      break;
  }
  
  return scoredRoutes;
};

export const getCostCategory = (cost: number): 'low' | 'medium' | 'high' => {
  if (cost < 5) return 'low';
  if (cost < 20) return 'medium';
  return 'high';
};

export const getScoreRating = (score: number): { label: string; color: string } => {
  if (score >= 80) return { label: '优秀', color: 'text-emerald-400' };
  if (score >= 60) return { label: '良好', color: 'text-cyan-400' };
  if (score >= 40) return { label: '一般', color: 'text-amber-400' };
  return { label: '较差', color: 'text-red-400' };
};
