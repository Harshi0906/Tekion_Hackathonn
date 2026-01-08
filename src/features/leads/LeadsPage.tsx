import { useState } from 'react'
import { Plus, Search, Filter } from 'lucide-react'

// Mock Data
const MOCK_LEADS = [
    { id: 1, name: 'Alice Smith', vehicle: 'Model 3', status: 'New', intent: 'High', date: '2023-10-25' },
    { id: 2, name: 'Bob Johnson', vehicle: 'Model Y', status: 'Contacted', intent: 'Medium', date: '2023-10-24' },
    { id: 3, name: 'Charlie Brown', vehicle: 'Model S', status: 'Test Drive', intent: 'High', date: '2023-10-23' },
    { id: 4, name: 'David Wilson', vehicle: 'Model 3', status: 'Negotiation', intent: 'High', date: '2023-10-22' },
    { id: 5, name: 'Eve Davis', vehicle: 'Model X', status: 'New', intent: 'Low', date: '2023-10-22' },
]

const LeadsPage = () => {
    const [searchTerm, setSearchTerm] = useState('')

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Leads</h2>
                    <p className="text-muted-foreground">Manage and track your sales leads</p>
                </div>
                <button className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">
                    <Plus className="h-4 w-4" />
                    Add Lead
                </button>
            </div>

            <div className="rounded-xl border bg-card shadow-sm">
                <div className="flex items-center gap-4 border-b p-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            placeholder="Search leads..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="flex h-9 w-full rounded-md border bg-background pl-8 pr-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        />
                    </div>
                    <button className="flex items-center gap-2 rounded-md border bg-background px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground">
                        <Filter className="h-4 w-4" />
                        Filter
                    </button>
                </div>

                <div className="relative w-full overflow-auto">
                    <table className="w-full caption-bottom text-sm">
                        <thead className="[&_tr]:border-b">
                            <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Name</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Vehicle Interest</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Intent</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Date</th>
                                <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="[&_tr:last-child]:border-0">
                            {MOCK_LEADS.map((lead) => (
                                <tr key={lead.id} className="border-b transition-colors hover:bg-muted/50">
                                    <td className="p-4 align-middle font-medium">{lead.name}</td>
                                    <td className="p-4 align-middle">{lead.vehicle}</td>
                                    <td className="p-4 align-middle">
                                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${lead.intent === 'High' ? 'bg-green-100 text-green-800' :
                                                lead.intent === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-gray-100 text-gray-800'
                                            }`}>
                                            {lead.intent}
                                        </span>
                                    </td>
                                    <td className="p-4 align-middle">{lead.date}</td>
                                    <td className="p-4 align-middle">
                                        <button className="text-sm font-medium text-primary hover:underline">View</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default LeadsPage
