import React, { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  BookOpen,
  FileText,
  Zap,
  Brain,
  Target,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Sparkles,
  Lock,
  Unlock,
  Eye,
  Search,
  Filter,
  Download,
  TrendingUp,
  Activity,
} from 'lucide-react';

interface BusinessLaw {
  id: string;
  title: string;
  description: string;
  triggerConditions: string[];
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'active' | 'inactive';
  violationCount: number;
  complianceRate: number;
  autoFixAvailable: boolean;
  policyText: string;
  rationale: string;
  examples: string[];
  commonMistakes: string[];
  agentLogic: string;
  evidenceTemplate: string[];
}

const businessLaws: BusinessLaw[] = [
  {
    id: 'BL.id.verification',
    title: '2-Factor ID Verification Before Care',
    description: 'Patient identity must be verified using two independent identifiers before any clinical care is provided.',
    triggerConditions: [
      'Patient registration initiated',
      'Before any clinical assessment',
      'Before medication administration',
      'Before any procedure',
    ],
    severity: 'critical',
    status: 'active',
    violationCount: 0,
    complianceRate: 100,
    autoFixAvailable: true,
    policyText:
      'All patients must have their identity verified using at least two of the following: (1) Government-issued photo ID, (2) Date of birth verification, (3) Medical record number cross-reference, (4) Biometric verification where available. Verification must occur before any care is rendered.',
    rationale:
      'Patient misidentification is a leading cause of medical errors. Two-factor verification ensures the right patient receives the right care, preventing medication errors, wrong-site procedures, and documentation mistakes. This is a Joint Commission National Patient Safety Goal.',
    examples: [
      'Valid: Ask patient name AND check photo ID against registration',
      'Valid: Scan wristband AND verify date of birth verbally',
      'Valid: Check photo ID AND cross-reference medical record number',
      'Invalid: Only asking patient to state their name',
      'Invalid: Assuming identity based on room assignment',
    ],
    commonMistakes: [
      'Skipping ID check for "familiar" patients',
      'Using only one identifier',
      'Not verifying ID before every encounter',
      'Accepting verbal confirmation without physical verification',
      'Bypassing ID check during emergencies without documentation',
    ],
    agentLogic:
      'AI Agent monitors registration workflow and blocks care actions until two verification methods are documented. System prompts nurse with verification checklist and records timestamp of each verification step. If bypass attempted, requires supervisor override with documented reason.',
    evidenceTemplate: ['Photo ID scan', 'DOB verification timestamp', 'MRN cross-reference', 'Wristband scan log'],
  },
  {
    id: 'BL.vitals.protocol',
    title: 'Follow OP Vitals Protocol',
    description: 'Complete vital signs assessment must be performed according to triage protocol within 10 minutes of patient arrival.',
    triggerConditions: [
      'Patient checked in to OPD',
      'Triage assessment initiated',
      'Chief complaint documented',
      'Before physician assessment',
    ],
    severity: 'high',
    status: 'active',
    violationCount: 8,
    complianceRate: 92,
    autoFixAvailable: true,
    policyText:
      'Vital signs must include: Blood pressure, heart rate, respiratory rate, temperature, and oxygen saturation. Pain level (0-10 scale) must be assessed. Early Warning Score (EWS) must be calculated. All measurements must be completed within 10 minutes of patient arrival and documented in EMR.',
    rationale:
      'Complete vital signs are essential for detecting early signs of patient deterioration. The 10-minute window ensures timely triage and appropriate prioritization of care. EWS calculation enables objective risk stratification and helps identify patients requiring urgent intervention.',
    examples: [
      'Valid: All 5 vitals + pain score completed in 8 minutes',
      'Valid: Vitals taken, EWS auto-calculated as 2 (low risk)',
      'Invalid: Only BP and pulse measured',
      'Invalid: Vitals completed after 15 minutes',
      'Invalid: Missing oxygen saturation reading',
    ],
    commonMistakes: [
      'Skipping SpO2 for non-respiratory complaints',
      'Not documenting pain level',
      'Forgetting to calculate or review EWS',
      'Taking vitals after physician has started assessment',
      'Using outdated equipment without calibration checks',
    ],
    agentLogic:
      'AI Agent tracks time from check-in and alerts nurse at 8-minute mark if vitals incomplete. System auto-calculates EWS when all vitals entered and flags high scores (≥5) for immediate escalation. Missing vital fields prevent triage completion and trigger workflow block.',
    evidenceTemplate: [
      'BP reading with timestamp',
      'HR, RR, Temp, SpO2 readings',
      'Pain score (0-10)',
      'EWS calculation result',
      'Time elapsed from arrival',
    ],
  },
  {
    id: 'BL.doc.completeness',
    title: 'All Mandatory Documentation',
    description: 'All required clinical documentation fields must be completed before patient discharge, including chief complaint, assessment, and care plan.',
    triggerConditions: [
      'Visit documentation initiated',
      'Clinical assessment performed',
      'Treatment administered',
      'Before discharge process',
    ],
    severity: 'high',
    status: 'active',
    violationCount: 2,
    complianceRate: 98,
    autoFixAvailable: true,
    policyText:
      'Required fields: Chief complaint (with SNOMED code), History of present illness, Review of systems, Physical examination findings, Assessment/diagnosis, Treatment plan, Patient education provided, Discharge instructions, Follow-up plan. All fields must be completed or marked as "Not Applicable" with reason.',
    rationale:
      'Complete documentation ensures continuity of care, supports accurate billing, meets legal requirements, and protects against liability. Missing documentation can lead to care gaps, medical errors, and regulatory non-compliance. It also enables quality measurement and clinical research.',
    examples: [
      'Valid: All fields completed with SNOMED coding',
      'Valid: Field marked N/A with reason documented',
      'Valid: Template auto-filled by AI, reviewed by nurse',
      'Invalid: Chief complaint missing SNOMED code',
      'Invalid: Discharge instructions left blank',
    ],
    commonMistakes: [
      'Leaving fields blank instead of marking N/A',
      'Vague or incomplete chief complaint descriptions',
      'Missing SNOMED/ICD codes',
      'Not documenting patient education',
      'Incomplete discharge instructions',
    ],
    agentLogic:
      'AI Agent scans documentation for missing required fields and highlights incomplete sections. Suggests SNOMED codes based on chief complaint text. Auto-generates draft discharge instructions based on diagnosis. Blocks discharge workflow until all mandatory fields completed or explicitly marked N/A with rationale.',
    evidenceTemplate: [
      'Chief complaint with SNOMED code',
      'Completed assessment sections',
      'Treatment documentation',
      'Patient education record',
      'Discharge instruction acknowledgment',
    ],
  },
  {
    id: 'BL.med.safety',
    title: 'Check Allergies & Interactions',
    description: 'Medication allergies and drug interactions must be verified before administering any medication or prescription.',
    triggerConditions: [
      'Medication order received',
      'Before medication administration',
      'New prescription entered',
      'PRN medication requested',
    ],
    severity: 'critical',
    status: 'active',
    violationCount: 0,
    complianceRate: 100,
    autoFixAvailable: true,
    policyText:
      'Before administering any medication: (1) Verify patient allergies are documented and current, (2) Check for drug-drug interactions with existing medications, (3) Verify dose is appropriate for patient weight/age, (4) Confirm right patient, right drug, right dose, right route, right time (5 Rights). System must auto-flag potential issues.',
    rationale:
      'Medication errors are preventable adverse events. Allergy checks prevent severe reactions and anaphylaxis. Interaction checks prevent adverse drug events that can cause patient harm, prolonged hospital stays, or death. The 5 Rights protocol is the gold standard for medication safety.',
    examples: [
      'Valid: System alerts to penicillin allergy before cephalosporin order',
      'Valid: Interaction warning shown for warfarin + aspirin combination',
      'Valid: Weight-based dose verified for pediatric patient',
      'Invalid: Administering medication without allergy check',
      'Invalid: Overriding interaction warning without physician consultation',
    ],
    commonMistakes: [
      'Not updating allergy list when patient reports new allergy',
      'Ignoring drug interaction warnings',
      'Assuming previous allergy check is still valid',
      'Not verifying 5 Rights before administration',
      'Skipping double-check for high-risk medications',
    ],
    agentLogic:
      'AI Agent automatically cross-references medication orders against documented allergies and current medication list. Blocks administration if critical allergy or interaction detected. Calculates dose appropriateness based on patient weight/age. Requires explicit acknowledgment of warnings before proceeding. Logs all checks and overrides to blockchain.',
    evidenceTemplate: [
      'Allergy verification timestamp',
      'Interaction check result',
      'Dose calculation verification',
      '5 Rights checklist completion',
      'Override authorization if applicable',
    ],
  },
  {
    id: 'BL.asepsis',
    title: 'Aseptic Technique Checklist',
    description: 'Sterile technique protocol must be followed for all invasive procedures, with checklist completion documented.',
    triggerConditions: [
      'Invasive procedure planned',
      'Before IV insertion',
      'Before wound care',
      'Before minor procedure',
    ],
    severity: 'high',
    status: 'active',
    violationCount: 5,
    complianceRate: 95,
    autoFixAvailable: false,
    policyText:
      'For all invasive procedures: (1) Hand hygiene performed, (2) Sterile field established, (3) Appropriate PPE donned, (4) Sterile instruments used, (5) Site prepared with antiseptic, (6) Contamination avoided. Checklist must be completed and signed before procedure begins.',
    rationale:
      'Healthcare-associated infections (HAIs) are a major patient safety concern. Strict aseptic technique prevents surgical site infections, bloodstream infections, and other procedure-related complications. Checklist use has been proven to reduce infection rates by 40-50%.',
    examples: [
      'Valid: Full aseptic checklist completed for IV insertion',
      'Valid: Sterile gloves and field used for wound debridement',
      'Valid: Hand hygiene and PPE documented before procedure',
      'Invalid: Starting procedure without completing checklist',
      'Invalid: Touching non-sterile surface with sterile gloves',
    ],
    commonMistakes: [
      'Rushing through hand hygiene',
      'Not establishing proper sterile field',
      'Touching non-sterile items during procedure',
      'Using expired sterile supplies',
      'Not documenting checklist completion',
    ],
    agentLogic:
      'AI Agent presents interactive aseptic technique checklist when procedure documented. Each step must be explicitly checked off before proceeding. System displays procedure-specific guidance (e.g., IV insertion vs. wound care). Completion timestamp recorded. Cannot mark procedure complete without full checklist.',
    evidenceTemplate: [
      'Aseptic checklist completion',
      'Hand hygiene timestamp',
      'PPE donned confirmation',
      'Sterile field establishment',
      'Procedure completion note',
    ],
  },
  {
    id: 'BL.discharge.criteria',
    title: 'Safe Discharge Criteria Met',
    description: 'Patient must meet clinical stability criteria and have appropriate discharge plan before leaving OPD.',
    triggerConditions: [
      'Discharge process initiated',
      'Before patient leaves facility',
      'Discharge instructions prepared',
      'Follow-up scheduled',
    ],
    severity: 'high',
    status: 'active',
    violationCount: 3,
    complianceRate: 97,
    autoFixAvailable: true,
    policyText:
      'Discharge criteria: (1) Vital signs stable for minimum 30 minutes, (2) Pain controlled and tolerable, (3) Ambulating safely or mobility plan in place, (4) Able to tolerate oral intake if required, (5) Discharge instructions understood and acknowledged, (6) Follow-up appointment scheduled, (7) Prescriptions provided and explained.',
    rationale:
      'Premature discharge can lead to patient deterioration, readmission, and poor outcomes. Ensuring discharge readiness protects patient safety and reduces 72-hour return visits. Clear discharge planning improves patient satisfaction and continuity of care.',
    examples: [
      'Valid: All vitals stable, pain 3/10, instructions reviewed and signed',
      'Valid: Follow-up scheduled, prescriptions explained, ambulating well',
      'Valid: Discharge criteria checklist 100% complete',
      'Invalid: Discharging patient with tachycardia not explained',
      'Invalid: No follow-up appointment scheduled',
    ],
    commonMistakes: [
      'Not checking final vital signs before discharge',
      'Rushing discharge without ensuring patient understanding',
      'Forgetting to schedule follow-up',
      'Not verifying patient can safely ambulate',
      'Missing discharge medication education',
    ],
    agentLogic:
      'AI Agent auto-populates discharge checklist with current vitals, pain score, and stability indicators. Blocks discharge if any red flags present (abnormal vitals, uncontrolled pain, EWS ≥3). Auto-generates discharge summary and instructions based on visit documentation. Prompts nurse to verify patient understanding and schedule follow-up.',
    evidenceTemplate: [
      'Final vital signs',
      'Pain score at discharge',
      'Discharge criteria checklist',
      'Patient acknowledgment signature',
      'Follow-up appointment confirmation',
    ],
  },
];

export default function OutPatientBusinessLaw() {
  const [selectedLaw, setSelectedLaw] = useState<BusinessLaw | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'high':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'medium':
        return 'bg-primary-50 text-primary-700 border-primary-200';
      case 'low':
        return 'bg-gray-50 text-gray-700 border-gray-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <AlertTriangle className="w-4 h-4" />;
      case 'high':
        return <AlertCircle className="w-4 h-4" />;
      case 'medium':
        return <Info className="w-4 h-4" />;
      case 'low':
        return <CheckCircle2 className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const handleAutoFix = (lawId: string) => {
    alert(`Auto-fix initiated for ${lawId}\n\nThe system will:\n- Auto-complete missing fields\n- Suggest compliant actions\n- Guide through required steps`);
  };

  const handleViewEvidence = (lawId: string, template: string[]) => {
    alert(`Evidence Template for ${lawId}:\n\n${template.map((item, idx) => `${idx + 1}. ${item}`).join('\n')}`);
  };

  const filteredLaws = businessLaws.filter((law) => {
    if (filterSeverity !== 'all' && law.severity !== filterSeverity) return false;
    if (filterStatus !== 'all' && law.status !== filterStatus) return false;
    if (searchTerm && !law.title.toLowerCase().includes(searchTerm.toLowerCase()) && !law.description.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const stats = {
    total: businessLaws.length,
    active: businessLaws.filter((l) => l.status === 'active').length,
    violations: businessLaws.reduce((sum, l) => sum + l.violationCount, 0),
    avgCompliance: Math.round(businessLaws.reduce((sum, l) => sum + l.complianceRate, 0) / businessLaws.length),
  };

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Business Law Console</h1>
                <p className="text-sm text-gray-600">Policy Guardrails & Safety Rules</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Policy Guide
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white text-sm font-medium rounded-lg transition-all shadow-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                AI Policy Assistant
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 rounded-lg p-3">
              <div className="text-xs text-gray-600 mb-1">Total Rules</div>
              <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
            </div>
            <div className="bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200 rounded-lg p-3">
              <div className="text-xs text-teal-700 mb-1">Active Rules</div>
              <div className="text-2xl font-bold text-teal-900">{stats.active}</div>
            </div>
            <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-lg p-3">
              <div className="text-xs text-red-700 mb-1">Violations (Today)</div>
              <div className="text-2xl font-bold text-red-900">{stats.violations}</div>
            </div>
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-lg p-3">
              <div className="text-xs text-primary-700 mb-1">Avg Compliance</div>
              <div className="text-2xl font-bold text-primary-900">{stats.avgCompliance}%</div>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search rules..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Severity</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-[1800px] mx-auto px-6 py-6">
        <div className="flex gap-6">
          {/* Rules Table */}
          <div className="flex-1">
            <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Rule ID
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Severity
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Compliance
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Violations
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredLaws.map((law) => (
                      <tr
                        key={law.id}
                        onClick={() => setSelectedLaw(law)}
                        className={`cursor-pointer transition-colors ${
                          selectedLaw?.id === law.id ? 'bg-primary-50' : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="text-sm font-mono text-primary-600">{law.id}</span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-semibold text-gray-900">{law.title}</div>
                          <div className="text-xs text-gray-600 mt-1">{law.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(
                              law.severity
                            )}`}
                          >
                            {getSeverityIcon(law.severity)}
                            {law.severity.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {law.status === 'active' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-full text-xs font-medium">
                              <Unlock className="w-3 h-3" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-1 bg-gray-50 text-gray-700 border border-gray-200 rounded-full text-xs font-medium">
                              <Lock className="w-3 h-3" />
                              Inactive
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  law.complianceRate >= 95
                                    ? 'bg-teal-500'
                                    : law.complianceRate >= 80
                                    ? 'bg-amber-500'
                                    : 'bg-red-500'
                                }`}
                                style={{ width: `${law.complianceRate}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-semibold text-gray-900">{law.complianceRate}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span
                            className={`text-sm font-bold ${
                              law.violationCount === 0 ? 'text-teal-600' : 'text-red-600'
                            }`}
                          >
                            {law.violationCount}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {law.autoFixAvailable && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAutoFix(law.id);
                                }}
                                className="px-2 py-1 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white text-xs font-medium rounded transition-all flex items-center gap-1"
                              >
                                <Zap className="w-3 h-3" />
                                Auto-Fix
                              </button>
                            )}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleViewEvidence(law.id, law.evidenceTemplate);
                              }}
                              className="px-2 py-1 border border-gray-200 hover:bg-gray-50 text-gray-700 text-xs font-medium rounded transition-colors flex items-center gap-1"
                            >
                              <Eye className="w-3 h-3" />
                              Evidence
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Policy Viewer Card */}
          {selectedLaw && (
            <div className="w-[500px] flex-shrink-0">
              <div className="bg-white border border-gray-200 rounded-xl shadow-card sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto">
                <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-primary-50 to-primary-100">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Shield className="w-6 h-6 text-primary-600" />
                      <span className="text-xs font-mono text-primary-600">{selectedLaw.id}</span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(
                        selectedLaw.severity
                      )}`}
                    >
                      {getSeverityIcon(selectedLaw.severity)}
                      {selectedLaw.severity.toUpperCase()}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{selectedLaw.title}</h3>
                  <p className="text-sm text-gray-700">{selectedLaw.description}</p>
                </div>

                <div className="p-6 space-y-6">
                  {/* Policy Text */}
                  <div>
                    <button
                      onClick={() => toggleSection('policy')}
                      className="w-full flex items-center justify-between p-3 bg-primary-50 hover:bg-primary-100 border border-primary-200 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-semibold text-primary-900">Policy Text</span>
                      </div>
                      {expandedSections['policy'] ? (
                        <ChevronUp className="w-4 h-4 text-primary-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-primary-600" />
                      )}
                    </button>
                    {expandedSections['policy'] && (
                      <div className="mt-2 p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-700 leading-relaxed">
                        {selectedLaw.policyText}
                      </div>
                    )}
                  </div>

                  {/* Safety Rationale */}
                  <div>
                    <button
                      onClick={() => toggleSection('rationale')}
                      className="w-full flex items-center justify-between p-3 bg-teal-50 hover:bg-teal-100 border border-teal-200 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Target className="w-4 h-4 text-teal-600" />
                        <span className="text-sm font-semibold text-teal-900">Safety Rationale</span>
                      </div>
                      {expandedSections['rationale'] ? (
                        <ChevronUp className="w-4 h-4 text-teal-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-teal-600" />
                      )}
                    </button>
                    {expandedSections['rationale'] && (
                      <div className="mt-2 p-4 bg-teal-50 border border-teal-200 rounded-lg text-sm text-teal-900 leading-relaxed">
                        {selectedLaw.rationale}
                      </div>
                    )}
                  </div>

                  {/* Trigger Conditions */}
                  <div>
                    <button
                      onClick={() => toggleSection('triggers')}
                      className="w-full flex items-center justify-between p-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-amber-600" />
                        <span className="text-sm font-semibold text-amber-900">Trigger Conditions</span>
                      </div>
                      {expandedSections['triggers'] ? (
                        <ChevronUp className="w-4 h-4 text-amber-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-amber-600" />
                      )}
                    </button>
                    {expandedSections['triggers'] && (
                      <div className="mt-2 space-y-2">
                        {selectedLaw.triggerConditions.map((condition, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-2 bg-amber-50 border border-amber-200 rounded text-xs text-amber-900"
                          >
                            <CheckCircle2 className="w-3 h-3 text-amber-600 mt-0.5 flex-shrink-0" />
                            <span>{condition}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Examples */}
                  <div>
                    <button
                      onClick={() => toggleSection('examples')}
                      className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-600" />
                        <span className="text-sm font-semibold text-gray-900">Examples</span>
                      </div>
                      {expandedSections['examples'] ? (
                        <ChevronUp className="w-4 h-4 text-gray-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-gray-600" />
                      )}
                    </button>
                    {expandedSections['examples'] && (
                      <div className="mt-2 space-y-2">
                        {selectedLaw.examples.map((example, idx) => (
                          <div
                            key={idx}
                            className={`flex items-start gap-2 p-2 rounded text-xs ${
                              example.startsWith('Valid')
                                ? 'bg-teal-50 border border-teal-200 text-teal-900'
                                : 'bg-red-50 border border-red-200 text-red-900'
                            }`}
                          >
                            {example.startsWith('Valid') ? (
                              <CheckCircle2 className="w-3 h-3 text-teal-600 mt-0.5 flex-shrink-0" />
                            ) : (
                              <XCircle className="w-3 h-3 text-red-600 mt-0.5 flex-shrink-0" />
                            )}
                            <span>{example}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Common Mistakes */}
                  <div>
                    <button
                      onClick={() => toggleSection('mistakes')}
                      className="w-full flex items-center justify-between p-3 bg-red-50 hover:bg-red-100 border border-red-200 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span className="text-sm font-semibold text-red-900">Common Mistakes</span>
                      </div>
                      {expandedSections['mistakes'] ? (
                        <ChevronUp className="w-4 h-4 text-red-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-red-600" />
                      )}
                    </button>
                    {expandedSections['mistakes'] && (
                      <div className="mt-2 space-y-2">
                        {selectedLaw.commonMistakes.map((mistake, idx) => (
                          <div
                            key={idx}
                            className="flex items-start gap-2 p-2 bg-red-50 border border-red-200 rounded text-xs text-red-900"
                          >
                            <XCircle className="w-3 h-3 text-red-600 mt-0.5 flex-shrink-0" />
                            <span>{mistake}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Agent Enforcement Logic */}
                  <div>
                    <button
                      onClick={() => toggleSection('agent')}
                      className="w-full flex items-center justify-between p-3 bg-gradient-to-r from-primary-50 to-teal-50 hover:from-primary-100 hover:to-teal-100 border-2 border-primary-300 rounded-lg transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Brain className="w-4 h-4 text-primary-600" />
                        <span className="text-sm font-semibold text-primary-900">AI Agent Enforcement</span>
                      </div>
                      {expandedSections['agent'] ? (
                        <ChevronUp className="w-4 h-4 text-primary-600" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-primary-600" />
                      )}
                    </button>
                    {expandedSections['agent'] && (
                      <div className="mt-2 p-4 bg-gradient-to-br from-primary-50 to-teal-50 border-2 border-primary-200 rounded-lg">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-teal-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-primary-900 mb-1">
                              How Digital Agent Enforces This Rule
                            </div>
                            <div className="text-xs text-gray-700 leading-relaxed">{selectedLaw.agentLogic}</div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-gray-200 space-y-2">
                    {selectedLaw.autoFixAvailable && (
                      <button
                        onClick={() => handleAutoFix(selectedLaw.id)}
                        className="w-full px-4 py-3 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white text-sm font-medium rounded-lg transition-all shadow-sm flex items-center justify-center gap-2"
                      >
                        <Zap className="w-4 h-4" />
                        Auto-Fix / Auto-Complete
                      </button>
                    )}
                    <button
                      onClick={() => handleViewEvidence(selectedLaw.id, selectedLaw.evidenceTemplate)}
                      className="w-full px-4 py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                    >
                      <FileText className="w-4 h-4" />
                      Show Evidence Template
                    </button>
                    <button className="w-full px-4 py-3 border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2">
                      <ExternalLink className="w-4 h-4" />
                      View in Workflow
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
