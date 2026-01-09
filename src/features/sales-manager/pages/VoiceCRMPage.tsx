import { useState } from 'react';
import { VoiceCRMChat } from '../components/VoiceCRMChat';
import { voiceCrmApi } from '../services/voiceCrmApi';
import { Package, FileText, Loader2, AlertCircle } from 'lucide-react';

const VoiceCRMPage = () => {
    const [showInventory, setShowInventory] = useState(false);
    const [showDeals, setShowDeals] = useState(false);
    const [inventory, setInventory] = useState<any[]>([]);
    const [deals, setDeals] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchInventory = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await voiceCrmApi.getInventory();
            setInventory(data);
            setShowInventory(true);
            setShowDeals(false);
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || 'Failed to fetch inventory');
        } finally {
            setLoading(false);
        }
    };

    const fetchDeals = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await voiceCrmApi.getDeals();
            setDeals(data);
            setShowDeals(true);
            setShowInventory(false);
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || 'Failed to fetch deals');
        } finally {
            setLoading(false);
        }
    };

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
                                onClick={fetchInventory}
                                disabled={loading}
                                className="w-full flex items-center gap-3 px-4 py-3 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Package className="w-5 h-5" />
                                <span className="font-medium">View Inventory</span>
                            </button>

                            <button
                                onClick={fetchDeals}
                                disabled={loading}
                                className="w-full flex items-center gap-3 px-4 py-3 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

                    {/* Data Display */}
                    {(showInventory || showDeals) && (
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 max-h-96 overflow-y-auto">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="text-lg font-bold text-slate-900">
                                    {showInventory ? 'Inventory' : 'Deals'}
                                </h3>
                                <button
                                    onClick={() => {
                                        setShowInventory(false);
                                        setShowDeals(false);
                                    }}
                                    className="text-sm text-slate-500 hover:text-slate-700"
                                >
                                    Close
                                </button>
                            </div>

                            {loading && (
                                <div className="flex items-center justify-center py-8">
                                    <Loader2 className="w-6 h-6 text-indigo-600 animate-spin" />
                                </div>
                            )}

                            {error && (
                                <div className="flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg">
                                    <AlertCircle className="w-5 h-5" />
                                    <span className="text-sm">{error}</span>
                                </div>
                            )}

                            {!loading && !error && (
                                <div className="space-y-2">
                                    {showInventory && inventory.length === 0 && (
                                        <p className="text-sm text-slate-500 text-center py-4">No inventory items found</p>
                                    )}
                                    {showDeals && deals.length === 0 && (
                                        <p className="text-sm text-slate-500 text-center py-4">No deals found</p>
                                    )}

                                    {showInventory && inventory.map((item, index) => (
                                        <div key={index} className="p-3 bg-slate-50 rounded-lg">
                                            <pre className="text-xs text-slate-700 overflow-x-auto">
                                                {JSON.stringify(item, null, 2)}
                                            </pre>
                                        </div>
                                    ))}

                                    {showDeals && deals.map((deal, index) => (
                                        <div key={index} className="p-3 bg-slate-50 rounded-lg">
                                            <pre className="text-xs text-slate-700 overflow-x-auto">
                                                {JSON.stringify(deal, null, 2)}
                                            </pre>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default VoiceCRMPage;
