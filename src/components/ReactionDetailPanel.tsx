import { X, FlaskConical, Thermometer, Clock, Droplets, Beaker, BookOpen, CheckCircle2, DollarSign, Zap, Trash2, Users } from 'lucide-react';
import { useAppStore } from '../store';
import { getReactionConditions } from '../services/mockData';
import { estimateReactionCost } from '../services/costCalculator';

export const ReactionDetailPanel = () => {
  const { selectedReactionNode, setSelectedReactionNode } = useAppStore();

  if (!selectedReactionNode) return null;

  const { molecule, reaction, type } = selectedReactionNode;
  const additionalConditions = reaction?.name ? getReactionConditions(reaction.name) : [];

  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-slate-900/95 backdrop-blur-lg border-l border-slate-700/50 shadow-2xl z-50 flex flex-col">
      <div className="p-4 border-b border-slate-700/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-xl ${
              type === 'reaction'
                ? 'bg-violet-500/20 text-violet-400'
                : type === 'starting'
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-cyan-500/20 text-cyan-400'
            }`}
          >
            <FlaskConical className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-white">
              {type === 'reaction' ? '反应详情' : type === 'starting' ? '起始原料' : '分子信息'}
            </h3>
            <p className="text-xs text-slate-400">详细信息</p>
          </div>
        </div>
        <button
          onClick={() => setSelectedReactionNode(null)}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {molecule && (
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <Beaker className="w-4 h-4 text-cyan-400" />
              分子信息
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 mb-1">名称</p>
                <p className="text-white font-medium">{molecule.name || '未命名'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">分子式</p>
                <p className="text-cyan-400 font-mono">{molecule.formula || '-'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">分子量</p>
                <p className="text-cyan-400 font-mono">
                  {molecule.molecularWeight ? `${molecule.molecularWeight} g/mol` : '-'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 mb-1">SMILES</p>
                <p className="text-cyan-400 font-mono text-xs break-all">{molecule.smiles}</p>
              </div>
            </div>
          </div>
        )}

        {reaction && (
          <>
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-violet-400" />
                反应条件
              </h4>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-slate-500 mb-1">反应类型</p>
                  <p className="text-violet-400 font-medium">{reaction.name}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500 mb-1">试剂</p>
                  <div className="flex flex-wrap gap-1">
                    {reaction.reagents.map((reagent, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-violet-500/20 text-violet-300 text-xs rounded-md"
                      >
                        {reagent}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      溶剂
                    </p>
                    <p className="text-white text-sm">{reaction.solvent}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                      <Thermometer className="w-3 h-3" />
                      温度
                    </p>
                    <p className="text-white text-sm">{reaction.temperature}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      时间
                    </p>
                    <p className="text-white text-sm">{reaction.time}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 mb-1 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      产率
                    </p>
                    <p className="text-emerald-400 text-sm font-medium">{reaction.yield}</p>
                  </div>
                </div>
                {reaction.catalyst && (
                  <div>
                    <p className="text-xs text-slate-500 mb-1">催化剂</p>
                    <p className="text-white text-sm">{reaction.catalyst}</p>
                  </div>
                )}
                {reaction.notes && (
                  <div>
                    <p className="text-xs text-slate-500 mb-1">备注</p>
                    <p className="text-slate-300 text-sm">{reaction.notes}</p>
                  </div>
                )}
              </div>
            </div>

            <CostEstimatePanel reaction={reaction} />
          </>
        )}

        {additionalConditions.length > 0 && (
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-amber-400" />
              其他可选条件
            </h4>
            <div className="space-y-3">
              {additionalConditions.map((cond, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-900/50 rounded-lg border border-slate-700/30"
                >
                  <p className="text-sm font-medium text-amber-400 mb-2">{cond.name}</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-slate-500">溶剂</p>
                      <p className="text-slate-300">{cond.solvent}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">温度</p>
                      <p className="text-slate-300">{cond.temperature}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">时间</p>
                      <p className="text-slate-300">{cond.time}</p>
                    </div>
                    <div>
                      <p className="text-slate-500">产率</p>
                      <p className="text-emerald-400">{cond.yield}</p>
                    </div>
                  </div>
                  {cond.catalyst && (
                    <div className="mt-2">
                      <p className="text-xs text-slate-500">催化剂</p>
                      <p className="text-xs text-slate-300">{cond.catalyst}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {reaction?.references && reaction.references.length > 0 && (
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
            <h4 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-400" />
              参考文献
            </h4>
            <div className="space-y-2">
              {reaction.references.map((ref, idx) => (
                <p key={idx} className="text-xs text-slate-400 italic">
                  {ref}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const CostEstimatePanel = ({ reaction }: { reaction: any }) => {
  const costEstimate = estimateReactionCost(reaction);

  const costBreakdown = [
    { label: '试剂成本', value: costEstimate.reagentsCost, icon: FlaskConical, color: 'text-violet-400' },
    { label: '溶剂成本', value: costEstimate.solventCost, icon: Droplets, color: 'text-blue-400' },
    { label: '催化剂', value: costEstimate.catalystCost, icon: Beaker, color: 'text-amber-400' },
    { label: '能源成本', value: costEstimate.energyCost, icon: Zap, color: 'text-yellow-400' },
    { label: '三废处理', value: costEstimate.wasteDisposalCost, icon: Trash2, color: 'text-orange-400' },
    { label: '人工成本', value: costEstimate.laborCost, icon: Users, color: 'text-green-400' },
  ];

  return (
    <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
      <h4 className="text-sm font-semibold text-white mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <DollarSign className="w-4 h-4 text-emerald-400" />
          成本估算 (1g 规模)
        </div>
        <span className="text-lg font-bold text-emerald-400">
          ${costEstimate.totalCost.toFixed(2)}
        </span>
      </h4>
      
      <div className="space-y-2">
        {costBreakdown.map((item, idx) => {
          const IconComponent = item.icon;
          return (
            <div
              key={idx}
              className="flex items-center justify-between text-xs"
            >
              <div className="flex items-center gap-2">
                <IconComponent className={`w-4 h-4 ${item.color}`} />
                <span className="text-slate-400">{item.label}</span>
              </div>
              <span className="text-white font-mono">
                ${item.value.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 pt-3 border-t border-slate-700/50">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-400">单位成本</span>
          <span className="text-sm font-bold text-emerald-400">
            ${costEstimate.costPerGram.toFixed(2)}/g
          </span>
        </div>
      </div>

      <div className="mt-3 p-2 bg-slate-900/50 rounded-lg">
        <p className="text-[10px] text-slate-500 text-center">
          * 以上为估算值，实际成本可能因供应商、采购量、地区等因素而异
        </p>
      </div>
    </div>
  );
};
