import React, { useState } from 'react';
import {
  User,
  Bot,
  CheckCircle2,
  AlertTriangle,
  Clock,
  ChevronDown,
  ChevronUp,
  Zap,
  Shield,
  Sparkles,
} from 'lucide-react';

type TaskCardProps = {
  step: any;
  state: any;
  laws: any[];
  onComplete: () => void;
  onAgentAction: (action: string) => void;
  canComplete: { can: boolean; reason?: string };
};

export default function TaskCard({
  step,
  state,
  laws,
  onComplete,
  onAgentAction,
  canComplete,
}: TaskCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showAIReasoning, setShowAIReasoning] = useState(false);

  const getAgentAction = () => {
    if (step.sub_step.toLowerCase().includes('bcma'))
      return { key: 'bcma_validated', label: 'Verify BCMA', completed: state.dhActions.bcma_validated };
    if (step.sub_step.toLowerCase().includes('pump'))
      return { key: 'dual_rn_validated', label: 'Dual RN Check', completed: state.dhActions.dual_rn_validated };
    if (step.sub_step.toLowerCase().includes('vitals'))
      return { key: 'vitals_recorded', label: 'Capture Vitals', completed: state.dhActions.vitals_recorded };
    if (step.sub_step.toLowerCase().includes('isbar'))
      return { key: 'isbar_complete', label: 'Draft ISBAR', completed: state.dhActions.isbar_complete };
    if (step.sub_step.toLowerCase().includes('progress') || step.sub_step.toLowerCase().includes('education'))
      return { key: 'template_generated', label: 'Generate Template', completed: state.dhActions.template_generated };
    return null;
  };

  const agentAction = getAgentAction();

  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-mono text-gray-400">{step.activity_id}</span>
              {state.completed && (
                <div className="flex items-center gap-1 px-2 py-0.5 bg-teal-50 text-teal-700 rounded-full text-xs font-medium">
                  <CheckCircle2 className="w-3 h-3" />
                  Complete
                </div>
              )}
              {!canComplete.can && !state.completed && (
                <div className="flex items-center gap-1 px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
                  <AlertTriangle className="w-3 h-3" />
                  Blocked
                </div>
              )}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{step.activity_detail}</h3>
            <p className="text-sm text-gray-600">{step.sub_step}</p>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {expanded ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>

        {laws.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {laws.map((law) => (
              <div
                key={law.id}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-primary-50 border border-primary-200 rounded-lg"
              >
                <Shield className="w-3 h-3 text-primary-600" />
                <span className="text-xs font-medium text-primary-700">{law.title.split(' ').slice(0, 3).join(' ')}</span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <span>Nurse Action</span>
            </div>

            <button
              onClick={onComplete}
              disabled={state.completed || !canComplete.can}
              className={`w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                state.completed
                  ? 'bg-teal-50 text-teal-700 border-2 border-teal-200 cursor-not-allowed'
                  : !canComplete.can
                  ? 'bg-gray-50 text-gray-400 border-2 border-gray-200 cursor-not-allowed'
                  : 'bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
              }`}
              title={!canComplete.can ? canComplete.reason : ''}
            >
              {state.completed ? (
                <span className="flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  Completed
                </span>
              ) : (
                'Complete Task'
              )}
            </button>

            {!canComplete.can && !state.completed && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <p className="text-xs text-amber-700">{canComplete.reason}</p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <span>AI Agent</span>
            </div>

            <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl">
              <div className="text-xs font-semibold text-primary-600 mb-1">{step.dh_agent}</div>
              <div className="text-xs text-gray-600">{step.dh_function}</div>
            </div>

            {agentAction && (
              <button
                onClick={() => onAgentAction(agentAction.key)}
                disabled={agentAction.completed}
                className={`w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  agentAction.completed
                    ? 'bg-teal-50 text-teal-700 border-2 border-teal-200'
                    : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5'
                }`}
              >
                {agentAction.completed ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    {agentAction.label} ✓
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    {agentAction.label}
                  </span>
                )}
              </button>
            )}

            {agentAction && !agentAction.completed && (
              <button
                onClick={() => setShowAIReasoning(!showAIReasoning)}
                className="w-full text-xs text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center gap-1 py-1"
              >
                <Zap className="w-3 h-3" />
                {showAIReasoning ? 'Hide' : 'Show'} AI Reasoning
              </button>
            )}
          </div>
        </div>

        {showAIReasoning && agentAction && !agentAction.completed && (
          <div className="mt-4 p-4 bg-gradient-to-br from-primary-50 to-primary-100 border-2 border-primary-200 rounded-xl">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-white" />
              </div>
              <span className="text-sm font-semibold text-gray-900">AI Reasoning</span>
            </div>
            <div className="space-y-2 text-xs text-gray-700">
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 bg-primary-500 rounded-full mt-1.5"></div>
                <p><span className="font-semibold">Context:</span> {step.timing}</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 bg-primary-500 rounded-full mt-1.5"></div>
                <p><span className="font-semibold">Evidence Required:</span> {step.evidence}</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1 h-1 bg-primary-500 rounded-full mt-1.5"></div>
                <p><span className="font-semibold">Orchestration:</span> {step.orchestration}</p>
              </div>
              {step.alerts && (
                <div className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-amber-500 rounded-full mt-1.5"></div>
                  <p><span className="font-semibold text-amber-700">Safety Alert:</span> {step.alerts}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {expanded && (
          <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-gray-500 block mb-1">Expected Outcome</span>
                <span className="text-gray-900">{step.expected_outcome}</span>
              </div>
              <div>
                <span className="text-gray-500 block mb-1">Evidence</span>
                <span className="text-gray-900">{step.evidence}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className="text-xs text-gray-600">{step.timing}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
