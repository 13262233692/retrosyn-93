import { useEffect } from 'react';
import { History, Trash2, PlayCircle, Clock, FlaskConical, Search, X } from 'lucide-react';
import { useAppStore } from '../store';
import { useNavigate } from 'react-router-dom';

export default function HistoryPage() {
  const { analysisHistory, loadHistory, removeFromHistory, clearHistory, setCurrentMolecule, setRoutes } =
    useAppStore();
  const navigate = useNavigate();

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleReplay = (record: any) => {
    setCurrentMolecule(record.targetMolecule);
    setRoutes(record.routes);
    navigate('/');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-5xl mx-auto p-6">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate('/')}
                className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <div>
                <h1 className="text-2xl font-bold text-white">分析历史记录</h1>
                <p className="text-sm text-slate-400">
                  共 {analysisHistory.length} 条记录
                </p>
              </div>
            </div>
            {analysisHistory.length > 0 && (
              <button
                onClick={clearHistory}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                清空历史
              </button>
            )}
          </div>
        </header>

        {analysisHistory.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex p-6 bg-slate-800/50 rounded-full mb-6">
              <History className="w-16 h-16 text-slate-600" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">暂无历史记录</h3>
            <p className="text-slate-400 mb-6">开始您的第一次逆合成分析吧</p>
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-xl hover:opacity-90 transition-opacity"
            >
              <FlaskConical className="w-5 h-5" />
              开始分析
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {analysisHistory.map((record) => (
              <div
                key={record.id}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-5 hover:border-slate-600/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="p-2 bg-cyan-500/20 rounded-xl">
                        <FlaskConical className="w-5 h-5 text-cyan-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {record.targetMolecule.name || '未命名分子'}
                        </h3>
                        <p className="text-xs text-slate-500 font-mono">
                          {record.targetMolecule.smiles}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 text-sm">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Clock className="w-4 h-4" />
                        {formatDate(record.createdAt)}
                      </div>
                      <div className="flex items-center gap-2 text-slate-400">
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 6h16M4 10h16M4 14h16M4 18h16"
                          />
                        </svg>
                        {record.routes.length} 条合成路线
                      </div>
                      {record.targetMolecule.formula && (
                        <div className="text-cyan-400 font-mono">
                          {record.targetMolecule.formula}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleReplay(record)}
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-lg transition-colors"
                    >
                      <PlayCircle className="w-4 h-4" />
                      查看
                    </button>
                    <button
                      onClick={() => removeFromHistory(record.id)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
