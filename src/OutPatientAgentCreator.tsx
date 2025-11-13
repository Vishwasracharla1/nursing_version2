import React, { useState } from 'react';
import {
  Bot,
  Shield,
  Eye,
  HandHeart,
  Zap,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  PlayCircle,
  FileJson,
  AlertCircle,
  Settings,
  Bell,
  BookOpen,
  Lock,
  Unlock,
  Activity,
} from 'lucide-react';

type RoleScope = 'OPD triage' | 'OP documentation' | 'OP discharge';
type AccessLevel = 'view' | 'assist' | 'act';
type AutonomyLevel = 'read' | 'suggest' | 'auto';

interface CompetencyMatrix {
  procedural: number;
  education: number;
  documentation: number;
  medSafety: number;
}

interface AgentPersona {
  agentName: string;
  roleScope: RoleScope[];
  safetyConstraints: string[];
  accessScope: AccessLevel;
  autonomyLevel: AutonomyLevel;
  toneStyle: string;
  competencyMatrix: CompetencyMatrix;
  capabilities: string[];
  guardrails: string[];
  uiHooks: string[];
  languageStyle: string;
}

const businessLawOptions = [
  { id: 'BL.id.verification', label: '2-factor ID verification' },
  { id: 'BL.vitals.protocol', label: 'Vitals frequency protocol' },
  { id: 'BL.doc.completeness', label: 'Documentation completeness' },
  { id: 'BL.med.safety', label: 'Medication safety checks' },
  { id: 'BL.asepsis', label: 'Aseptic technique checklist' },
  { id: 'BL.discharge.criteria', label: 'Discharge criteria validation' },
];

export default function OutPatientAgentCreator() {
  const [agentName, setAgentName] = useState('');
  const [roleScopes, setRoleScopes] = useState<RoleScope[]>([]);
  const [safetyConstraints, setSafetyConstraints] = useState<string[]>([]);
  const [accessScope, setAccessScope] = useState<AccessLevel>('assist');
  const [autonomyLevel, setAutonomyLevel] = useState<AutonomyLevel>('suggest');
  const [toneStyle, setToneStyle] = useState('Calm clinical assistant');
  const [competencies, setCompetencies] = useState<CompetencyMatrix>({
    procedural: 70,
    education: 80,
    documentation: 90,
    medSafety: 95,
  });
  const [showJson, setShowJson] = useState(false);

  const toggleRoleScope = (scope: RoleScope) => {
    setRoleScopes(prev =>
      prev.includes(scope) ? prev.filter(s => s !== scope) : [...prev, scope]
    );
  };

  const toggleSafetyConstraint = (constraint: string) => {
    setSafetyConstraints(prev =>
      prev.includes(constraint) ? prev.filter(c => c !== constraint) : [...prev, constraint]
    );
  };

  const generateAgentPersona = (): AgentPersona => {
    return {
      agentName,
      roleScope: roleScopes,
      safetyConstraints,
      accessScope,
      autonomyLevel,
      toneStyle,
      competencyMatrix: competencies,
      capabilities: generateCapabilities(),
      guardrails: generateGuardrails(),
      uiHooks: generateUIHooks(),
      languageStyle: toneStyle,
    };
  };

  const generateCapabilities = (): string[] => {
    const caps: string[] = [];
    if (roleScopes.includes('OPD triage')) {
      caps.push('Auto-calculate EWS from vitals', 'Risk stratification', 'Urgency flagging');
    }
    if (roleScopes.includes('OP documentation')) {
      caps.push('SNOMED code suggestions', 'Clinical text summarization', 'Template generation');
    }
    if (roleScopes.includes('OP discharge')) {
      caps.push('Discharge criteria validation', 'Summary generation', 'Follow-up scheduling');
    }
    return caps;
  };

  const generateGuardrails = (): string[] => {
    return safetyConstraints.map(sc => {
      const law = businessLawOptions.find(bl => bl.id === sc);
      return `Enforce: ${law?.label}`;
    });
  };

  const generateUIHooks = (): string[] => {
    const hooks: string[] = [];
    if (accessScope === 'view') hooks.push('Display insights only');
    if (accessScope === 'assist') hooks.push('Suggest actions with approval');
    if (accessScope === 'act') hooks.push('Execute with audit trail');
    return hooks;
  };

  const getAutonomyDescription = () => {
    switch (autonomyLevel) {
      case 'read': return 'Agent observes and reports data without suggestions';
      case 'suggest': return 'Agent analyzes and suggests actions for nurse approval';
      case 'auto': return 'Agent executes approved workflows automatically';
    }
  };

  const getAccessDescription = () => {
    switch (accessScope) {
      case 'view': return 'Read-only access to patient data';
      case 'assist': return 'Can suggest actions, requires approval';
      case 'act': return 'Can execute actions within safety bounds';
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb]">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Create Digital Nurse Agent</h1>
                <p className="text-sm text-gray-500">Configure AI assistant persona and capabilities</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-6 py-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-6">
            {/* Agent Name */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Agent Identity</h2>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Agent Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  placeholder="e.g., VitalGuard, TriageAI, DischargeAssist"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Role Scope */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Role Scope</h2>
              </div>
              <div className="space-y-2">
                {(['OPD triage', 'OP documentation', 'OP discharge'] as RoleScope[]).map((scope) => (
                  <button
                    key={scope}
                    onClick={() => toggleRoleScope(scope)}
                    className={`w-full px-4 py-3 rounded-lg text-left text-sm font-medium transition-all ${
                      roleScopes.includes(scope)
                        ? 'bg-primary-50 border-2 border-primary-500 text-primary-700'
                        : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{scope}</span>
                      {roleScopes.includes(scope) && (
                        <CheckCircle2 className="w-4 h-4 text-primary-600" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Safety Constraints */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Safety Constraints (BL Binders)</h2>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {businessLawOptions.map((law) => (
                  <button
                    key={law.id}
                    onClick={() => toggleSafetyConstraint(law.id)}
                    className={`px-3 py-2.5 rounded-lg text-left text-xs font-medium transition-all ${
                      safetyConstraints.includes(law.id)
                        ? 'bg-amber-50 border-2 border-amber-500 text-amber-800'
                        : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {safetyConstraints.includes(law.id) ? (
                        <Lock className="w-3.5 h-3.5 text-amber-600" />
                      ) : (
                        <Unlock className="w-3.5 h-3.5 text-gray-400" />
                      )}
                      <span>{law.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Access Scope */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Access Scope</h2>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {(['view', 'assist', 'act'] as AccessLevel[]).map((level) => (
                  <button
                    key={level}
                    onClick={() => setAccessScope(level)}
                    className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                      accessScope === level
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-800">{getAccessDescription()}</p>
              </div>
            </div>

            {/* Autonomy Slider */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Autonomy Level</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  {(['read', 'suggest', 'auto'] as AutonomyLevel[]).map((level, idx) => (
                    <button
                      key={level}
                      onClick={() => setAutonomyLevel(level)}
                      className={`flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        autonomyLevel === level
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <p className="text-xs text-purple-800">{getAutonomyDescription()}</p>
                </div>
              </div>
            </div>

            {/* Tone Style */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Tone Style</h2>
              </div>
              <div>
                <input
                  type="text"
                  value={toneStyle}
                  onChange={(e) => setToneStyle(e.target.value)}
                  placeholder="e.g., Calm clinical assistant, Empathetic guide"
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
                <p className="mt-2 text-xs text-gray-500">
                  Defines the communication style and personality of the agent
                </p>
              </div>
            </div>

            {/* Competency Matrix */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-primary-600" />
                <h2 className="text-lg font-semibold text-gray-900">Competency Matrix</h2>
              </div>
              <div className="space-y-4">
                {Object.entries(competencies).map(([key, value]) => (
                  <div key={key}>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700 capitalize">
                        {key === 'medSafety' ? 'Med Safety' : key}
                      </label>
                      <span className="text-sm font-semibold text-primary-600">{value}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) =>
                        setCompetencies({ ...competencies, [key]: parseInt(e.target.value) })
                      }
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Sidebar - JSON Output */}
          <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm sticky top-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <FileJson className="w-5 h-5 text-primary-600" />
                  <h2 className="text-lg font-semibold text-gray-900">Agent Persona</h2>
                </div>
                <button
                  onClick={() => setShowJson(!showJson)}
                  className="text-xs font-medium text-primary-600 hover:text-primary-700"
                >
                  {showJson ? 'Hide' : 'Show'} JSON
                </button>
              </div>

              <div className="space-y-4">
                {/* Summary */}
                <div className="p-4 bg-gray-50 rounded-lg space-y-3">
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Agent Name</div>
                    <div className="text-sm font-semibold text-gray-900">
                      {agentName || 'Not set'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Role Scopes</div>
                    <div className="text-sm text-gray-900">
                      {roleScopes.length > 0 ? roleScopes.join(', ') : 'None selected'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Access Level</div>
                    <div className="text-sm font-semibold text-gray-900 capitalize">
                      {accessScope}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-gray-500 mb-1">Autonomy</div>
                    <div className="text-sm font-semibold text-gray-900 capitalize">
                      {autonomyLevel}
                    </div>
                  </div>
                </div>

                {/* JSON Output */}
                {showJson && (
                  <div className="p-4 bg-gray-900 rounded-lg overflow-auto max-h-96">
                    <pre className="text-xs text-green-400 font-mono">
                      {JSON.stringify(generateAgentPersona(), null, 2)}
                    </pre>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="space-y-2">
                  <button className="w-full px-4 py-2.5 bg-primary-500 hover:bg-primary-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                    <PlayCircle className="w-4 h-4" />
                    Test Agent in Workflow
                  </button>
                  <button className="w-full px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-white text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Generate Standard Phrases
                  </button>
                  <button className="w-full px-4 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                    <Shield className="w-4 h-4" />
                    See Allowed/Blocked Actions
                  </button>
                </div>

                {/* Warnings */}
                {safetyConstraints.length === 0 && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-amber-800">
                      No safety constraints selected. Agent will have minimal guardrails.
                    </p>
                  </div>
                )}

                {!agentName && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-red-800">
                      Agent name is required to generate persona.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
