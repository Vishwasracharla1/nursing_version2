import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Brain,
  Heart,
  Shield,
  Zap,
  HelpCircle,
  Battery,
  TrendingUp,
  Clock,
  Users,
  Pill,
  FileCheck,
  BusFront,
  CheckCircle2,
  Lightbulb,
  Coffee,
  Target,
  AlertCircle,
  Bot,
  ToggleLeft,
  ToggleRight,
} from 'lucide-react';

type CognitiveBurden = 'low' | 'medium' | 'high' | 'critical';
type PhaseType = 'Arrival' | 'Triage' | 'Assessment' | 'Orders' | 'Treatment' | 'Disposition';

interface WorkflowNode {
  id: string;
  phase: PhaseType;
  task: string;
  outcome: string;
  riskIfSkipped: string;
  safetyRationale: string;
  wellbeingNote: string;
  cognitiveBurden: CognitiveBurden;
  whyNowReason: string;
  timeImpact: string;
  dhSupportAvailable: boolean;
  bmCategory: string;
}

const workflowNodes: WorkflowNode[] = [
  {
    id: 'node-001',
    phase: 'Arrival',
    task: 'Patient Registration & ID Verification',
    outcome: 'Correct patient identification prevents medication errors and ensures proper medical record linkage',
    riskIfSkipped: 'Wrong patient treatment, medication given to wrong person, liability exposure',
    safetyRationale: 'Joint Commission identifies patient misidentification as a leading cause of medical errors. Two-identifier verification is mandatory.',
    wellbeingNote: 'Quick task when DH auto-pulls records. Reduces registration stress.',
    cognitiveBurden: 'low',
    whyNowReason: 'Every treatment decision depends on correct identity. Wrong patient = catastrophic error.',
    timeImpact: '2 minutes with DH assist',
    dhSupportAvailable: true,
    bmCategory: 'Patient Safety Foundation',
  },
  {
    id: 'node-002',
    phase: 'Triage',
    task: 'Vital Signs & ESI Assignment',
    outcome: 'Accurate acuity determination ensures critical patients are seen first, reducing mortality',
    riskIfSkipped: 'Septic or MI patients could wait hours, leading to preventable death',
    safetyRationale: 'ESI 1-2 patients have time-sensitive emergencies. Sepsis mortality increases 8% per hour of delayed treatment.',
    wellbeingNote: 'DH auto-calculates EWS and suggests ESI, reducing decision fatigue during high-volume periods.',
    cognitiveBurden: 'high',
    whyNowReason: 'Sepsis kills. Every minute without triage = 8% mortality increase for septic patients.',
    timeImpact: '5 minutes critical window',
    dhSupportAvailable: true,
    bmCategory: 'Time-to-Treatment Outcomes',
  },
  {
    id: 'node-003',
    phase: 'Assessment',
    task: 'Primary Survey (ABCDE)',
    outcome: 'Identifies life-threatening conditions requiring immediate intervention',
    riskIfSkipped: 'Airway obstruction, tension pneumothorax, or severe bleeding could be missed',
    safetyRationale: 'Trauma and critical care protocols mandate ABCDE sequence. Airway failure is the fastest path to death in ED.',
    wellbeingNote: 'Systematic approach reduces mental load. DH provides checklist prompts so you never miss a step.',
    cognitiveBurden: 'critical',
    whyNowReason: 'Airway compromise kills in minutes. Breathing problems in 5-10 min. Circulation issues in 15-30 min.',
    timeImpact: '3-5 minutes can save a life',
    dhSupportAvailable: true,
    bmCategory: 'Critical Care Standards',
  },
  {
    id: 'node-004',
    phase: 'Orders',
    task: 'Medication Safety Verification (BCMA)',
    outcome: 'Prevents medication errors, which harm 1.5 million patients annually in the US',
    riskIfSkipped: 'Wrong drug, wrong dose, wrong patient, wrong route - all potentially fatal',
    safetyRationale: 'IOM reports 7,000+ deaths annually from medication errors. BCMA reduces errors by 85%.',
    wellbeingNote: 'Scanning takes 15 seconds but prevents career-ending mistakes and patient harm. DH tracks for you.',
    cognitiveBurden: 'medium',
    whyNowReason: 'One wrong medication can kill. Your license and their life depend on this scan.',
    timeImpact: '15 seconds = career protection',
    dhSupportAvailable: true,
    bmCategory: 'Medication Safety',
  },
  {
    id: 'node-005',
    phase: 'Treatment',
    task: 'Pain Reassessment within 30 minutes',
    outcome: 'Validates treatment effectiveness and identifies complications early',
    riskIfSkipped: 'Inadequate pain control, missed adverse reactions, patient suffering',
    safetyRationale: 'Pain is the 5th vital sign. Uncontrolled pain increases complications, delays discharge, and reduces satisfaction.',
    wellbeingNote: 'DH reminds you when reassessment is due. No need to mentally track multiple timers.',
    cognitiveBurden: 'medium',
    whyNowReason: 'Uncontrolled pain causes suffering and indicates treatment failure. Shows you care.',
    timeImpact: '2 minutes every 30 min',
    dhSupportAvailable: true,
    bmCategory: 'Patient Experience & Safety',
  },
  {
    id: 'node-006',
    phase: 'Disposition',
    task: 'ISBAR Handoff Communication',
    outcome: 'Complete information transfer prevents errors during transitions of care',
    riskIfSkipped: 'Critical information lost, treatment delays, medication errors, readmissions',
    safetyRationale: '80% of serious medical errors involve miscommunication during handoffs. ISBAR is evidence-based.',
    wellbeingNote: 'DH generates ISBAR template from your documentation. Just review and hand off confidently.',
    cognitiveBurden: 'high',
    whyNowReason: 'Handoff failures kill. Complete communication = safe transition. Your responsibility ends properly.',
    timeImpact: '5 minutes for complete safety',
    dhSupportAvailable: true,
    bmCategory: 'Transition of Care',
  },
];

export default function EDMeaningLayer() {
  const [selectedNode, setSelectedNode] = useState<WorkflowNode | null>(workflowNodes[0]);
  const [showWhyNow, setShowWhyNow] = useState(true);
  const [mentalLoad, setMentalLoad] = useState(65);
  const [dhSupportLevel, setDhSupportLevel] = useState<'minimal' | 'moderate' | 'max'>('moderate');

  const getCognitiveBurdenColor = (burden: CognitiveBurden) => {
    switch (burden) {
      case 'low': return 'bg-green-100 border-green-300 text-green-800';
      case 'medium': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'high': return 'bg-orange-100 border-orange-300 text-orange-800';
      case 'critical': return 'bg-red-100 border-red-300 text-red-800';
    }
  };

  const getCognitiveBurdenIcon = (burden: CognitiveBurden) => {
    switch (burden) {
      case 'low': return Brain;
      case 'medium': return Brain;
      case 'high': return AlertTriangle;
      case 'critical': return AlertCircle;
    }
  };

  const getPhaseIcon = (phase: PhaseType) => {
    switch (phase) {
      case 'Arrival': return Users;
      case 'Triage': return Activity;
      case 'Assessment': return FileCheck;
      case 'Orders': return Pill;
      case 'Treatment': return Heart;
      case 'Disposition': return BusFront;
    }
  };

  const getMentalLoadColor = (load: number) => {
    if (load < 40) return 'bg-green-500';
    if (load < 70) return 'bg-yellow-500';
    if (load < 85) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const getMentalLoadStatus = (load: number) => {
    if (load < 40) return { label: 'Optimal', color: 'text-green-700' };
    if (load < 70) return { label: 'Manageable', color: 'text-yellow-700' };
    if (load < 85) return { label: 'High', color: 'text-orange-700' };
    return { label: 'Overload Risk', color: 'text-red-700' };
  };

  const toggleDHSupport = () => {
    const levels: Array<'minimal' | 'moderate' | 'max'> = ['minimal', 'moderate', 'max'];
    const currentIndex = levels.indexOf(dhSupportLevel);
    const nextLevel = levels[(currentIndex + 1) % levels.length];
    setDhSupportLevel(nextLevel);

    if (nextLevel === 'max') {
      setMentalLoad(Math.max(25, mentalLoad - 30));
    } else if (nextLevel === 'moderate') {
      setMentalLoad(Math.min(65, mentalLoad + 15));
    } else {
      setMentalLoad(Math.min(85, mentalLoad + 20));
    }
  };

  return (
    <div className="min-h-screen bg-[#f8f9fb] flex">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">ED Meaning Layer</h1>
                  <p className="text-sm text-gray-500">Understanding WHY tasks matter - Reducing cognitive load</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowWhyNow(!showWhyNow)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-2 ${
                    showWhyNow
                      ? 'bg-blue-100 text-blue-700 border border-blue-300'
                      : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <HelpCircle className="w-4 h-4" />
                  Why Now? Assistant
                </button>
              </div>
            </div>
          </div>
        </header>

        <div className="p-6">
          {/* Workflow Nodes Grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {workflowNodes.map((node) => {
              const PhaseIcon = getPhaseIcon(node.phase);
              const BurdenIcon = getCognitiveBurdenIcon(node.cognitiveBurden);
              const isSelected = selectedNode?.id === node.id;

              return (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`text-left transition-all ${
                    isSelected
                      ? 'ring-2 ring-blue-500 shadow-lg'
                      : 'hover:shadow-md'
                  }`}
                >
                  <div className={`bg-white rounded-xl border-2 p-6 ${
                    isSelected ? 'border-blue-500' : 'border-gray-200'
                  }`}>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                          <PhaseIcon className="w-6 h-6 text-red-600" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                            {node.phase}
                          </div>
                          <h3 className="text-base font-bold text-gray-900">{node.task}</h3>
                        </div>
                      </div>
                      {node.dhSupportAvailable && (
                        <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Bot className="w-4 h-4 text-purple-600" />
                        </div>
                      )}
                    </div>

                    {/* Cognitive Burden Badge */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border-2 ${getCognitiveBurdenColor(node.cognitiveBurden)}`}>
                        <BurdenIcon className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase">{node.cognitiveBurden} Load</span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        {node.timeImpact}
                      </div>
                    </div>

                    {/* Quick Preview */}
                    <div className="space-y-2">
                      <div className="flex items-start gap-2">
                        <Target className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700 line-clamp-2">{node.outcome}</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-700 line-clamp-2">{node.riskIfSkipped}</p>
                      </div>
                    </div>

                    {/* BM Category */}
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center gap-2 text-xs text-gray-500">
                        <Shield className="w-3 h-3" />
                        <span className="font-medium">{node.bmCategory}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detailed View */}
          {selectedNode && (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
              <div className="flex items-start gap-4 mb-6">
                {React.createElement(getPhaseIcon(selectedNode.phase), {
                  className: 'w-8 h-8 text-red-600',
                })}
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{selectedNode.task}</h2>
                  <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-md">
                    {selectedNode.phase} Phase
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                  {/* Outcome Significance */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Target className="w-5 h-5 text-green-600" />
                      <h3 className="text-sm font-semibold text-gray-900">Outcome Significance (BM)</h3>
                    </div>
                    <p className="text-sm text-gray-700 leading-relaxed">{selectedNode.outcome}</p>
                  </div>

                  {/* Risk if Skipped */}
                  <div className="p-4 bg-red-50 rounded-lg border border-red-200">
                    <div className="flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                      <h3 className="text-sm font-semibold text-red-900">Risk if Skipped</h3>
                    </div>
                    <p className="text-sm text-red-800 leading-relaxed">{selectedNode.riskIfSkipped}</p>
                  </div>

                  {/* Patient Safety Rationale */}
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-blue-600" />
                      <h3 className="text-sm font-semibold text-blue-900">Patient-Safety Rationale</h3>
                    </div>
                    <p className="text-sm text-blue-800 leading-relaxed">{selectedNode.safetyRationale}</p>
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  {/* Nurse Wellbeing Note */}
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Coffee className="w-5 h-5 text-green-600" />
                      <h3 className="text-sm font-semibold text-green-900">Nurse Wellbeing Note</h3>
                    </div>
                    <p className="text-sm text-green-800 leading-relaxed">{selectedNode.wellbeingNote}</p>
                  </div>

                  {/* Cognitive Burden */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-5 h-5 text-gray-700" />
                      <h3 className="text-sm font-semibold text-gray-900">Cognitive Burden Analysis</h3>
                    </div>
                    <div className={`p-4 rounded-lg border-2 ${getCognitiveBurdenColor(selectedNode.cognitiveBurden)}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold uppercase">{selectedNode.cognitiveBurden} Mental Load</span>
                        {React.createElement(getCognitiveBurdenIcon(selectedNode.cognitiveBurden), {
                          className: 'w-5 h-5',
                        })}
                      </div>
                      <p className="text-xs opacity-90">
                        {selectedNode.cognitiveBurden === 'low' && 'Simple task with minimal decision-making required.'}
                        {selectedNode.cognitiveBurden === 'medium' && 'Moderate focus needed but routine process.'}
                        {selectedNode.cognitiveBurden === 'high' && 'Complex task requiring significant mental effort.'}
                        {selectedNode.cognitiveBurden === 'critical' && 'High-stakes decision with serious consequences.'}
                      </p>
                    </div>
                  </div>

                  {/* Time Impact */}
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Clock className="w-5 h-5 text-purple-600" />
                      <h3 className="text-sm font-semibold text-purple-900">Time Investment</h3>
                    </div>
                    <p className="text-2xl font-bold text-purple-900 mb-1">{selectedNode.timeImpact}</p>
                    <p className="text-xs text-purple-700">Average time to complete this task safely</p>
                  </div>

                  {/* BM Category */}
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="flex items-center gap-2 mb-3">
                      <Shield className="w-5 h-5 text-gray-700" />
                      <h3 className="text-sm font-semibold text-gray-900">Business Meaning Category</h3>
                    </div>
                    <p className="text-sm font-bold text-gray-900">{selectedNode.bmCategory}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
        {/* Mental Load Indicator */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Battery className="w-5 h-5 text-gray-700" />
            <h3 className="text-sm font-semibold text-gray-900">Nurse Mental Load</h3>
          </div>

          {/* Load Bar */}
          <div className="mb-4">
            <div className="w-full h-8 bg-gray-200 rounded-lg overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${getMentalLoadColor(mentalLoad)}`}
                style={{ width: `${mentalLoad}%` }}
              />
            </div>
            <div className="flex items-center justify-between mt-2">
              <span className={`text-2xl font-bold ${getMentalLoadStatus(mentalLoad).color}`}>
                {mentalLoad}%
              </span>
              <span className={`text-sm font-semibold ${getMentalLoadStatus(mentalLoad).color}`}>
                {getMentalLoadStatus(mentalLoad).label}
              </span>
            </div>
          </div>

          {/* Status Description */}
          <div className="text-xs text-gray-600 leading-relaxed">
            {mentalLoad < 40 && 'You have cognitive capacity for complex tasks. Optimal performance zone.'}
            {mentalLoad >= 40 && mentalLoad < 70 && 'Normal workload. You\'re managing well. DH is helping where needed.'}
            {mentalLoad >= 70 && mentalLoad < 85 && 'High cognitive demand. Consider increasing DH support to reduce fatigue.'}
            {mentalLoad >= 85 && 'Overload risk detected. Strongly recommend Max DH support to prevent errors.'}
          </div>
        </div>

        {/* DH Support Toggle */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-2 mb-4">
            <Bot className="w-5 h-5 text-purple-600" />
            <h3 className="text-sm font-semibold text-gray-900">Assistive Automation</h3>
          </div>

          <button
            onClick={toggleDHSupport}
            className={`w-full p-4 rounded-lg border-2 transition-all ${
              dhSupportLevel === 'max'
                ? 'bg-purple-100 border-purple-300'
                : dhSupportLevel === 'moderate'
                ? 'bg-blue-100 border-blue-300'
                : 'bg-gray-100 border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm font-bold uppercase ${
                dhSupportLevel === 'max' ? 'text-purple-900' :
                dhSupportLevel === 'moderate' ? 'text-blue-900' :
                'text-gray-900'
              }`}>
                {dhSupportLevel} DH Support
              </span>
              {dhSupportLevel === 'max' ? (
                <ToggleRight className={`w-6 h-6 ${
                  dhSupportLevel === 'max' ? 'text-purple-600' : 'text-gray-600'
                }`} />
              ) : (
                <ToggleLeft className="w-6 h-6 text-gray-600" />
              )}
            </div>
            <p className="text-xs text-gray-700 text-left">
              {dhSupportLevel === 'minimal' && 'DH provides basic reminders only. You handle most tasks manually.'}
              {dhSupportLevel === 'moderate' && 'DH auto-completes routine tasks and provides smart suggestions.'}
              {dhSupportLevel === 'max' && 'DH handles all automatable tasks. You focus only on clinical decisions.'}
            </p>
          </button>

          <p className="text-xs text-gray-500 mt-3 text-center">
            Tap to cycle: Minimal → Moderate → Max
          </p>
        </div>

        {/* Why Now? Assistant */}
        {showWhyNow && selectedNode && (
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-3">
                <HelpCircle className="w-5 h-5 text-blue-600" />
                <h3 className="text-sm font-semibold text-gray-900">Why Now? Assistant</h3>
              </div>
            </div>

            {/* Floating Bubble */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-300 shadow-lg">
                {/* Speech Bubble Tail */}
                <div className="absolute -left-3 top-6 w-6 h-6 bg-blue-100 border-l-2 border-b-2 border-blue-300 transform rotate-45" />

                <div className="relative">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                        Critical Context
                      </div>
                      <h4 className="text-sm font-bold text-blue-900">{selectedNode.task}</h4>
                    </div>
                  </div>

                  <div className="p-4 bg-white rounded-lg border border-blue-200 mb-4">
                    <p className="text-sm font-semibold text-gray-900 leading-relaxed">
                      {selectedNode.whyNowReason}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-gray-700">
                        <span className="font-semibold">Evidence-based:</span> {selectedNode.safetyRationale.split('.')[0]}
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-gray-700">
                        <span className="font-semibold">Time factor:</span> {selectedNode.timeImpact}
                      </div>
                    </div>

                    {selectedNode.dhSupportAvailable && (
                      <div className="flex items-start gap-2">
                        <Bot className="w-4 h-4 text-purple-600 flex-shrink-0 mt-0.5" />
                        <div className="text-xs text-gray-700">
                          <span className="font-semibold">DH Support:</span> AI assistance available to reduce your workload
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-4 pt-4 border-t border-blue-200">
                    <div className="text-xs text-blue-700">
                      <strong>Bottom line:</strong> This task directly impacts patient outcomes. Your attention here matters.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Context */}
            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <Coffee className="w-4 h-4 text-green-600" />
                <span className="text-xs font-semibold text-green-900">Wellbeing Tip</span>
              </div>
              <p className="text-xs text-green-800 leading-relaxed">
                {selectedNode.wellbeingNote}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
