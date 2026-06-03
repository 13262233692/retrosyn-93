export type StereoBondType = 
  | 'none' 
  | 'up' 
  | 'down' 
  | 'up_or_down' 
  | 'unknown'
  | 'wavy';

export interface Molecule {
  id: string;
  smiles: string;
  name?: string;
  formula?: string;
  molecularWeight?: number;
  atoms?: Atom[];
  bonds?: Bond[];
  hasUncertainStereochemistry?: boolean;
  stereochemistryNotes?: string;
}

export interface Atom {
  element: string;
  x: number;
  y: number;
  z: number;
  charge?: number;
  isChiralCenter?: boolean;
  chiralLabel?: 'R' | 'S' | 'unknown' | 'racemic';
}

export interface Bond {
  atom1: number;
  atom2: number;
  order: number;
  stereo?: StereoBondType;
}

export interface ReagentPrice {
  name: string;
  pricePerGram: number;
  currency: string;
  category: 'common' | 'specialty' | 'hazardous' | 'rare';
  supplier?: string;
}

export interface ReactionCostEstimate {
  reagentsCost: number;
  solventCost: number;
  catalystCost: number;
  energyCost: number;
  wasteDisposalCost: number;
  laborCost: number;
  totalCost: number;
  costPerGram: number;
  scale: 'mg' | 'g' | 'kg';
}

export interface RouteScore {
  totalSteps: number;
  totalCost: number;
  overallYield: number;
  hazardLevel: 'low' | 'medium' | 'high';
  sustainabilityScore: number;
  totalScore: number;
  costRank: number;
  stepRank: number;
  yieldRank: number;
}

export interface ReactionCondition {
  name: string;
  reagents: string[];
  solvent: string;
  temperature: string;
  time: string;
  yield: string;
  catalyst?: string;
  notes?: string;
  references?: string[];
  costEstimate?: ReactionCostEstimate;
  hazardLevel?: 'low' | 'medium' | 'high';
  sustainabilityRating?: number;
}

export interface ReactionNode {
  id: string;
  type: 'product' | 'reactant' | 'reaction' | 'starting';
  molecule?: Molecule;
  reaction?: ReactionCondition;
  children: ReactionNode[];
  isExpanded: boolean;
}

export interface RouteWithScore {
  route: ReactionNode;
  score: RouteScore;
}

export type SortCriteria = 'cost' | 'steps' | 'yield' | 'overall';

export interface RetrosynthesisRequest {
  smiles: string;
  maxDepth?: number;
  maxRoutes?: number;
}

export interface RetrosynthesisResponse {
  success: boolean;
  target: Molecule;
  routes: ReactionNode[];
  metadata: {
    totalRoutes: number;
    processingTime: number;
  };
}

export interface AnalysisRecord {
  id: string;
  targetMolecule: Molecule;
  routes: ReactionNode[];
  createdAt: string;
  updatedAt: string;
}

export interface ViewMode {
  mode: 'ballstick' | 'spacefill' | 'wireframe';
  showHydrogens: boolean;
  autoRotate: boolean;
}
