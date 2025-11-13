import React, { useState } from 'react';
import {
  Pill,
  Syringe,
  AlertCircle,
  Clock,
  CheckCircle2,
  XCircle,
  TrendingUp,
  User,
  Timer,
  Zap,
  Activity,
  Heart,
  AlertTriangle,
  FlaskConical,
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  Check,
} from 'lucide-react';

type DrugCategory = 'cardiac' | 'analgesic' | 'sedative' | 'antibiotic' | 'vasopressor' | 'antidote';
type AdminStatus = 'ordered' | 'preparing' | 'administering' | 'completed' | 'held';
type Priority = 'stat' | 'urgent' | 'routine';

interface MedicationOrder {
  id: string;
  patientName: string;
  patientId: string;
  location: string;
  medication: string;
  dose: string;
  route: string;
  category: DrugCategory;
  priority: Priority;
  orderedBy: string;
  orderedTime: number;
  indication: string;
  status: AdminStatus;
  administeredBy?: string;
  administeredTime?: number;
  vitalsBefore?: { hr: number; bp: string; spo2: number };
  vitalsAfter?: { hr: number; bp: string; spo2: number };
  adverseReaction?: string;
  timeSinceOrder: number;
}

const SAMPLE_ORDERS: MedicationOrder[] = [
  {
    id: 'MED-001',
    patientName: 'John Martinez',
    patientId: 'PT-8821',
    location: 'Trauma Bay 1',
    medication: 'Epinephrine',
    dose: '1mg IV',
    route: 'IV Push',
    category: 'cardiac',
    priority: 'stat',
    orderedBy: 'Dr. Chen',
    orderedTime: Date.now() - 180000,
    indication: 'Cardiac arrest - VF',
    status: 'administering',
    administeredBy: 'RN Davis',
    timeSinceOrder: 3,
    vitalsBefore: { hr: 0, bp: '0/0', spo2: 0 },
  },
  {
    id: 'MED-002',
    patientName: 'Sarah Thompson',
    patientId: 'PT-8822',
    location: 'Acute 4',
    medication: 'Fentanyl',
    dose: '100mcg IV',
    route: 'IV Push',
    category: 'analgesic',
    priority: 'stat',
    orderedBy: 'Dr. Patel',
    orderedTime: Date.now() - 300000,
    indication: 'Severe pain - femur fracture',
    status: 'ordered',
    timeSinceOrder: 5,
  },
  {
    id: 'MED-003',
    patientName: 'Robert Kim',
    patientId: 'PT-8823',
    location: 'Acute 7',
    medication: 'Ceftriaxone',
    dose: '2g IV',
    route: 'IV Infusion',
    category: 'antibiotic',
    priority: 'urgent',
    orderedBy: 'Dr. Williams',
    orderedTime: Date.now() - 600000,
    indication: 'Sepsis - UTI suspected',
    status: 'preparing',
    timeSinceOrder: 10,
  },
  {
    id: 'MED-004',
    patientName: 'Linda Davis',
    patientId: 'PT-8824',
    location: 'Acute 2',
    medication: 'Norepinephrine',
    dose: '8mcg/min',
    route: 'IV Drip',
    category: 'vasopressor',
    priority: 'stat',
    orderedBy: 'Dr. Anderson',
    orderedTime: Date.now() - 420000,
    indication: 'Septic shock - hypotension',
    status: 'completed',
    administeredBy: 'RN Johnson',
    administeredTime: Date.now() - 360000,
    timeSinceOrder: 7,
    vitalsBefore: { hr: 125, bp: '75/42', spo2: 91 },
    vitalsAfter: { hr: 108, bp: '102/68', spo2: 95 },
  },
  {
    id: 'MED-005',
    patientName: 'Michael Brown',
    patientId: 'PT-8825',
    location: 'Resus 1',
    medication: 'Midazolam',
    dose: '5mg IV',
    route: 'IV Push',
    category: 'sedative',
    priority: 'stat',
    orderedBy: 'Dr. Rodriguez',
    orderedTime: Date.now() - 240000,
    indication: 'Agitation - intubation prep',
    status: 'ordered',
    timeSinceOrder: 4,
  },
];

export default function EDMedicationSTAT() {
  const [orders, setOrders] = useState<MedicationOrder[]>(SAMPLE_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<MedicationOrder | null>(SAMPLE_ORDERS[0]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['details', 'vitals']));

  const toggleSection = (section: string) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      if (next.has(section)) {
        next.delete(section);
      } else {
        next.add(section);
      }
      return next;
    });
  };

  const getCategoryColor = (category: DrugCategory) => {
    switch (category) {
      case 'cardiac': return 'bg-red-100 text-red-800 border-red-300';
      case 'analgesic': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'sedative': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'antibiotic': return 'bg-green-100 text-green-800 border-green-300';
      case 'vasopressor': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'antidote': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
  };

  const getCategoryLabel = (category: DrugCategory) => {
    switch (category) {
      case 'cardiac': return 'Cardiac';
      case 'analgesic': return 'Analgesic';
      case 'sedative': return 'Sedative';
      case 'antibiotic': return 'Antibiotic';
      case 'vasopressor': return 'Vasopressor';
      case 'antidote': return 'Antidote';
    }
  };

  const getPriorityColor = (priority: Priority) => {
    switch (priority) {
      case 'stat': return 'bg-red-600 text-white';
      case 'urgent': return 'bg-orange-500 text-white';
      case 'routine': return 'bg-blue-500 text-white';
    }
  };

  const getStatusColor = (status: AdminStatus) => {
    switch (status) {
      case 'ordered': return 'bg-yellow-100 text-yellow-800';
      case 'preparing': return 'bg-blue-100 text-blue-800';
      case 'administering': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'held': return 'bg-gray-100 text-gray-800';
    }
  };

  const updateOrderStatus = (orderId: string, status: AdminStatus) => {
    setOrders(prev => prev.map(order => {
      if (order.id === orderId) {
        const updated = {
          ...order,
          status,
          administeredTime: status === 'completed' ? Date.now() : order.administeredTime,
        };
        if (selectedOrder?.id === orderId) {
          setSelectedOrder(updated);
        }
        return updated;
      }
      return order;
    }));
  };

  const stats = {
    totalOrders: orders.length,
    statOrders: orders.filter(o => o.priority === 'stat').length,
    pendingOrders: orders.filter(o => o.status === 'ordered' || o.status === 'preparing').length,
    completedOrders: orders.filter(o => o.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg">
                <Pill className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Emergency Medication STAT</h1>
                <p className="text-sm text-gray-600">Time-Critical Drug Administration & Monitoring</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-4 py-2 bg-red-50 border border-red-200 rounded-lg">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-red-900">{stats.statOrders} STAT Orders</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-yellow-50 border border-yellow-200 rounded-lg">
                <Clock className="w-4 h-4 text-yellow-600" />
                <span className="text-sm font-medium text-yellow-900">{stats.pendingOrders} Pending</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-6 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Orders</span>
              <Pill className="w-5 h-5 text-purple-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.totalOrders}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">STAT Priority</span>
              <Zap className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.statOrders}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Pending Action</span>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.pendingOrders}</div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Completed</span>
              <CheckCircle2 className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.completedOrders}</div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Active Medication Orders</h2>
              </div>

              <div className="divide-y divide-gray-100 max-h-[calc(100vh-300px)] overflow-y-auto">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className={`p-4 hover:bg-purple-50 cursor-pointer transition-all ${
                      selectedOrder?.id === order.id ? 'bg-purple-50 border-l-4 border-purple-500' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${getPriorityColor(order.priority)}`}>
                          {order.priority.toUpperCase()}
                        </span>
                        <span className={`px-2 py-1 rounded-lg text-xs font-medium border ${getCategoryColor(order.category)}`}>
                          {getCategoryLabel(order.category)}
                        </span>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-gray-900 mb-1">{order.medication}</h3>
                    <p className="text-sm text-gray-600 mb-2">{order.dose} • {order.route}</p>

                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <User className="w-3 h-3" />
                      <span>{order.patientName} • {order.patientId}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
                      <AlertCircle className="w-3 h-3" />
                      <span>{order.indication}</span>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-200">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Timer className="w-3 h-3" />
                        <span>{order.timeSinceOrder}m ago</span>
                      </div>
                      <span className="text-xs text-gray-500">{order.location}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="col-span-2">
            {selectedOrder ? (
              <div className="space-y-4">
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                  <div className="px-6 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-xl font-bold mb-1">{selectedOrder.medication}</h2>
                        <div className="flex items-center gap-3 text-sm">
                          <span>{selectedOrder.dose}</span>
                          <span>•</span>
                          <span>{selectedOrder.route}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`inline-block px-4 py-2 rounded-lg text-sm font-bold ${getPriorityColor(selectedOrder.priority)} shadow-lg`}>
                          {selectedOrder.priority.toUpperCase()}
                        </div>
                        <div className="mt-2">
                          <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium ${getStatusColor(selectedOrder.status)}`}>
                            {selectedOrder.status.replace('-', ' ').toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <button
                      onClick={() => toggleSection('details')}
                      className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                    >
                      <h3 className="text-lg font-semibold text-gray-900">Order Details</h3>
                      {expandedSections.has('details') ? (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronRight className="w-5 h-5 text-gray-500" />
                      )}
                    </button>

                    {expandedSections.has('details') && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Patient</p>
                          <p className="text-base font-semibold text-gray-900">{selectedOrder.patientName}</p>
                          <p className="text-sm text-gray-600">{selectedOrder.patientId}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Location</p>
                          <p className="text-base font-semibold text-gray-900">{selectedOrder.location}</p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Ordered By</p>
                          <p className="text-base font-semibold text-gray-900">{selectedOrder.orderedBy}</p>
                          <p className="text-sm text-gray-600">
                            {new Date(selectedOrder.orderedTime).toLocaleTimeString()}
                          </p>
                        </div>

                        <div className="p-4 bg-gray-50 rounded-lg">
                          <p className="text-xs text-gray-500 mb-1">Category</p>
                          <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium border ${getCategoryColor(selectedOrder.category)}`}>
                            {getCategoryLabel(selectedOrder.category)}
                          </span>
                        </div>

                        <div className="col-span-2 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertCircle className="w-5 h-5 text-amber-600" />
                            <h4 className="text-sm font-semibold text-amber-900">Indication</h4>
                          </div>
                          <p className="text-sm text-amber-800">{selectedOrder.indication}</p>
                        </div>
                      </div>
                    )}

                    {selectedOrder.vitalsBefore && (
                      <>
                        <button
                          onClick={() => toggleSection('vitals')}
                          className="w-full flex items-center justify-between mb-4 pb-3 border-b border-gray-200"
                        >
                          <h3 className="text-lg font-semibold text-gray-900">Vital Signs</h3>
                          {expandedSections.has('vitals') ? (
                            <ChevronDown className="w-5 h-5 text-gray-500" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-gray-500" />
                          )}
                        </button>

                        {expandedSections.has('vitals') && (
                          <div className="space-y-4 mb-6">
                            <div className="grid grid-cols-3 gap-4">
                              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-xs text-blue-600 mb-1">Before Administration</p>
                                <div className="space-y-2">
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">HR:</span>
                                    <span className="text-base font-bold text-gray-900">{selectedOrder.vitalsBefore.hr}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">BP:</span>
                                    <span className="text-base font-bold text-gray-900">{selectedOrder.vitalsBefore.bp}</span>
                                  </div>
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm text-gray-600">SpO2:</span>
                                    <span className="text-base font-bold text-gray-900">{selectedOrder.vitalsBefore.spo2}%</span>
                                  </div>
                                </div>
                              </div>

                              {selectedOrder.vitalsAfter && (
                                <>
                                  <div className="flex items-center justify-center">
                                    <TrendingUp className="w-8 h-8 text-green-500" />
                                  </div>

                                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                    <p className="text-xs text-green-600 mb-1">After Administration</p>
                                    <div className="space-y-2">
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">HR:</span>
                                        <span className="text-base font-bold text-gray-900">{selectedOrder.vitalsAfter.hr}</span>
                                      </div>
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">BP:</span>
                                        <span className="text-base font-bold text-gray-900">{selectedOrder.vitalsAfter.bp}</span>
                                      </div>
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600">SpO2:</span>
                                        <span className="text-base font-bold text-gray-900">{selectedOrder.vitalsAfter.spo2}%</span>
                                      </div>
                                    </div>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    <div className="flex items-center gap-3">
                      {selectedOrder.status === 'ordered' && (
                        <button
                          onClick={() => updateOrderStatus(selectedOrder.id, 'preparing')}
                          className="flex-1 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Play className="w-5 h-5" />
                          Start Preparing
                        </button>
                      )}

                      {selectedOrder.status === 'preparing' && (
                        <button
                          onClick={() => updateOrderStatus(selectedOrder.id, 'administering')}
                          className="flex-1 px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Syringe className="w-5 h-5" />
                          Start Administering
                        </button>
                      )}

                      {selectedOrder.status === 'administering' && (
                        <button
                          onClick={() => updateOrderStatus(selectedOrder.id, 'completed')}
                          className="flex-1 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Check className="w-5 h-5" />
                          Mark Complete
                        </button>
                      )}

                      {selectedOrder.status === 'completed' && (
                        <div className="flex-1 px-6 py-3 bg-green-100 text-green-800 font-semibold rounded-lg flex items-center justify-center gap-2">
                          <CheckCircle2 className="w-5 h-5" />
                          Completed
                        </div>
                      )}

                      {selectedOrder.status !== 'completed' && selectedOrder.status !== 'held' && (
                        <button
                          onClick={() => updateOrderStatus(selectedOrder.id, 'held')}
                          className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                        >
                          <Pause className="w-5 h-5" />
                          Hold
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
                <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Order Selected</h3>
                <p className="text-sm text-gray-600">Select a medication order from the list to view details and manage administration</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
