import { useState, useEffect } from 'react';
import { voiceCrmApi } from '../services/voiceCrmApi';
import { Deal } from '../types/voiceCrm.types';
import { Loader2, AlertCircle, Search, Filter, FileText, ChevronLeft, DollarSign, Calendar, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DealsListPage = () => {
    const navigate = useNavigate();
    const [deals, setDeals] = useState<Deal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchDeals();
    }, []);

    const fetchDeals = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await voiceCrmApi.getDeals();
            console.log("Deals API Response:", data);

            // Handle different response structures
            if (Array.isArray(data)) {
                setDeals(data);
            } else if (data && typeof data === 'object' && Array.isArray((data as any).data)) {
                // Handle { data: [...] } format
                setDeals((data as any).data);
            } else if (data && typeof data === 'object' && Array.isArray((data as any).deals)) {
                // Handle { deals: [...] } format
                setDeals((data as any).deals);
            } else {
                console.error("Unexpected API response format:", data);
                setDeals([]); // Prevent crash if format is unknown
                setError("Received invalid data format from API");
            }
        } catch (err: any) {
            console.error("Fetch deals error details:", err);
            setError(err.response?.data?.message || err.message || 'Failed to fetch deals');
            setDeals([]); // Fallback to empty array on error
        } finally {
            setLoading(false);
        }
    };

    // Safety check: ensure deals is an array before filtering
    const safeDeals = Array.isArray(deals) ? deals : [];

    const filteredDeals = safeDeals.filter(deal =>
        deal && JSON.stringify(deal).toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusColor = (status?: string) => {
        switch (status?.toLowerCase()) {
            case 'won': return 'bg-emerald-100 text-emerald-800';
            case 'lost': return 'bg-red-100 text-red-800';
            case 'negotiation': return 'bg-amber-100 text-amber-800';
            default: return 'bg-slate-100 text-slate-800';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <button
                        onClick={() => navigate('/sales-manager/voice-crm')}
                        className="flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-2 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to Voice CRM
                    </button>
                    <h1 className="text-3xl font-bold text-slate-900">Deals</h1>
                    <p className="text-slate-600 mt-1">
                        Track and manage active sales opportunities
                    </p>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search deals, customers, vehicles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700">
                    <Filter className="w-4 h-4" />
                    Filters
                </button>
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                </div>
            ) : error ? (
                <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    {error}
                </div>
            ) : filteredDeals.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-xl border border-slate-200">
                    <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">No deals found</h3>
                    <p className="text-slate-500">No active deals match your criteria</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {filteredDeals.map((deal, index) => {
                        // Extract data based on new schema
                        const vehicleName = deal.data?.vehicle_info?.model || 'Unknown Vehicle';
                        const customerName = deal.data?.customer_info?.name || 'No Customer';
                        const price = deal.data?.sale_price || 0;
                        const date = deal.metadata?.timestamp
                            ? new Date(deal.metadata.timestamp).toLocaleDateString()
                            : 'No Date';
                        const status = deal.data?.status || 'Pending'; // Default status

                        return (
                            <div key={index} className="bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-shadow flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">

                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg text-slate-900">{vehicleName}</h3>
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${getStatusColor(status)}`}>
                                            {status}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-4 text-sm text-slate-500">
                                        <div className="flex items-center gap-1">
                                            <User className="w-3.5 h-3.5" />
                                            {customerName}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3.5 h-3.5" />
                                            {date}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 border-slate-100 pt-3 md:pt-0">
                                    <div className="text-right">
                                        <p className="text-xs text-slate-500">Deal Value</p>
                                        <div className="flex items-center font-bold text-lg text-indigo-600">
                                            <DollarSign className="w-4 h-4" />
                                            {price.toLocaleString()}
                                        </div>
                                    </div>

                                    <button className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors">
                                        View details
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default DealsListPage;
