import React, { useState } from 'react';
import {
  FileText,
  Bot,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  ClipboardList,
  MessageSquare,
  Search,
  Send,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Mic,
  RefreshCw,
} from 'lucide-react';

interface Documentation {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  sex: string;
  appointmentType: string;
  chiefComplaint: string;
  status: 'pending' | 'in-progress' | 'completed' | 'reviewed';
  provider: string;
  visitDuration: number;
  sections: {
    hpi?: string;
    ros?: string;
    physicalExam?: string;
    assessment?: string;
    plan?: string;
  };
  aiSuggestions: {
    diagnosis: string[];
    icd10Codes: string[];
    orders: string[];
    prescriptions: string[];
  };
  completeness: number;
  alerts: string[];
}

const documentationList: Documentation[] = [
  {
    id: 'DOC-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    sex: 'Male',
    appointmentType: 'Follow-up',
    chiefComplaint: 'Follow-up for diabetes management',
    status: 'completed',
    provider: 'Dr. Sarah Khan',
    visitDuration: 18,
    sections: {
      hpi: '58yo male with T2DM for 5 years, on metformin 1000mg BID. Reports good compliance. HbA1c last month was 7.2%. No hypoglycemic episodes. Checking feet daily, no wounds or numbness.',
      ros: 'Constitutional: Denies fever, chills, weight loss. Eyes: No vision changes. Cardiovascular: No chest pain, palpitations. GI: No N/V/D. GU: Polyuria improved.',
      physicalExam: 'Vitals: BP 138/88, HR 82, Temp 37.1C. General: Well-appearing, NAD. HEENT: PERRLA, no retinopathy on fundoscopic exam. CV: RRR, no murmurs. Resp: CTAB. Extremities: No edema, pulses 2+ bilaterally, monofilament sensation intact.',
      assessment: 'Type 2 Diabetes Mellitus - controlled on current regimen. Stage 1 Hypertension.',
      plan: 'Continue metformin 1000mg BID. Start lisinopril 10mg daily for BP control and renal protection. Order HbA1c, lipid panel, microalbumin. Follow up 3 months. Diabetes education reinforced.',
    },
    aiSuggestions: {
      diagnosis: ['Type 2 Diabetes Mellitus', 'Essential Hypertension', 'Dyslipidemia'],
      icd10Codes: ['E11.9 - Type 2 DM without complications', 'I10 - Essential hypertension', 'E78.5 - Hyperlipidemia'],
      orders: ['HbA1c', 'Comprehensive Metabolic Panel', 'Lipid Panel', 'Urine Microalbumin/Creatinine Ratio'],
      prescriptions: ['Metformin 1000mg PO BID (Continue)', 'Lisinopril 10mg PO Daily (New)'],
    },
    completeness: 100,
    alerts: [],
  },
  {
    id: 'DOC-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    age: 42,
    sex: 'Female',
    appointmentType: 'New Patient',
    chiefComplaint: 'Persistent cough for 2 weeks',
    status: 'in-progress',
    provider: 'Dr. Sarah Khan',
    visitDuration: 12,
    sections: {
      hpi: '42yo female with productive cough x 2 weeks. Yellow-green sputum, worse in mornings. Associated with mild SOB on exertion. Denies fever. No sick contacts. Non-smoker.',
      ros: 'Constitutional: No fever, chills. Resp: Productive cough, mild SOB. CV: No chest pain. No other systemic symptoms.',
      physicalExam: 'Vitals: BP 128/82, HR 76, Temp 37.2C, SpO2 98% RA. General: Well-appearing. HEENT: No sinus tenderness. Resp: Crackles RLL, no wheezes.',
    },
    aiSuggestions: {
      diagnosis: ['Acute Bronchitis', 'Community-Acquired Pneumonia', 'Upper Respiratory Infection'],
      icd10Codes: ['J20.9 - Acute bronchitis', 'J18.9 - Pneumonia, unspecified', 'J06.9 - Acute URI'],
      orders: ['Chest X-Ray', 'CBC with Differential', 'CRP'],
      prescriptions: ['Azithromycin 500mg PO x5 days', 'Guaifenesin 400mg PO Q4H PRN', 'Albuterol inhaler 2 puffs Q4-6H PRN'],
    },
    completeness: 65,
    alerts: ['Documentation incomplete - Assessment & Plan needed'],
  },
  {
    id: 'DOC-003',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    age: 72,
    sex: 'Male',
    appointmentType: 'Urgent',
    chiefComplaint: 'Chest pain, onset 2 hours ago',
    status: 'reviewed',
    provider: 'Dr. Sarah Khan',
    visitDuration: 35,
    sections: {
      hpi: '72yo male with h/o CAD, s/p MI 2 years ago, presents with substernal chest pressure x 2 hours. 7/10 severity, radiating to left arm. Associated with diaphoresis, mild SOB. Took 2 SL NTG with partial relief. Denies N/V.',
      ros: 'Constitutional: Diaphoresis. Cardiovascular: Chest pain as above. Resp: Mild SOB. GI: No N/V.',
      physicalExam: 'Vitals: BP 165/100, HR 102, RR 22, Temp 37.3C, SpO2 94% RA. General: Anxious, diaphoretic. CV: Tachycardic, regular, no murmurs. Resp: Tachypneic, CTAB. Neuro: Alert, oriented x3.',
      assessment: 'Acute Coronary Syndrome - NSTEMI suspected. Hypertensive urgency.',
      plan: 'STAT EKG, Troponin I, CMP, CBC. Aspirin 325mg chewed. Plavix 300mg load. Heparin bolus + infusion. Cardiology consult. Admit to CCU. NPO. Continuous telemetry.',
    },
    aiSuggestions: {
      diagnosis: ['Acute Coronary Syndrome', 'NSTEMI', 'Unstable Angina'],
      icd10Codes: ['I21.4 - NSTEMI', 'I20.0 - Unstable angina', 'I10 - Essential hypertension'],
      orders: ['EKG STAT', 'Troponin I q3h x3', 'CMP', 'CBC', 'Chest X-Ray', 'Cardiology Consult'],
      prescriptions: ['Aspirin 325mg PO once', 'Clopidogrel 300mg PO once', 'Heparin drip', 'Metoprolol 25mg PO BID'],
    },
    completeness: 100,
    alerts: ['Critical diagnosis - Requires immediate intervention'],
  },
];

export default function OPProviderAssistant() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);
  const [expandedDoc, setExpandedDoc] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'documentation' | 'suggestions' | 'voice'>('documentation');
  const [aiInput, setAiInput] = useState('');
  const [aiResponse, setAiResponse] = useState('');

  const selected = documentationList.find(d => d.id === selectedDoc);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
      case 'in-progress': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500' };
      case 'completed': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500' };
      case 'reviewed': return { bg: 'bg-primary-50', border: 'border-primary-200', badge: 'bg-primary-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
    }
  };

  const getCompletenessColor = (completeness: number) => {
    if (completeness >= 90) return 'text-teal-600';
    if (completeness >= 70) return 'text-amber-600';
    return 'text-red-600';
  };

  const pendingCount = documentationList.filter(d => d.status === 'pending').length;
  const inProgressCount = documentationList.filter(d => d.status === 'in-progress').length;
  const completedCount = documentationList.filter(d => d.status === 'completed').length;
  const avgCompleteness = Math.round(documentationList.reduce((acc, d) => acc + d.completeness, 0) / documentationList.length);

  const handleAiQuery = () => {
    if (!aiInput.trim()) return;

    const responses: Record<string, string> = {
      'differential': 'Based on the patient presentation, consider: 1) Community-Acquired Pneumonia (fever, productive cough, consolidation on exam), 2) Acute Bronchitis (cough, normal vitals), 3) COPD exacerbation if history present.',
      'coding': 'Recommended ICD-10 codes: J18.9 (Pneumonia, unspecified), J20.9 (Acute bronchitis), R05.9 (Cough). CPT: 99214 (Level 4 established patient visit).',
      'treatment': 'Treatment plan: 1) Azithromycin 500mg PO daily x5 days, 2) Supportive care with rest and hydration, 3) Follow-up in 3-5 days if not improving, 4) Return precautions for worsening SOB or fever.',
    };

    const lowerInput = aiInput.toLowerCase();
    if (lowerInput.includes('differential') || lowerInput.includes('diagnosis')) {
      setAiResponse(responses.differential);
    } else if (lowerInput.includes('code') || lowerInput.includes('icd') || lowerInput.includes('billing')) {
      setAiResponse(responses.coding);
    } else if (lowerInput.includes('treatment') || lowerInput.includes('plan')) {
      setAiResponse(responses.treatment);
    } else {
      setAiResponse('I can help with differential diagnoses, ICD-10 coding suggestions, and treatment planning. Please ask me about these topics.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Stethoscope className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Provider Assistant</h1>
                <p className="text-sm text-gray-600">Documentation Support & Clinical Decision Aid</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Documentation Assistant
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-600" />
                <span className="text-sm font-medium text-gray-700">Pending</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-600">Not started</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">In Progress</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{inProgressCount}</span>
            </div>
            <p className="text-xs text-gray-600">Being documented</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Completed</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{completedCount}</span>
            </div>
            <p className="text-xs text-gray-600">Ready for review</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary-600" />
                <span className="text-sm font-medium text-gray-700">Avg Quality</span>
              </div>
              <span className={`text-2xl font-bold ${getCompletenessColor(avgCompleteness)}`}>{avgCompleteness}%</span>
            </div>
            <p className="text-xs text-gray-600">Documentation completeness</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <h2 className="text-lg font-semibold text-gray-900">Documentation Queue</h2>

            {documentationList.map((doc) => {
              const statusColors = getStatusColor(doc.status);
              const isExpanded = expandedDoc === doc.id;

              return (
                <div
                  key={doc.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedDoc === doc.id
                      ? 'border-primary-500 bg-primary-50'
                      : `${statusColors.border} bg-white`
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedDoc(doc.id)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{doc.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {doc.status.toUpperCase().replace('-', ' ')}
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getCompletenessColor(doc.completeness)}`}>
                            {doc.completeness}% Complete
                          </span>
                          {doc.alerts.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" />
                              {doc.alerts.length}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{doc.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{doc.age}yo {doc.sex}</span>
                          <span>{doc.appointmentType}</span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {doc.visitDuration} min
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedDoc(isExpanded ? null : doc.id);
                        }}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-gray-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                      <p className="text-xs text-gray-600 mb-1">Chief Complaint</p>
                      <p className="text-sm font-medium text-gray-900">{doc.chiefComplaint}</p>
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      <div className="space-y-3">
                        {doc.sections.hpi && (
                          <div>
                            <p className="text-xs font-semibold text-gray-700 mb-1">HPI</p>
                            <p className="text-xs text-gray-900 bg-white border border-gray-200 rounded-lg p-2">{doc.sections.hpi}</p>
                          </div>
                        )}
                        {doc.sections.assessment && (
                          <div>
                            <p className="text-xs font-semibold text-gray-700 mb-1">Assessment</p>
                            <p className="text-xs text-gray-900 bg-white border border-gray-200 rounded-lg p-2">{doc.sections.assessment}</p>
                          </div>
                        )}
                        {doc.alerts.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold text-amber-900 mb-1">Alerts</p>
                            {doc.alerts.map((alert, idx) => (
                              <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-2 mb-1">
                                <p className="text-xs text-amber-900">{alert}</p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="space-y-6">
            {selected ? (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-xs font-mono text-gray-400">{selected.id}</span>
                  </div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">{selected.patientName}</h2>
                  <p className="text-sm text-gray-600 mb-6">{selected.provider}</p>

                  <div className="flex items-center gap-2 mb-6 border-b border-gray-200">
                    <button
                      onClick={() => setActiveTab('documentation')}
                      className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                        activeTab === 'documentation'
                          ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      Documentation
                    </button>
                    <button
                      onClick={() => setActiveTab('suggestions')}
                      className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg flex items-center gap-2 ${
                        activeTab === 'suggestions'
                          ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      <Bot className="w-4 h-4" />
                      AI Suggestions
                    </button>
                    <button
                      onClick={() => setActiveTab('voice')}
                      className={`px-4 py-2 text-sm font-medium transition-all rounded-t-lg ${
                        activeTab === 'voice'
                          ? 'text-primary-600 bg-primary-50 border-b-2 border-primary-600'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                      }`}
                    >
                      Voice
                    </button>
                  </div>

                  {activeTab === 'documentation' && (
                    <div className="space-y-4">
                      {selected.sections.hpi && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            History of Present Illness
                          </h4>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900">
                            {selected.sections.hpi}
                          </div>
                        </div>
                      )}

                      {selected.sections.ros && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">Review of Systems</h4>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900">
                            {selected.sections.ros}
                          </div>
                        </div>
                      )}

                      {selected.sections.physicalExam && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">Physical Examination</h4>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900">
                            {selected.sections.physicalExam}
                          </div>
                        </div>
                      )}

                      {selected.sections.assessment && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">Assessment</h4>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900">
                            {selected.sections.assessment}
                          </div>
                        </div>
                      )}

                      {selected.sections.plan && (
                        <div>
                          <h4 className="text-sm font-semibold text-gray-900 mb-2">Plan</h4>
                          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 text-sm text-gray-900">
                            {selected.sections.plan}
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4 pt-4">
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                              <User className="w-4 h-4 text-white" />
                            </div>
                            <span>Provider Action</span>
                          </div>

                          <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                            Edit Documentation
                          </button>
                        </div>

                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                              <Bot className="w-4 h-4 text-white" />
                            </div>
                            <span>AI Agent</span>
                          </div>

                          <div className="p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-xl">
                            <div className="text-xs font-semibold text-primary-600 mb-1">
                              DocAssist AI
                            </div>
                            <div className="text-xs text-gray-600">
                              Auto-draft & SNOMED coding
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'suggestions' && (
                    <div className="space-y-4">
                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2 flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-primary-600" />
                          Suggested Diagnoses
                        </h4>
                        <div className="space-y-2">
                          {selected.aiSuggestions.diagnosis.map((dx, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 bg-primary-50 border border-primary-200 rounded-lg">
                              <span className="text-sm text-gray-900">{dx}</span>
                              <button className="p-1 hover:bg-primary-100 rounded transition-colors">
                                <Copy className="w-4 h-4 text-primary-600" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">ICD-10 Codes</h4>
                        <div className="space-y-2">
                          {selected.aiSuggestions.icd10Codes.map((code, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 border border-gray-200 rounded-lg">
                              <span className="text-sm text-gray-900 font-mono">{code}</span>
                              <button className="p-1 hover:bg-gray-100 rounded transition-colors">
                                <Copy className="w-4 h-4 text-gray-600" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">Recommended Orders</h4>
                        <div className="space-y-2">
                          {selected.aiSuggestions.orders.map((order, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 bg-blue-50 border border-blue-200 rounded-lg">
                              <span className="text-sm text-gray-900">{order}</span>
                              <div className="flex gap-2">
                                <button className="p-1 hover:bg-blue-100 rounded transition-colors">
                                  <ThumbsUp className="w-4 h-4 text-blue-600" />
                                </button>
                                <button className="p-1 hover:bg-blue-100 rounded transition-colors">
                                  <ThumbsDown className="w-4 h-4 text-blue-600" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold text-gray-900 mb-2">AI Clinical Assistant</h4>
                        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
                          <input
                            type="text"
                            placeholder="Ask about differential diagnosis, coding, or treatment..."
                            value={aiInput}
                            onChange={(e) => setAiInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleAiQuery()}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm mb-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                          />
                          <button
                            onClick={handleAiQuery}
                            className="w-full px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                          >
                            <Send className="w-4 h-4" />
                            Ask AI
                          </button>
                        </div>
                        {aiResponse && (
                          <div className="mt-3 p-3 bg-gradient-to-br from-primary-50 to-primary-100 border border-primary-200 rounded-lg">
                            <p className="text-xs font-semibold text-primary-600 mb-1">AI Response</p>
                            <p className="text-sm text-gray-900">{aiResponse}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === 'voice' && (
                    <div className="space-y-4">
                      <div className="text-center py-8">
                        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Mic className="w-10 h-10 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Voice Documentation</h3>
                        <p className="text-sm text-gray-600 mb-4">Click to start voice dictation</p>
                        <button className="px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                          Start Recording
                        </button>
                      </div>

                      <div className="border-t border-gray-200 pt-4">
                        <h4 className="text-sm font-semibold text-gray-900 mb-3">Voice Commands</h4>
                        <div className="space-y-2 text-sm text-gray-600">
                          <p>• "New HPI" - Start history section</p>
                          <p>• "Physical exam" - Switch to exam section</p>
                          <p>• "Assessment and plan" - Start A&P</p>
                          <p>• "Insert diagnosis" - Add diagnosis</p>
                          <p>• "Stop recording" - End dictation</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-12 text-center">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a patient to view documentation</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
