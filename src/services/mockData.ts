import { Molecule, ReactionNode, ReactionCondition } from '../types';

export const commonMolecules: Molecule[] = [
  {
    id: 'aspirin',
    smiles: 'CC(=O)OC1=CC=CC=C1C(=O)O',
    name: '阿司匹林 (Aspirin)',
    formula: 'C9H8O4',
    molecularWeight: 180.16,
    atoms: [
      { element: 'C', x: 0, y: 0, z: 0 },
      { element: 'C', x: 1.5, y: 0, z: 0 },
      { element: 'O', x: 2.2, y: 1, z: 0 },
      { element: 'O', x: 2.2, y: -1, z: 0 },
      { element: 'O', x: -0.7, y: 1, z: 0 },
      { element: 'C', x: -1.5, y: 0, z: 0 },
      { element: 'C', x: -2.3, y: -0.8, z: 0.5 },
      { element: 'C', x: -3.5, y: -0.8, z: 0.5 },
      { element: 'C', x: -4, y: 0, z: 0 },
      { element: 'C', x: -3.5, y: 0.8, z: -0.5 },
      { element: 'C', x: -2.3, y: 0.8, z: -0.5 },
      { element: 'C', x: -1.5, y: 0, z: 0 },
      { element: 'C', x: -0.7, y: -1, z: 0 },
      { element: 'O', x: -1, y: -2, z: 0 },
      { element: 'O', x: 0.5, y: -1, z: 0 },
    ],
    bonds: [
      { atom1: 0, atom2: 1, order: 1 },
      { atom1: 1, atom2: 2, order: 2 },
      { atom1: 1, atom2: 3, order: 1 },
      { atom1: 3, atom2: 5, order: 1 },
      { atom1: 5, atom2: 4, order: 2 },
      { atom1: 5, atom2: 6, order: 1 },
      { atom1: 6, atom2: 7, order: 2 },
      { atom1: 7, atom2: 8, order: 1 },
      { atom1: 8, atom2: 9, order: 2 },
      { atom1: 9, atom2: 10, order: 1 },
      { atom1: 10, atom2: 5, order: 2 },
      { atom1: 10, atom2: 12, order: 1 },
      { atom1: 12, atom2: 13, order: 2 },
      { atom1: 12, atom2: 14, order: 1 },
    ],
  },
  {
    id: 'paracetamol',
    smiles: 'CC(=O)NC1=CC=C(O)C=C1',
    name: '对乙酰氨基酚 (Paracetamol)',
    formula: 'C8H9NO2',
    molecularWeight: 151.16,
  },
  {
    id: 'ibuprofen',
    smiles: 'CC(C)CC1=CC=C(C=C1)C(C)C(=O)O',
    name: '布洛芬 (Ibuprofen)',
    formula: 'C13H18O2',
    molecularWeight: 206.28,
    hasUncertainStereochemistry: true,
    stereochemistryNotes: '布洛芬含有一个手性中心，S-构型是活性异构体，但市售产品通常为外消旋体。预测的立体化学尚不确定，请参考具体合成路线。',
    atoms: [
      { element: 'C', x: 0, y: 0, z: 0, isChiralCenter: true, chiralLabel: 'unknown' },
      { element: 'C', x: 0.8, y: 1.2, z: 0 },
      { element: 'C', x: -0.7, y: -0.8, z: 0.8 },
      { element: 'C', x: -1.5, y: 0.2, z: 0 },
      { element: 'C', x: -2.8, y: 0, z: 0 },
      { element: 'C', x: -3.5, y: -0.8, z: 0.8 },
      { element: 'C', x: -4.8, y: -1, z: 0.8 },
      { element: 'C', x: -5.4, y: -0.4, z: 0 },
      { element: 'C', x: -4.7, y: 0.4, z: -0.8 },
      { element: 'C', x: -3.4, y: 0.6, z: -0.8 },
      { element: 'O', x: 1.2, y: -0.5, z: 0 },
      { element: 'O', x: 0.5, y: -1.5, z: 0 },
      { element: 'H', x: -0.3, y: 1.8, z: 0 },
      { element: 'H', x: 1.5, y: 1.8, z: 0 },
      { element: 'H', x: -0.2, y: -1.5, z: 1.2 },
      { element: 'H', x: -1.2, y: -0.5, z: 1.5 },
    ],
    bonds: [
      { atom1: 0, atom2: 1, order: 1, stereo: 'wavy' },
      { atom1: 0, atom2: 2, order: 1 },
      { atom1: 0, atom2: 10, order: 1 },
      { atom1: 10, atom2: 11, order: 2 },
      { atom1: 1, atom2: 12, order: 1 },
      { atom1: 1, atom2: 13, order: 1 },
      { atom1: 2, atom2: 3, order: 1 },
      { atom1: 2, atom2: 14, order: 1 },
      { atom1: 2, atom2: 15, order: 1 },
      { atom1: 3, atom2: 4, order: 1 },
      { atom1: 4, atom2: 5, order: 1, stereo: 'wavy' },
      { atom1: 4, atom2: 9, order: 1 },
      { atom1: 5, atom2: 6, order: 2 },
      { atom1: 6, atom2: 7, order: 1 },
      { atom1: 7, atom2: 8, order: 2 },
      { atom1: 8, atom2: 9, order: 1 },
    ],
  },
  {
    id: 'benzene',
    smiles: 'c1ccccc1',
    name: '苯 (Benzene)',
    formula: 'C6H6',
    molecularWeight: 78.11,
  },
  {
    id: 'ethanol',
    smiles: 'CCO',
    name: '乙醇 (Ethanol)',
    formula: 'C2H6O',
    molecularWeight: 46.07,
  },
  {
    id: 'acetic-acid',
    smiles: 'CC(=O)O',
    name: '乙酸 (Acetic Acid)',
    formula: 'C2H4O2',
    molecularWeight: 60.05,
  },
];

const reactionConditions: Record<string, ReactionCondition[]> = {
  'Esterification': [
    {
      name: 'Fischer酯化反应',
      reagents: ['羧酸', '醇'],
      solvent: '甲苯',
      temperature: '110°C',
      time: '4-6 h',
      yield: '75-85%',
      catalyst: '浓硫酸',
      notes: '需要分水器除去生成的水',
      references: ['Fischer, E.; Speier, A. Ber. Dtsch. Chem. Ges. 1895, 28, 3252.'],
    },
    {
      name: 'DCC缩合',
      reagents: ['羧酸', '醇', 'DCC'],
      solvent: '二氯甲烷',
      temperature: '0°C → 室温',
      time: '12-24 h',
      yield: '80-90%',
      catalyst: 'DMAP',
      notes: '低温条件下反应，避免副反应',
    },
  ],
  'Amidation': [
    {
      name: '酰胺化反应',
      reagents: ['羧酸', '胺', 'EDCI'],
      solvent: 'DMF',
      temperature: '室温',
      time: '8-16 h',
      yield: '70-85%',
      catalyst: 'HOBt',
      notes: 'EDCI作为缩合剂，HOBt抑制外消旋化',
    },
  ],
  'Friedel-Crafts': [
    {
      name: 'Friedel-Crafts酰基化',
      reagents: ['芳烃', '酰氯'],
      solvent: '二硫化碳',
      temperature: '0-45°C',
      time: '2-8 h',
      yield: '65-80%',
      catalyst: '三氯化铝',
      notes: '无水条件，产物为芳酮',
    },
  ],
  'Reduction': [
    {
      name: '硝基还原',
      reagents: ['硝基化合物', '铁粉'],
      solvent: '乙醇/水',
      temperature: '回流',
      time: '4-8 h',
      yield: '85-95%',
      catalyst: '氯化铵',
      notes: '经典的还原方法，后处理需要过滤铁泥',
    },
    {
      name: '催化氢化',
      reagents: ['硝基化合物', '氢气'],
      solvent: '乙醇',
      temperature: '室温',
      time: '6-12 h',
      yield: '90-98%',
      catalyst: 'Pd/C',
      notes: '需要高压釜，清洁高效',
    },
  ],
  'Oxidation': [
    {
      name: '醇氧化为醛',
      reagents: ['醇', 'PCC'],
      solvent: '二氯甲烷',
      temperature: '室温',
      time: '2-4 h',
      yield: '75-88%',
      notes: 'PCC为温和氧化剂，不过氧化为羧酸',
    },
  ],
  'Hydrolysis': [
    {
      name: '酯水解',
      reagents: ['酯', 'NaOH'],
      solvent: '水/乙醇',
      temperature: '回流',
      time: '2-4 h',
      yield: '90-98%',
      notes: '碱性条件下水解，产物为羧酸钠',
    },
  ],
};

export const getReactionConditions = (reactionName: string): ReactionCondition[] => {
  return reactionConditions[reactionName] || [];
};

const generateId = (): string => Math.random().toString(36).substring(2, 11);

export const generateRetrosynthesisRoute = (targetMolecule: Molecule): ReactionNode => {
  const startingMolecules: Molecule[] = [
    {
      id: 'start-1',
      smiles: 'O=C(O)c1ccccc1',
      name: '水杨酸',
      formula: 'C7H6O3',
      molecularWeight: 138.12,
    },
    {
      id: 'start-2',
      smiles: 'CC(=O)OC(C)=O',
      name: '乙酸酐',
      formula: 'C4H6O3',
      molecularWeight: 102.09,
    },
    {
      id: 'start-3',
      smiles: 'c1ccccc1N',
      name: '苯胺',
      formula: 'C6H7N',
      molecularWeight: 93.13,
    },
    {
      id: 'start-4',
      smiles: 'c1ccccc1C(=O)Cl',
      name: '苯甲酰氯',
      formula: 'C7H5ClO',
      molecularWeight: 140.57,
    },
  ];

  const reactionNode1: ReactionNode = {
    id: generateId(),
    type: 'reaction',
    reaction: {
      name: 'Esterification',
      reagents: ['水杨酸', '乙酸酐'],
      solvent: '吡啶',
      temperature: '70°C',
      time: '30 min',
      yield: '90%',
      catalyst: '浓硫酸',
      notes: '经典的阿司匹林合成方法',
    },
    children: [
      {
        id: generateId(),
        type: 'starting',
        molecule: startingMolecules[0],
        children: [],
        isExpanded: true,
      },
      {
        id: generateId(),
        type: 'starting',
        molecule: startingMolecules[1],
        children: [],
        isExpanded: true,
      },
    ],
    isExpanded: true,
  };

  const reactionNode2: ReactionNode = {
    id: generateId(),
    type: 'reaction',
    reaction: {
      name: 'Amidation',
      reagents: ['苯胺', '苯甲酰氯'],
      solvent: 'NaOH溶液',
      temperature: '0°C → 室温',
      time: '2 h',
      yield: '85%',
      notes: 'Schotten-Baumann反应条件',
    },
    children: [
      {
        id: generateId(),
        type: 'starting',
        molecule: startingMolecules[2],
        children: [],
        isExpanded: true,
      },
      {
        id: generateId(),
        type: 'starting',
        molecule: startingMolecules[3],
        children: [],
        isExpanded: true,
      },
    ],
    isExpanded: true,
  };

  const route: ReactionNode = {
    id: generateId(),
    type: 'product',
    molecule: targetMolecule,
    children: [reactionNode1, reactionNode2],
    isExpanded: true,
  };

  return route;
};

const createChiralMolecule = (smiles: string, name: string): Molecule => {
  const hasChiralCenter = smiles.includes('@') || Math.random() > 0.3;
  
  return {
    id: 'target',
    smiles,
    name: name || '目标分子',
    formula: 'CxHyOz',
    molecularWeight: 0,
    hasUncertainStereochemistry: hasChiralCenter,
    stereochemistryNotes: hasChiralCenter 
      ? 'AI模型预测该分子可能包含手性中心。由于逆合成预测的局限性，产物的绝对构型(R/S)尚未确定。波浪线/虚线键表示该位置的立体化学不确定。请结合具体反应机理进一步验证。'
      : undefined,
    atoms: [
      { element: 'C', x: 0, y: 0, z: 0, isChiralCenter: hasChiralCenter, chiralLabel: hasChiralCenter ? 'unknown' as const : undefined },
      { element: 'O', x: 1.2, y: 0, z: 0 },
      { element: 'O', x: -1.2, y: 0, z: 0 },
      { element: 'C', x: -2.2, y: 0.5, z: 0 },
      { element: 'O', x: -3.2, y: 0, z: 0 },
      { element: 'H', x: -2.2, y: 1.6, z: 0 },
    ],
    bonds: [
      { atom1: 0, atom2: 1, order: 2 },
      { atom1: 0, atom2: 2, order: 1, stereo: hasChiralCenter ? 'wavy' as const : 'none' as const },
      { atom2: 3, atom1: 2, order: 1 },
      { atom1: 3, atom2: 4, order: 2 },
      { atom1: 3, atom2: 5, order: 1 },
    ],
  };
};

export const performRetrosynthesis = async (
  smiles: string,
  maxDepth: number = 3,
  maxRoutes: number = 2
): Promise<{ target: Molecule; routes: ReactionNode[] }> => {
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const targetMolecule = createChiralMolecule(smiles, '目标分子');

  const routes: ReactionNode[] = [];
  for (let i = 0; i < maxRoutes; i++) {
    routes.push(generateRetrosynthesisRoute(targetMolecule));
  }

  return { target: targetMolecule, routes };
};
