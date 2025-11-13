import React, { useState } from 'react';
import {
  Pill,
  Bot,
  User,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Send,
  ChevronDown,
  ChevronUp,
  Search,
  FileText,
  AlertCircle,
  ShieldAlert,
  Calendar,
  RefreshCw,
  Printer,
  Mail,
  Phone,
} from 'lucide-react';

interface Medication {
  name: string;
  dosage: string;
  route: string;
  frequency: string;
  duration: string;
  indication: string;
}

interface Prescription {
  id: string;
  patientName: string;
  mrn: string;
  age: number;
  sex: string;
  allergies: string[];
  currentMedications: Medication[];
  newPrescriptions: Medication[];
  status: 'pending' | 'reviewed' | 'sent' | 'filled';
  provider: string;
  pharmacy: string;
  pharmacyPhone: string;
  alerts: string[];
  interactions: string[];
}

const prescriptionList: Prescription[] = [
  {
    id: 'RX-001',
    patientName: 'Ahmed Al-Mansouri',
    mrn: '12345678',
    age: 58,
    sex: 'Male',
    allergies: ['Penicillin - rash'],
    currentMedications: [
      { name: 'Metformin', dosage: '1000mg', route: 'PO', frequency: 'BID', duration: 'Ongoing', indication: 'Type 2 Diabetes' },
      { name: 'Atorvastatin', dosage: '40mg', route: 'PO', frequency: 'Daily', duration: 'Ongoing', indication: 'Dyslipidemia' },
    ],
    newPrescriptions: [
      { name: 'Lisinopril', dosage: '10mg', route: 'PO', frequency: 'Daily', duration: '90 days', indication: 'Hypertension' },
    ],
    status: 'reviewed',
    provider: 'Dr. Sarah Khan',
    pharmacy: 'Al Reem Pharmacy',
    pharmacyPhone: '+971-2-555-1234',
    alerts: [],
    interactions: [],
  },
  {
    id: 'RX-002',
    patientName: 'Fatima Hassan',
    mrn: '87654321',
    age: 42,
    sex: 'Female',
    allergies: [],
    currentMedications: [],
    newPrescriptions: [
      { name: 'Azithromycin', dosage: '500mg', route: 'PO', frequency: 'Daily', duration: '5 days', indication: 'Acute Bronchitis' },
      { name: 'Guaifenesin', dosage: '400mg', route: 'PO', frequency: 'Q4H PRN', duration: '7 days', indication: 'Cough' },
      { name: 'Albuterol HFA', dosage: '90mcg', route: 'Inhalation', frequency: '2 puffs Q4-6H PRN', duration: '30 days', indication: 'Bronchospasm' },
    ],
    status: 'pending',
    provider: 'Dr. Sarah Khan',
    pharmacy: 'Marina Pharmacy',
    pharmacyPhone: '+971-2-666-5678',
    alerts: ['No allergy history on file - verify with patient'],
    interactions: [],
  },
  {
    id: 'RX-003',
    patientName: 'Sara Abdullah',
    mrn: '55667788',
    age: 28,
    sex: 'Female',
    allergies: ['Sulfa drugs - anaphylaxis'],
    currentMedications: [
      { name: 'Prenatal Vitamins', dosage: '1 tablet', route: 'PO', frequency: 'Daily', duration: 'Ongoing', indication: 'Pregnancy' },
    ],
    newPrescriptions: [
      { name: 'Ondansetron ODT', dosage: '4mg', route: 'SL', frequency: 'Q8H PRN', duration: '14 days', indication: 'Nausea & Vomiting' },
    ],
    status: 'sent',
    provider: 'Dr. Sarah Khan',
    pharmacy: 'Corniche Pharmacy',
    pharmacyPhone: '+971-2-777-9012',
    alerts: ['Pregnancy: Category B - Safe to use'],
    interactions: [],
  },
  {
    id: 'RX-004',
    patientName: 'Mohammed Khalid',
    mrn: '11223344',
    age: 72,
    sex: 'Male',
    allergies: [],
    currentMedications: [
      { name: 'Aspirin', dosage: '81mg', route: 'PO', frequency: 'Daily', duration: 'Ongoing', indication: 'CAD prophylaxis' },
      { name: 'Clopidogrel', dosage: '75mg', route: 'PO', frequency: 'Daily', duration: 'Ongoing', indication: 'Post-MI' },
      { name: 'Atorvastatin', dosage: '80mg', route: 'PO', frequency: 'Daily', duration: 'Ongoing', indication: 'Dyslipidemia' },
      { name: 'Metoprolol', dosage: '50mg', route: 'PO', frequency: 'BID', duration: 'Ongoing', indication: 'CAD' },
    ],
    newPrescriptions: [
      { name: 'Nitroglycerin SL', dosage: '0.4mg', route: 'SL', frequency: 'Q5min PRN x3', duration: '90 days', indication: 'Angina' },
      { name: 'Enoxaparin', dosage: '80mg', route: 'SC', frequency: 'Q12H', duration: '5 days', indication: 'ACS bridge therapy' },
    ],
    status: 'reviewed',
    provider: 'Dr. Sarah Khan',
    pharmacy: 'Al Reem Pharmacy',
    pharmacyPhone: '+971-2-555-1234',
    alerts: ['High-risk patient: ACS', 'Dual antiplatelet therapy - monitor for bleeding'],
    interactions: ['Aspirin + Clopidogrel: Increased bleeding risk - Monitor INR if on warfarin'],
  },
];

export default function OPMedicationScripts() {
  const [selectedRx, setSelectedRx] = useState<string | null>(null);
  const [expandedRx, setExpandedRx] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const selected = prescriptionList.find(rx => rx.id === selectedRx);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return { bg: 'bg-amber-50', border: 'border-amber-200', badge: 'bg-amber-500' };
      case 'reviewed': return { bg: 'bg-blue-50', border: 'border-blue-200', badge: 'bg-blue-500' };
      case 'sent': return { bg: 'bg-teal-50', border: 'border-teal-200', badge: 'bg-teal-500' };
      case 'filled': return { bg: 'bg-green-50', border: 'border-green-200', badge: 'bg-green-500' };
      default: return { bg: 'bg-gray-50', border: 'border-gray-200', badge: 'bg-gray-500' };
    }
  };

  const pendingCount = prescriptionList.filter(rx => rx.status === 'pending').length;
  const reviewedCount = prescriptionList.filter(rx => rx.status === 'reviewed').length;
  const sentCount = prescriptionList.filter(rx => rx.status === 'sent').length;
  const alertsCount = prescriptionList.reduce((acc, rx) => acc + rx.alerts.length + rx.interactions.length, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="max-w-[1800px] mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <Pill className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Medication & Scripts</h1>
                <p className="text-sm text-gray-600">E-Prescribe & Safety Counseling</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white rounded-xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center gap-2">
              <Bot className="w-4 h-4" />
              AI Med Safety Check
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto px-6 py-6 space-y-6">
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-gray-700">Pending Review</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{pendingCount}</span>
            </div>
            <p className="text-xs text-gray-600">Needs approval</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Reviewed</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{reviewedCount}</span>
            </div>
            <p className="text-xs text-gray-600">Ready to send</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Send className="w-5 h-5 text-teal-600" />
                <span className="text-sm font-medium text-gray-700">Sent</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{sentCount}</span>
            </div>
            <p className="text-xs text-gray-600">At pharmacy</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-gray-700">Safety Alerts</span>
              </div>
              <span className="text-2xl font-bold text-gray-900">{alertsCount}</span>
            </div>
            <p className="text-xs text-gray-600">Requires attention</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2 space-y-3">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-gray-900">Prescription Queue</h2>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search medications..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>

            {prescriptionList.map((rx) => {
              const statusColors = getStatusColor(rx.status);
              const isExpanded = expandedRx === rx.id;
              const totalAlerts = rx.alerts.length + rx.interactions.length;

              return (
                <div
                  key={rx.id}
                  className={`border rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden cursor-pointer ${
                    selectedRx === rx.id
                      ? 'border-primary-500 bg-primary-50'
                      : `${statusColors.border} bg-white`
                  }`}
                >
                  <div className="p-4" onClick={() => setSelectedRx(rx.id)}>
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-mono text-gray-400">{rx.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-bold text-white ${statusColors.badge}`}>
                            {rx.status.toUpperCase()}
                          </span>
                          {totalAlerts > 0 && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-700 border border-red-200 rounded-full text-xs font-bold flex items-center gap-1">
                              <ShieldAlert className="w-3 h-3" />
                              {totalAlerts}
                            </span>
                          )}
                          {rx.allergies.length > 0 && (
                            <span className="px-2 py-0.5 bg-amber-100 text-amber-700 border border-amber-200 rounded-full text-xs font-bold">
                              Allergies: {rx.allergies.length}
                            </span>
                          )}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">{rx.patientName}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                          <span>{rx.age}yo {rx.sex}</span>
                          <span>MRN: {rx.mrn}</span>
                          <span>{rx.newPrescriptions.length} new Rx</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedRx(isExpanded ? null : rx.id);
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

                    <div className="space-y-2">
                      {rx.newPrescriptions.map((med, idx) => (
                        <div key={idx} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-gray-900">{med.name} {med.dosage}</p>
                              <p className="text-xs text-gray-600 mt-1">
                                {med.route} • {med.frequency} • {med.duration}
                              </p>
                              <p className="text-xs text-blue-700 mt-1">For: {med.indication}</p>
                            </div>
                            <Pill className="w-5 h-5 text-blue-600" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-4 pb-4 border-t border-gray-200 pt-3 bg-gray-50">
                      {rx.allergies.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-red-900 mb-2">Allergies</p>
                          {rx.allergies.map((allergy, idx) => (
                            <div key={idx} className="bg-red-100 border border-red-200 rounded-lg p-2 mb-1">
                              <p className="text-xs text-red-900 flex items-center gap-1">
                                <AlertTriangle className="w-3 h-3" />
                                {allergy}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {rx.currentMedications.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-gray-700 mb-2">Current Medications</p>
                          <div className="space-y-1">
                            {rx.currentMedications.map((med, idx) => (
                              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-2">
                                <p className="text-xs text-gray-900 font-medium">{med.name} {med.dosage} {med.route} {med.frequency}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {rx.interactions.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs font-semibold text-red-900 mb-2">Drug Interactions</p>
                          {rx.interactions.map((interaction, idx) => (
                            <div key={idx} className="bg-red-100 border border-red-200 rounded-lg p-2 mb-1">
                              <p className="text-xs text-red-900">{interaction}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {rx.alerts.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-amber-900 mb-2">Safety Alerts</p>
                          {rx.alerts.map((alert, idx) => (
                            <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-2 mb-1">
                              <p className="text-xs text-amber-900">{alert}</p>
                            </div>
                          ))}
                        </div>
                      )}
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

                  <div className="space-y-4">
                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">New Prescriptions</h3>
                      <div className="space-y-2">
                        {selected.newPrescriptions.map((med, idx) => (
                          <div key={idx} className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                            <p className="text-sm font-semibold text-gray-900 mb-1">{med.name}</p>
                            <div className="grid grid-cols-2 gap-2 text-xs text-gray-700">
                              <div>
                                <span className="text-gray-600">Dose:</span> {med.dosage}
                              </div>
                              <div>
                                <span className="text-gray-600">Route:</span> {med.route}
                              </div>
                              <div>
                                <span className="text-gray-600">Frequency:</span> {med.frequency}
                              </div>
                              <div>
                                <span className="text-gray-600">Duration:</span> {med.duration}
                              </div>
                            </div>
                            <p className="text-xs text-blue-700 mt-2">
                              <span className="font-semibold">Indication:</span> {med.indication}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <h3 className="text-sm font-semibold text-gray-900 mb-3">Pharmacy Information</h3>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-gray-600" />
                          <span className="text-gray-900">{selected.pharmacy}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-600" />
                          <span className="text-gray-900">{selected.pharmacyPhone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                            <User className="w-4 h-4 text-white" />
                          </div>
                          <span>Provider Action</span>
                        </div>

                        {selected.status === 'pending' && (
                          <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-primary-500 hover:bg-primary-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all">
                            Review & Approve
                          </button>
                        )}
                        {selected.status === 'reviewed' && (
                          <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-teal-500 hover:bg-teal-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                            <Send className="w-4 h-4" />
                            Send to Pharmacy
                          </button>
                        )}
                        {selected.status === 'sent' && (
                          <button className="w-full px-4 py-3 rounded-xl text-sm font-semibold bg-gray-500 hover:bg-gray-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                            <Printer className="w-4 h-4" />
                            Print Copy
                          </button>
                        )}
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
                            MedGuard AI
                          </div>
                          <div className="text-xs text-gray-600">
                            {selected.alerts.length > 0 || selected.interactions.length > 0
                              ? `${selected.alerts.length + selected.interactions.length} safety alerts detected`
                              : 'No safety concerns detected'}
                          </div>
                        </div>
                      </div>
                    </div>

                    {(selected.alerts.length > 0 || selected.interactions.length > 0) && (
                      <div className="border-t border-gray-200 pt-4">
                        <h3 className="text-sm font-semibold text-red-900 mb-3 flex items-center gap-2">
                          <ShieldAlert className="w-4 h-4" />
                          Safety Alerts & Interactions
                        </h3>
                        <div className="space-y-2">
                          {selected.interactions.map((interaction, idx) => (
                            <div key={idx} className="bg-red-100 border border-red-200 rounded-lg p-3">
                              <p className="text-xs font-semibold text-red-900 mb-1">Drug Interaction</p>
                              <p className="text-xs text-red-900">{interaction}</p>
                            </div>
                          ))}
                          {selected.alerts.map((alert, idx) => (
                            <div key={idx} className="bg-amber-100 border border-amber-200 rounded-lg p-3">
                              <p className="text-xs font-semibold text-amber-900 mb-1">Safety Alert</p>
                              <p className="text-xs text-amber-900">{alert}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-gray-200 rounded-xl shadow-card p-12 text-center">
                <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Select a prescription to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
