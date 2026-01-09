import { useNavigate } from 'react-router-dom';
import { VoiceCRMChat } from '../components/VoiceCRMChat';
import { Package, FileText } from 'lucide-react';

const VoiceCRMPage = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Voice CRM Assistant</h1>
                <p className="text-slate-600 mt-1">
                    Interact with your CRM using voice or text commands
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Chat Area */}
                <div className="lg:col-span-2">
                    <div className="h-[calc(100vh-250px)] min-h-[500px]">
                        <VoiceCRMChat />
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                    {/* Quick Actions */}
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-4">Quick Actions</h3>

                        <div className="space-y-3">
                            <button
                                onClick={() => navigate('/sales-manager/voice-crm/inventory')}
                                className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors"
                            >
                                <Package className="w-5 h-5" />
                                <span className="font-medium">View Inventory</span>
                            </button>

                            <button
                                onClick={() => navigate('/sales-manager/voice-crm/deals')}
                                className="w-full flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-colors"
                            >
                                <FileText className="w-5 h-5" />
                                <span className="font-medium">View Deals</span>
                            </button>
                        </div>
                    </div>

                    {/* Instructions */}
                    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100 p-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-3">💡 How to Use</h3>

                        <div className="space-y-3 text-sm text-slate-700">
                            <div>
                                <p className="font-semibold text-indigo-900">Voice Commands:</p>
                                <p className="text-slate-600">Click the microphone and speak your command</p>
                            </div>

                            <div>
                                <p className="font-semibold text-indigo-900">Text Commands:</p>
                                <p className="text-slate-600">Type in the input field and press send</p>
                            </div>

                            <div className="pt-3 border-t border-indigo-200">
                                <p className="font-semibold text-indigo-900 mb-2">Example Commands:</p>
                                <ul className="space-y-1 text-xs text-slate-600">
                                    <li>• "I sold a Honda Civic to John for $25,000 cash"</li>
                                    <li>• "Sold a Ford Mustang to Sarah for 50000 dollars"</li>
                                    <li>• "Record a deal for Toyota Camry"</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VoiceCRMPage;
