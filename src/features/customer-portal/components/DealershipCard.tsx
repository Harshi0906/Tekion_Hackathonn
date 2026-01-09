import { MapPin, Phone, Mail, Building2, Tag } from 'lucide-react';
import { Dealership } from '../types/dealership.types';

interface DealershipCardProps {
    dealership: Dealership;
    onSelect?: (dealership: Dealership) => void;
    isSelected?: boolean;
}

export const DealershipCard = ({ dealership, onSelect, isSelected }: DealershipCardProps) => {
    return (
        <div
            onClick={() => onSelect?.(dealership)}
            className={`bg-white rounded-xl shadow-sm border-2 transition-all duration-200 hover:shadow-lg cursor-pointer ${isSelected ? 'border-indigo-500 shadow-md' : 'border-slate-200 hover:border-indigo-300'
                }`}
        >
            <div className="p-6 space-y-4">
                {/* Header */}
                <div className="space-y-2">
                    <div className="flex items-start justify-between gap-3">
                        <h3 className="text-xl font-bold text-slate-900 leading-tight">
                            {dealership.dealershipName || dealership.name}
                        </h3>
                        {dealership.brand && (
                            <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-semibold rounded-full whitespace-nowrap">
                                {dealership.brand}
                            </span>
                        )}
                    </div>

                    {dealership.suburb && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <Building2 className="w-4 h-4 flex-shrink-0" />
                            <span className="text-sm font-medium">{dealership.suburb}</span>
                        </div>
                    )}
                </div>

                {/* Address */}
                <div className="flex items-start gap-2 text-slate-700">
                    <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-indigo-600" />
                    <p className="text-sm leading-relaxed">{dealership.address}</p>
                </div>

                {/* Contact Information */}
                <div className="space-y-2 pt-2 border-t border-slate-100">
                    {dealership.phoneNumber && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <Phone className="w-4 h-4 flex-shrink-0" />
                            <a
                                href={`tel:${dealership.phoneNumber}`}
                                className="text-sm hover:text-indigo-600 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {dealership.phoneNumber}
                            </a>
                        </div>
                    )}

                    {dealership.email && (
                        <div className="flex items-center gap-2 text-slate-600">
                            <Mail className="w-4 h-4 flex-shrink-0" />
                            <a
                                href={`mailto:${dealership.email}`}
                                className="text-sm hover:text-indigo-600 transition-colors"
                                onClick={(e) => e.stopPropagation()}
                            >
                                {dealership.email}
                            </a>
                        </div>
                    )}
                </div>

                {/* Distance (if available) */}
                {dealership.distance !== undefined && (
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                        <Tag className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-600">
                            {dealership.distance.toFixed(1)} km away
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
};
