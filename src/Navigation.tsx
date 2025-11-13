import React, { useState } from 'react';
import {
  Activity,
  BarChart3,
  Shield,
  HelpCircle,
  ChevronDown,
  ChevronRight,
  Stethoscope,
  Scissors,
  Ambulance,
  Heart,
  BookOpen,
  Bot,
  TrendingUp,
  Zap,
  Lightbulb,
  Eye,
  Radio,
  Pill,
  FileText,
  Users,
  CheckCircle2,
  CheckSquare,
  FlaskConical,
  Calendar,
  Thermometer,
  GraduationCap,
  TrendingUp as TrendingUpAlt,
  Target,
  AlertTriangle,
  Syringe,
  BusFront,
  AlertCircle,
  Bed,
  ClipboardCheck,
  Clock,
  Hash,
  UserCheck,
  Mic,
  Package
} from 'lucide-react';

type View = 'swimlane' | 'kpi' | 'audit' | 'ip-events' | 'ip-medication' | 'ip-vitals' | 'ip-assessment' | 'ip-handoff' | 'ip-discharge' | 'ip-safety' | 'ip-tasks' | 'ip-labs' | 'op-workflow' | 'op-kpi' | 'op-audit' | 'op-bl' | 'op-agent-creator' | 'op-events' | 'op-appointment' | 'op-triage' | 'op-provider' | 'op-medication' | 'op-education' | 'op-chronic' | 'or-workflow' | 'or-audit' | 'or-simulator' | 'or-dh-assistant' | 'or-events' | 'or-preop' | 'or-timeout' | 'or-count' | 'or-anesthesia' | 'or-intraop' | 'or-postop' | 'or-schedule' | 'or-implant' | 'er-workflow' | 'er-kpi' | 'er-audit' | 'er-meaning' | 'er-entities' | 'er-events' | 'er-triage' | 'er-sepsis' | 'er-med-stat' | 'er-procedures' | 'er-disposition' | 'er-trauma' | 'er-bed-board' | 'agent-monitoring';
type Module = 'ip' | 'op' | 'or' | 'er' | 'monitoring';

interface NavigationProps {
  currentView: View;
  currentModule: Module;
  onViewChange: (view: View) => void;
  onModuleChange: (module: Module) => void;
}

export default function Navigation({
  currentView,
  currentModule,
  onViewChange,
  onModuleChange
}: NavigationProps) {
  const [expandedModule, setExpandedModule] = useState<Module | null>(currentModule);

  const modules = [
    {
      id: 'ip' as Module,
      label: 'In-Patient Care',
      sublabel: 'Ward Management',
      icon: Heart,
      color: 'bg-primary-500',
      subItems: [
        {
          id: 'swimlane' as View,
          label: 'Patient Care',
          sublabel: 'Workflow & Tasks',
          icon: Activity,
        },
        {
          id: 'kpi' as View,
          label: 'Metrics',
          sublabel: 'Performance & Quality',
          icon: BarChart3,
        },
        {
          id: 'audit' as View,
          label: 'Audit Trail',
          sublabel: 'Compliance & Evidence',
          icon: Shield,
        },
        {
          id: 'ip-events' as View,
          label: 'Event Stream',
          sublabel: 'Real-time Events',
          icon: Zap,
        },
        {
          id: 'ip-medication' as View,
          label: 'Medication Management',
          sublabel: 'Smart Med Pass & BCMA',
          icon: Pill,
        },
        {
          id: 'ip-vitals' as View,
          label: 'Vital Signs Hub',
          sublabel: 'Auto-capture & EWS Monitor',
          icon: Activity,
        },
        {
          id: 'ip-assessment' as View,
          label: 'Patient Assessment',
          sublabel: 'Voice & Smart Templates',
          icon: FileText,
        },
        {
          id: 'ip-handoff' as View,
          label: 'Handoff Assistant',
          sublabel: 'AI-Generated ISBAR',
          icon: Users,
        },
        {
          id: 'ip-discharge' as View,
          label: 'Discharge Planning',
          sublabel: 'Readiness & Education',
          icon: CheckCircle2,
        },
        {
          id: 'ip-safety' as View,
          label: 'Safety & Prevention',
          sublabel: 'Falls, Skin, Infection Control',
          icon: Shield,
        },
        {
          id: 'ip-tasks' as View,
          label: 'Task Manager',
          sublabel: 'AI Priority & Workload',
          icon: CheckSquare,
        },
        {
          id: 'ip-labs' as View,
          label: 'Lab & Diagnostics',
          sublabel: 'Results & Coordination',
          icon: FlaskConical,
        },
      ],
    },
    {
      id: 'op' as Module,
      label: 'Out-Patient Care',
      sublabel: 'Clinic & Appointments',
      icon: Stethoscope,
      color: 'bg-teal-500',
      subItems: [
        {
          id: 'op-workflow' as View,
          label: 'Workflow',
          sublabel: 'Patient Journey',
          icon: Activity,
        },
        {
          id: 'op-kpi' as View,
          label: 'KPI Dashboard',
          sublabel: 'Performance & Quality',
          icon: BarChart3,
        },
        {
          id: 'op-audit' as View,
          label: 'Audit Trail',
          sublabel: 'Compliance & Evidence',
          icon: Shield,
        },
        {
          id: 'op-bl' as View,
          label: 'Business Laws',
          sublabel: 'Policy Guardrails',
          icon: BookOpen,
        },
        {
          id: 'op-agent-creator' as View,
          label: 'Create Agent',
          sublabel: 'Digital Nurse Config',
          icon: Bot,
        },
        {
          id: 'op-events' as View,
          label: 'Event Stream',
          sublabel: 'Real-time Events',
          icon: Zap,
        },
        {
          id: 'op-appointment' as View,
          label: 'Appointment Flow',
          sublabel: 'Check-in to Checkout',
          icon: Calendar,
        },
        {
          id: 'op-triage' as View,
          label: 'Triage & Vitals',
          sublabel: 'Fast Track & Screening',
          icon: Thermometer,
        },
        {
          id: 'op-provider' as View,
          label: 'Provider Assistant',
          sublabel: 'Documentation Support',
          icon: Stethoscope,
        },
        {
          id: 'op-medication' as View,
          label: 'Medication & Scripts',
          sublabel: 'E-Prescribe & Counseling',
          icon: Pill,
        },
        {
          id: 'op-education' as View,
          label: 'Patient Education',
          sublabel: 'Materials & Teach-back',
          icon: GraduationCap,
        },
        {
          id: 'op-chronic' as View,
          label: 'Chronic Care Manager',
          sublabel: 'Diabetes, HTN, Asthma',
          icon: TrendingUp,
        },
      ],
    },
    {
      id: 'or' as Module,
      label: 'Operating Room',
      sublabel: 'Surgery & Procedures',
      icon: Scissors,
      color: 'bg-purple-500',
      subItems: [
        {
          id: 'or-workflow' as View,
          label: 'Surgical Workflow',
          sublabel: 'Phase-based Safety',
          icon: Activity,
        },
        {
          id: 'or-audit' as View,
          label: 'Audit & Evidence',
          sublabel: 'Business Trace (BT)',
          icon: TrendingUp,
        },
        {
          id: 'or-simulator' as View,
          label: 'Event Simulator',
          sublabel: 'Live Workflow Sim',
          icon: Zap,
        },
        {
          id: 'or-dh-assistant' as View,
          label: 'DH Assistant Engine',
          sublabel: '6 Specialized Agents',
          icon: Bot,
        },
        {
          id: 'or-events' as View,
          label: 'Event Stream',
          sublabel: 'Real-time Events',
          icon: Zap,
        },
        {
          id: 'or-preop' as View,
          label: 'Pre-Op Checklist',
          sublabel: 'Safety Verification',
          icon: ClipboardCheck,
        },
        {
          id: 'or-timeout' as View,
          label: 'Time-Out Protocol',
          sublabel: 'Universal Timeout',
          icon: Clock,
        },
        {
          id: 'or-count' as View,
          label: 'Surgical Count Manager',
          sublabel: 'Instruments, Sponges, Sharps',
          icon: Hash,
        },
        {
          id: 'or-anesthesia' as View,
          label: 'Anesthesia Monitor',
          sublabel: 'Vital Signs & Drugs',
          icon: Activity,
        },
        {
          id: 'or-intraop' as View,
          label: 'Intra-Op Documentation',
          sublabel: 'Voice & Auto-capture',
          icon: Mic,
        },
        {
          id: 'or-postop' as View,
          label: 'Post-Op & Transfer',
          sublabel: 'PACU Handoff',
          icon: UserCheck,
        },
        {
          id: 'or-schedule' as View,
          label: 'OR Scheduling Board',
          sublabel: 'Cases & Turnover',
          icon: Calendar,
        },
        {
          id: 'or-implant' as View,
          label: 'Implant & Device Tracker',
          sublabel: 'Lot Numbers & Registry',
          icon: Package,
        },
      ],
    },
    {
      id: 'er' as Module,
      label: 'Emergency Room',
      sublabel: 'Critical Care & Triage',
      icon: Ambulance,
      color: 'bg-red-500',
      subItems: [
        {
          id: 'er-workflow' as View,
          label: 'ED Patient Flow',
          sublabel: 'OH + DH Co-pilot',
          icon: Activity,
        },
        {
          id: 'er-kpi' as View,
          label: 'Quality Dashboard',
          sublabel: 'Performance KPIs',
          icon: BarChart3,
        },
        {
          id: 'er-audit' as View,
          label: 'Audit & Evidence',
          sublabel: 'Chain-of-Custody',
          icon: Shield,
        },
        {
          id: 'er-meaning' as View,
          label: 'Meaning Layer',
          sublabel: 'Why Tasks Matter',
          icon: Lightbulb,
        },
        {
          id: 'er-entities' as View,
          label: 'Entity View',
          sublabel: 'Patients, Staff, Resources',
          icon: Eye,
        },
        {
          id: 'er-events' as View,
          label: 'Event Stream',
          sublabel: 'Real-time Events',
          icon: Zap,
        },
        {
          id: 'er-triage' as View,
          label: 'Triage Command Center',
          sublabel: 'ESI & Patient Tracking',
          icon: Target,
        },
        {
          id: 'er-sepsis' as View,
          label: 'Sepsis & Deterioration',
          sublabel: 'Early Warning & Protocols',
          icon: AlertTriangle,
        },
        {
          id: 'er-med-stat' as View,
          label: 'Medication STAT',
          sublabel: 'Emergency Drug Admin',
          icon: Pill,
        },
        {
          id: 'er-procedures' as View,
          label: 'Procedures & Interventions',
          sublabel: 'IV, Cath, Intubation',
          icon: Syringe,
        },
        {
          id: 'er-disposition' as View,
          label: 'Disposition Manager',
          sublabel: 'Admit, Discharge, Transfer',
          icon: BusFront,
        },
        {
          id: 'er-trauma' as View,
          label: 'Trauma & Resuscitation',
          sublabel: 'Code Management',
          icon: AlertCircle,
        },
        {
          id: 'er-bed-board' as View,
          label: 'ED Bed Board',
          sublabel: 'Real-time Capacity',
          icon: Bed,
        },
      ],
    },
    {
      id: 'monitoring' as Module,
      label: 'Agent Monitoring',
      sublabel: 'DH Agent Dashboard',
      icon: Radio,
      color: 'bg-indigo-500',
      subItems: [
        {
          id: 'agent-monitoring' as View,
          label: 'All Agents',
          sublabel: 'Real-time Status',
          icon: Radio,
        },
      ],
    },
  ];

  const handleModuleClick = (moduleId: Module) => {
    const module = modules.find(m => m.id === moduleId);

    if (module && module.subItems.length > 0) {
      // Toggle expansion
      setExpandedModule(expandedModule === moduleId ? null : moduleId);

      // If expanding, also switch to this module
      if (expandedModule !== moduleId) {
        onModuleChange(moduleId);
      }
    } else {
      // No subitems, just switch module
      onModuleChange(moduleId);
      setExpandedModule(null);
    }
  };

  const handleSubItemClick = (moduleId: Module, viewId: View) => {
    onModuleChange(moduleId);
    onViewChange(viewId);
  };

  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-[#1a1d29] text-white border-r border-gray-800 flex flex-col z-50">
      <div className="px-6 py-5 border-b border-gray-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold">Nursing Agent Suite</h1>
            <p className="text-xs text-gray-400">AI-Powered Care</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = currentModule === module.id;
          const isExpanded = expandedModule === module.id;
          const hasSubItems = module.subItems.length > 0;

          return (
            <div key={module.id} className="space-y-1">
              <button
                onClick={() => handleModuleClick(module.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-gray-800/60 text-white'
                    : 'text-gray-400 hover:bg-gray-800/40 hover:text-white'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${module.color}`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 text-left">
                  <div className={`text-sm font-medium ${isActive ? 'text-white' : ''}`}>
                    {module.label}
                  </div>
                  <div className="text-xs text-gray-500">{module.sublabel}</div>
                </div>
                {hasSubItems && (
                  <div>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                )}
              </button>

              {/* Submenu items */}
              {hasSubItems && isExpanded && (
                <div className="ml-11 space-y-1 pb-1">
                  {module.subItems.map((subItem) => {
                    const SubIcon = subItem.icon;
                    const isSubActive = currentModule === module.id && currentView === subItem.id;

                    return (
                      <button
                        key={subItem.id}
                        onClick={() => handleSubItemClick(module.id, subItem.id)}
                        className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-xs ${
                          isSubActive
                            ? 'bg-gray-800/40 text-white'
                            : 'text-gray-500 hover:bg-gray-800/30 hover:text-gray-300'
                        }`}
                      >
                        <SubIcon className="w-3.5 h-3.5" />
                        <div className="flex-1 text-left">
                          <div className={`font-medium ${isSubActive ? 'text-white' : ''}`}>
                            {subItem.label}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-gray-800">
        <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-gray-400 hover:bg-gray-800/40 hover:text-white transition-all">
          <div className="w-8 h-8 rounded-lg bg-gray-700 flex items-center justify-center">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm font-medium">Help & Support</div>
            <div className="text-xs text-gray-500">Get assistance</div>
          </div>
        </button>
      </div>
    </div>
  );
}
