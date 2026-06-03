import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { Atom, Box, RotateCcw, CircleDot, AlertTriangle, HelpCircle } from 'lucide-react';
import { useAppStore } from '../store';
import { Molecule, StereoBondType } from '../types';

const elementColors: Record<string, string> = {
  C: '#909090',
  H: '#FFFFFF',
  O: '#FF0D0D',
  N: '#3050F8',
  S: '#FFFF30',
  P: '#FF8000',
  Cl: '#1FF01F',
  F: '#90E050',
  Br: '#A62929',
  I: '#940094',
  B: '#FFB5B5',
  Li: '#CC80FF',
  Na: '#AB5CF2',
  K: '#8F40D4',
  Mg: '#8AFF00',
  Ca: '#3DFF00',
  Fe: '#E06633',
  Zn: '#7D80B0',
  Cu: '#C88033',
  default: '#FFC0CB',
};

const getElementColor = (element: string): string => {
  return elementColors[element] || elementColors.default;
};

const isUncertainStereo = (stereo?: StereoBondType): boolean => {
  return stereo === 'unknown' || stereo === 'up_or_down' || stereo === 'wavy';
};

interface AtomMeshProps {
  position: [number, number, number];
  element: string;
  scale: number;
  mode: 'ballstick' | 'spacefill' | 'wireframe';
  isChiralCenter?: boolean;
  chiralLabel?: 'R' | 'S' | 'unknown' | 'racemic';
}

const AtomMesh = ({ position, element, scale, mode, isChiralCenter, chiralLabel }: AtomMeshProps) => {
  const radius = mode === 'spacefill' ? scale * 0.5 : scale * 0.2;
  const color = getElementColor(element);
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (isChiralCenter && groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 2;
    }
  });

  return (
    <group position={position} ref={groupRef}>
      <mesh>
        <sphereGeometry args={[radius, 32, 32]} />
        <meshStandardMaterial
          color={color}
          metalness={0.3}
          roughness={0.4}
          wireframe={mode === 'wireframe'}
        />
      </mesh>
      
      {isChiralCenter && (
        <>
          <mesh position={[0, 0, radius * 0.1]}>
            <ringGeometry args={[radius * 1.2, radius * 1.5, 32]} />
            <meshBasicMaterial
              color={chiralLabel === 'unknown' || chiralLabel === 'racemic' ? '#f59e0b' : '#8b5cf6'}
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0, radius * 0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[radius * 1.2, radius * 1.5, 32]} />
            <meshBasicMaterial
              color={chiralLabel === 'unknown' || chiralLabel === 'racemic' ? '#f59e0b' : '#8b5cf6'}
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
            />
          </mesh>
        </>
      )}
    </group>
  );
};

interface BondMeshProps {
  start: [number, number, number];
  end: [number, number, number];
  order: number;
  scale: number;
  mode: 'ballstick' | 'spacefill' | 'wireframe';
  stereo?: StereoBondType;
}

const WavyBondMesh = ({ start, end, scale, mode }: { 
  start: [number, number, number]; 
  end: [number, number, number]; 
  scale: number;
  mode: 'ballstick' | 'spacefill' | 'wireframe';
}) => {
  if (mode === 'spacefill') return null;

  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const direction = endVec.clone().sub(startVec).normalize();
  const length = startVec.distanceTo(endVec);
  const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5);

  const quaternion = new THREE.Quaternion();
  quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

  const bondRadius = scale * 0.06;
  const segments = 20;
  const waveAmplitude = scale * 0.1;
  const waveFrequency = 8;

  const points: THREE.Vector3[] = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const y = (t - 0.5) * length;
    const x = Math.sin(t * Math.PI * waveFrequency) * waveAmplitude;
    points.push(new THREE.Vector3(x, y, 0));
  }

  const curve = new THREE.CatmullRomCurve3(points);
  const tubeGeometry = new THREE.TubeGeometry(curve, segments * 2, bondRadius, 8, false);

  return (
    <mesh position={midPoint.clone().toArray()} quaternion={quaternion}>
      <primitive object={tubeGeometry} attach="geometry" />
      <meshStandardMaterial
        color="#f59e0b"
        metalness={0.5}
        roughness={0.5}
        wireframe={mode === 'wireframe'}
      />
    </mesh>
  );
};

const DashedBondMesh = ({ start, end, scale, mode }: {
  start: [number, number, number];
  end: [number, number, number];
  scale: number;
  mode: 'ballstick' | 'spacefill' | 'wireframe';
}) => {
  if (mode === 'spacefill') return null;

  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const direction = endVec.clone().sub(startVec).normalize();
  const length = startVec.distanceTo(endVec);
  const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5);

  const quaternion = new THREE.Quaternion();
  quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

  const bondRadius = scale * 0.06;
  const dashCount = 10;
  const dashLength = length / dashCount * 0.6;
  const gapLength = length / dashCount * 0.4;

  const dashes = [];
  for (let i = 0; i < dashCount; i++) {
    const y = (i - dashCount / 2 + 0.5) * (dashLength + gapLength);
    dashes.push(
      <mesh
        key={i}
        position={[0, y, 0]}
      >
        <cylinderGeometry args={[bondRadius, bondRadius, dashLength, 12]} />
        <meshStandardMaterial
          color="#f59e0b"
          metalness={0.5}
          roughness={0.5}
          wireframe={mode === 'wireframe'}
        />
      </mesh>
    );
  }

  return (
    <group position={midPoint.clone().toArray()} quaternion={quaternion}>
      {dashes}
    </group>
  );
};

const WedgeBondMesh = ({ start, end, scale, mode, isUp }: {
  start: [number, number, number];
  end: [number, number, number];
  scale: number;
  mode: 'ballstick' | 'spacefill' | 'wireframe';
  isUp: boolean;
}) => {
  if (mode === 'spacefill') return null;

  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const direction = endVec.clone().sub(startVec).normalize();
  const length = startVec.distanceTo(endVec);
  const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5);

  const quaternion = new THREE.Quaternion();
  quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

  const smallRadius = scale * 0.04;
  const largeRadius = scale * 0.15;

  return (
    <mesh position={midPoint.clone().toArray()} quaternion={quaternion}>
      <coneGeometry args={[isUp ? largeRadius : smallRadius, length, 12, 1, true]} />
      <meshStandardMaterial
        color={isUp ? '#3b82f6' : '#10b981'}
        metalness={0.4}
        roughness={0.5}
        wireframe={mode === 'wireframe'}
      />
    </mesh>
  );
};

const BondMesh = ({ start, end, order, scale, mode, stereo }: BondMeshProps) => {
  if (mode === 'spacefill') return null;

  if (isUncertainStereo(stereo)) {
    return stereo === 'wavy' ? (
      <WavyBondMesh start={start} end={end} scale={scale} mode={mode} />
    ) : (
      <DashedBondMesh start={start} end={end} scale={scale} mode={mode} />
    );
  }

  if (stereo === 'up') {
    return <WedgeBondMesh start={start} end={end} scale={scale} mode={mode} isUp={true} />;
  }
  if (stereo === 'down') {
    return <WedgeBondMesh start={start} end={end} scale={scale} mode={mode} isUp={false} />;
  }

  const startVec = new THREE.Vector3(...start);
  const endVec = new THREE.Vector3(...end);
  const direction = endVec.clone().sub(startVec).normalize();
  const length = startVec.distanceTo(endVec);
  const midPoint = startVec.clone().add(endVec).multiplyScalar(0.5);

  const quaternion = new THREE.Quaternion();
  quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction);

  const bondRadius = scale * 0.08;
  const offset = order > 1 ? bondRadius * 1.5 : 0;

  const bonds = [];
  for (let i = 0; i < Math.min(order, 3); i++) {
    const offsetVec = new THREE.Vector3();
    if (order > 1) {
      const perp = new THREE.Vector3()
        .crossVectors(direction, new THREE.Vector3(0, 0, 1))
        .normalize();
      if (perp.length() < 0.1) {
        perp.crossVectors(direction, new THREE.Vector3(1, 0, 0)).normalize();
      }
      offsetVec.copy(perp).multiplyScalar((i - (order - 1) / 2) * offset * 2);
    }

    bonds.push(
      <mesh
        key={i}
        position={midPoint.clone().add(offsetVec).toArray()}
        quaternion={quaternion}
      >
        <cylinderGeometry args={[bondRadius, bondRadius, length, 16]} />
        <meshStandardMaterial
          color="#888888"
          metalness={0.5}
          roughness={0.5}
          wireframe={mode === 'wireframe'}
        />
      </mesh>
    );
  }

  return <>{bonds}</>;
};

interface MoleculeSceneProps {
  molecule: Molecule;
  autoRotate: boolean;
  mode: 'ballstick' | 'spacefill' | 'wireframe';
  showHydrogens: boolean;
}

const MoleculeScene = ({ molecule, autoRotate, mode, showHydrogens }: MoleculeSceneProps) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  const scale = 2;

  const demoAtoms = useMemo(() => {
    if (molecule.atoms && molecule.atoms.length > 0) {
      return molecule.atoms;
    }
    return [
      { element: 'C', x: 0, y: 0, z: 0, isChiralCenter: true, chiralLabel: 'unknown' as const },
      { element: 'O', x: 1.2, y: 0, z: 0 },
      { element: 'O', x: -1.2, y: 0, z: 0 },
      { element: 'C', x: -2.2, y: 0.5, z: 0 },
      { element: 'O', x: -3.2, y: 0, z: 0 },
      { element: 'H', x: -2.2, y: 1.6, z: 0 },
    ];
  }, [molecule.atoms]);

  const demoBonds = useMemo(() => {
    if (molecule.bonds && molecule.bonds.length > 0) {
      return molecule.bonds;
    }
    return [
      { atom1: 0, atom2: 1, order: 2 },
      { atom1: 0, atom2: 2, order: 1, stereo: 'wavy' as const },
      { atom2: 3, atom1: 2, order: 1 },
      { atom1: 3, atom2: 4, order: 2 },
      { atom1: 3, atom2: 5, order: 1 },
    ];
  }, [molecule.bonds]);

  const visibleAtoms = showHydrogens
    ? demoAtoms
    : demoAtoms.filter((a) => a.element !== 'H');

  const atomIndexMap = new Map<number, number>();
  let visibleIdx = 0;
  demoAtoms.forEach((atom, idx) => {
    if (showHydrogens || atom.element !== 'H') {
      atomIndexMap.set(idx, visibleIdx++);
    }
  });

  return (
    <group ref={groupRef}>
      {visibleAtoms.map((atom, idx) => {
        const originalIdx = Array.from(atomIndexMap.entries()).find(([_, v]) => v === idx)?.[0];
        const originalAtom = originalIdx !== undefined ? demoAtoms[originalIdx] : atom;
        return (
          <AtomMesh
            key={idx}
            position={[atom.x * scale, atom.y * scale, atom.z * scale]}
            element={atom.element}
            scale={scale}
            mode={mode}
            isChiralCenter={originalAtom.isChiralCenter}
            chiralLabel={originalAtom.chiralLabel}
          />
        );
      })}
      {demoBonds.map((bond, idx) => {
        const idx1 = atomIndexMap.get(bond.atom1);
        const idx2 = atomIndexMap.get(bond.atom2);
        if (idx1 === undefined || idx2 === undefined) return null;

        const atom1 = demoAtoms[bond.atom1];
        const atom2 = demoAtoms[bond.atom2];
        return (
          <BondMesh
            key={idx}
            start={[atom1.x * scale, atom1.y * scale, atom1.z * scale]}
            end={[atom2.x * scale, atom2.y * scale, atom2.z * scale]}
            order={bond.order}
            scale={scale}
            mode={mode}
            stereo={bond.stereo}
          />
        );
      })}
    </group>
  );
};

export const MoleculeViewer3D = () => {
  const { currentMolecule, viewMode, setViewMode } = useAppStore();

  const handleResetView = () => {
    setViewMode({ ...viewMode, autoRotate: true });
  };

  const chiralCenters = useMemo(() => {
    if (!currentMolecule?.atoms) return [];
    return currentMolecule.atoms.filter((a) => a.isChiralCenter);
  }, [currentMolecule]);

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden h-full flex flex-col">
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl">
              <Atom className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">3D分子视图</h2>
              <p className="text-xs text-slate-400">
                {currentMolecule?.name || '示例分子'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode({ ...viewMode, autoRotate: !viewMode.autoRotate })}
              className={`p-2 rounded-lg transition-all duration-200 ${
                viewMode.autoRotate
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : 'bg-slate-700/50 text-slate-400 hover:text-white'
              }`}
              title="自动旋转"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
            <button
              onClick={() =>
                setViewMode({
                  ...viewMode,
                  showHydrogens: !viewMode.showHydrogens,
                })
              }
              className={`p-2 rounded-lg transition-all duration-200 ${
                viewMode.showHydrogens
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : 'bg-slate-700/50 text-slate-400 hover:text-white'
              }`}
              title="显示氢原子"
            >
              <CircleDot className="w-4 h-4" />
            </button>
            <button
              onClick={handleResetView}
              className="p-2 rounded-lg bg-slate-700/50 text-slate-400 hover:text-white transition-all duration-200"
              title="重置视图"
            >
              <Box className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex gap-2 mt-3">
          {(['ballstick', 'spacefill', 'wireframe'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setViewMode({ ...viewMode, mode })}
              className={`flex-1 py-2 px-3 text-xs font-medium rounded-lg transition-all duration-200 ${
                viewMode.mode === mode
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                  : 'bg-slate-700/30 text-slate-400 hover:bg-slate-700/50 hover:text-white'
              }`}
            >
              {mode === 'ballstick' && '球棍模型'}
              {mode === 'spacefill' && '空间填充'}
              {mode === 'wireframe' && '线框模式'}
            </button>
          ))}
        </div>

        {currentMolecule?.hasUncertainStereochemistry && (
          <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-medium text-amber-400">立体化学不确定</p>
              <p className="text-xs text-amber-300/70 mt-0.5">
                {currentMolecule.stereochemistryNotes || '该分子包含手性中心，其绝对构型尚未确定。波浪线/虚线键表示立体化学不确定。'}
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="flex-1 min-h-[400px] relative">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
        >
          <color attach="background" args={['#0f172a']} />
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <directionalLight position={[-5, -5, -5]} intensity={0.3} />
          <pointLight position={[0, 5, 0]} intensity={0.5} color="#ffffff" />
          <fog attach="fog" args={['#0f172a', 15, 30]} />
          <MoleculeScene
            molecule={
              currentMolecule || {
                id: 'demo',
                smiles: '',
                atoms: [],
                bonds: [],
              }
            }
            autoRotate={viewMode.autoRotate}
            mode={viewMode.mode}
            showHydrogens={viewMode.showHydrogens}
          />
          <OrbitControls
            enableDamping
            dampingFactor={0.05}
            minDistance={5}
            maxDistance={25}
          />
        </Canvas>

        <div className="absolute bottom-4 left-4 text-xs text-slate-500 bg-slate-900/80 px-3 py-2 rounded-lg">
          <p>🖱️ 拖拽旋转 | 滚轮缩放 | 右键平移</p>
        </div>

        <div className="absolute top-4 right-4 bg-slate-900/80 px-3 py-2 rounded-lg text-xs">
          <p className="text-slate-400 mb-2 font-medium">图例</p>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-gray-500 rounded" />
              <span className="text-slate-400">单键</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-blue-500 rounded-sm" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }} />
              <span className="text-slate-400">楔形向上</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-emerald-500 rounded-sm" style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' }} />
              <span className="text-slate-400">楔形向下</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-1 bg-amber-500 rounded" style={{ background: 'repeating-linear-gradient(90deg, #f59e0b, #f59e0b 3px, transparent 3px, transparent 6px)' }} />
              <span className="text-amber-400">不确定</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 border-2 border-amber-500 rounded-full" />
              <span className="text-amber-400">手性中心</span>
            </div>
          </div>
        </div>
      </div>

      {currentMolecule && (
        <div className="p-4 border-t border-slate-700/50 bg-slate-900/30">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-slate-500">分子式</p>
              <p className="text-sm font-mono text-cyan-400">
                {currentMolecule.formula || '-'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">分子量</p>
              <p className="text-sm font-mono text-cyan-400">
                {currentMolecule.molecularWeight
                  ? `${currentMolecule.molecularWeight} g/mol`
                  : '-'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">SMILES</p>
              <p className="text-xs font-mono text-cyan-400 truncate">
                {currentMolecule.smiles}
              </p>
            </div>
          </div>
          
          {chiralCenters.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-700/50">
              <div className="flex items-center gap-2 text-xs">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                <span className="text-slate-400">
                  手性中心: <span className="text-amber-400 font-medium">{chiralCenters.length}</span> 个
                  {chiralCenters.some(c => c.chiralLabel === 'unknown' || c.chiralLabel === 'racemic') && (
                    <span className="text-amber-300 ml-2">（部分构型未确定）</span>
                  )}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
