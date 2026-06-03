import { useState } from 'react';
import { Search, X, FlaskConical, Beaker } from 'lucide-react';
import { useAppStore } from '../store';
import { commonMolecules } from '../services/mockData';
import { Molecule } from '../types';

export const MoleculeEditor = () => {
  const [smilesInput, setSmilesInput] = useState('');
  const [isValid, setIsValid] = useState(true);
  const { setCurrentMolecule, performAnalysis, isAnalyzing } = useAppStore();

  const validateSmiles = (smiles: string): boolean => {
    if (!smiles.trim()) return true;
    const smilesPattern = /^[A-Za-z0-9@+\-\[\]\(\)\\\/%=#$.]+$/;
    return smilesPattern.test(smiles);
  };

  const handleSmilesChange = (value: string) => {
    setSmilesInput(value);
    setIsValid(validateSmiles(value));
  };

  const handleSelectMolecule = (molecule: Molecule) => {
    setSmilesInput(molecule.smiles);
    setIsValid(true);
    setCurrentMolecule(molecule);
  };

  const handleClear = () => {
    setSmilesInput('');
    setIsValid(true);
    setCurrentMolecule(null);
  };

  const handleAnalyze = async () => {
    if (!smilesInput.trim() || !isValid) return;
    await performAnalysis(smilesInput);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700/50 shadow-xl">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl">
          <FlaskConical className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">分子编辑器</h2>
          <p className="text-sm text-slate-400">输入SMILES或选择常用分子</p>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-slate-500" />
          </div>
          <input
            type="text"
            value={smilesInput}
            onChange={(e) => handleSmilesChange(e.target.value)}
            placeholder="输入SMILES字符串, 如: CC(=O)OC1=CC=CC=C1C(=O)O"
            className={`w-full pl-12 pr-12 py-4 bg-slate-900/50 border-2 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all duration-200 font-mono text-sm ${
              isValid ? 'border-slate-700/50' : 'border-red-500/50 focus:ring-red-500/50'
            }`}
          />
          {smilesInput && (
            <button
              onClick={handleClear}
              className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-500 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {!isValid && (
          <p className="text-sm text-red-400 flex items-center gap-2">
            <X className="w-4 h-4" />
            SMILES格式无效
          </p>
        )}

        <div>
          <p className="text-sm text-slate-400 mb-3 flex items-center gap-2">
            <Beaker className="w-4 h-4" />
            常用分子
          </p>
          <div className="grid grid-cols-2 gap-2">
            {commonMolecules.map((molecule) => (
              <button
                key={molecule.id}
                onClick={() => handleSelectMolecule(molecule)}
                className="group p-3 bg-slate-900/30 hover:bg-slate-700/50 border border-slate-700/30 hover:border-cyan-500/50 rounded-xl text-left transition-all duration-200"
              >
                <p className="text-sm font-medium text-white group-hover:text-cyan-400 transition-colors truncate">
                  {molecule.name}
                </p>
                <p className="text-xs text-slate-500 font-mono truncate mt-1">
                  {molecule.formula}
                </p>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAnalyze}
          disabled={!smilesInput.trim() || !isValid || isAnalyzing}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 disabled:shadow-none flex items-center justify-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              分析中...
            </>
          ) : (
            <>
              <FlaskConical className="w-5 h-5" />
              开始逆合成分析
            </>
          )}
        </button>
      </div>
    </div>
  );
};
