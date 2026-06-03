import { MoleculeEditor } from '../components/MoleculeEditor';
import { MoleculeViewer3D } from '../components/MoleculeViewer3D';
import { RouteTree } from '../components/RouteTree';
import { ReactionDetailPanel } from '../components/ReactionDetailPanel';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto p-6">
        <header className="mb-8 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-lg shadow-cyan-500/30">
              <svg
                className="w-8 h-8 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="3" />
                <circle cx="6" cy="6" r="2" />
                <circle cx="18" cy="6" r="2" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
                <line x1="9.5" y1="9.5" x2="6.5" y2="7.5" />
                <line x1="14.5" y1="9.5" x2="17.5" y2="7.5" />
                <line x1="9.5" y1="14.5" x2="6.5" y2="16.5" />
                <line x1="14.5" y1="14.5" x2="17.5" y2="16.5" />
              </svg>
            </div>
            <div className="text-left">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                RetroSyn AI
              </h1>
              <p className="text-slate-400 text-sm">智能逆合成分析平台</p>
            </div>
          </div>
          <p className="text-slate-400 max-w-2xl mx-auto">
            输入目标分子SMILES，AI将为您预测可能的合成路线，
            支持3D分子可视化和交互式反应路线探索
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-1">
            <MoleculeEditor />
          </div>
          <div className="lg:col-span-2">
            <MoleculeViewer3D />
          </div>
        </div>

        <div className="mb-6">
          <RouteTree />
        </div>

        <footer className="text-center text-slate-500 text-sm py-4">
          <p>RetroSyn AI © 2024 - 基于AI的逆合成分析工具</p>
        </footer>
      </div>

      <ReactionDetailPanel />
    </div>
  );
}
