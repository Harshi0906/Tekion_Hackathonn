import { useState, useEffect } from 'react';
import { DealershipCard } from '../components/DealershipCard';
import { DealershipMap } from '../components/DealershipMap';
import { dealershipApi } from '../services/dealershipApi';
import { Dealership } from '../types/dealership.types';
import { Loader2, AlertCircle, MapIcon, List } from 'lucide-react';

const DealershipsPage = () => {
    const [dealerships, setDealerships] = useState<Dealership[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [selectedDealership, setSelectedDealership] = useState<Dealership | null>(null);
    const [viewMode, setViewMode] = useState<'split' | 'map' | 'list'>('split');

    useEffect(() => {
        fetchDealerships();
    }, []);

    const fetchDealerships = async () => {
        try {
            setLoading(true);
            setError(null);
            // Use grid-based filtering to show nearby dealerships
            const data = await dealershipApi.getDealershipsForCurrentUser(5);
            setDealerships(data);
        } catch (err: any) {
            console.error('Error fetching dealerships:', err);
            setError(err.response?.data?.message || 'Failed to load dealerships. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleDealershipSelect = (dealership: Dealership) => {
        setSelectedDealership(dealership);
        // Scroll to the selected card in list view
        const element = document.getElementById(`dealership-${dealership.id}`);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-200px)]">
                <div className="text-center space-y-4">
                    <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto" />
                    <p className="text-slate-600 font-medium">Loading dealerships...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-200px)]">
                <div className="text-center space-y-4 max-w-md">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
                    <h3 className="text-xl font-bold text-slate-900">Error Loading Dealerships</h3>
                    <p className="text-slate-600">{error}</p>
                    <button
                        onClick={fetchDealerships}
                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (dealerships.length === 0) {
        return (
            <div className="flex items-center justify-center h-[calc(100vh-200px)]">
                <div className="text-center space-y-4">
                    <MapIcon className="w-12 h-12 text-slate-400 mx-auto" />
                    <h3 className="text-xl font-bold text-slate-900">No Dealerships Found</h3>
                    <p className="text-slate-600">There are currently no dealerships available.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Nearby Dealerships</h1>
                    <p className="text-slate-600 mt-1">
                        Dealerships near your location ({dealerships.length} location{dealerships.length !== 1 ? 's' : ''})
                    </p>
                </div>

                {/* View Mode Toggle */}
                <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                    <button
                        onClick={() => setViewMode('split')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'split'
                            ? 'bg-white text-indigo-600 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        Split View
                    </button>
                    <button
                        onClick={() => setViewMode('map')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'map'
                            ? 'bg-white text-indigo-600 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <MapIcon className="w-4 h-4 inline mr-1" />
                        Map
                    </button>
                    <button
                        onClick={() => setViewMode('list')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'list'
                            ? 'bg-white text-indigo-600 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                            }`}
                    >
                        <List className="w-4 h-4 inline mr-1" />
                        List
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-250px)]">
                {/* Map View */}
                {(viewMode === 'split' || viewMode === 'map') && (
                    <div className={`${viewMode === 'split' ? 'lg:w-1/2' : 'w-full'} h-full`}>
                        <DealershipMap
                            dealerships={dealerships}
                            selectedDealership={selectedDealership}
                            onDealershipSelect={handleDealershipSelect}
                        />
                    </div>
                )}

                {/* List View */}
                {(viewMode === 'split' || viewMode === 'list') && (
                    <div className={`${viewMode === 'split' ? 'lg:w-1/2' : 'w-full'} h-full overflow-y-auto`}>
                        <div className="space-y-4 pr-2">
                            {dealerships.map((dealership) => (
                                <div key={dealership.id} id={`dealership-${dealership.id}`}>
                                    <DealershipCard
                                        dealership={dealership}
                                        onSelect={handleDealershipSelect}
                                        isSelected={selectedDealership?.id === dealership.id}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default DealershipsPage;
