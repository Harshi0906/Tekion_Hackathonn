import { MoreHorizontal } from 'lucide-react'

const PIPELINE_STAGES = [
    { id: 'new', title: 'New Leads', count: 12, color: 'bg-blue-500' },
    { id: 'contacted', title: 'Contacted', count: 8, color: 'bg-yellow-500' },
    { id: 'test_drive', title: 'Test Drive', count: 5, color: 'bg-orange-500' },
    { id: 'negotiation', title: 'Negotiation', count: 3, color: 'bg-purple-500' },
    { id: 'won', title: 'Won', count: 15, color: 'bg-green-500' },
]

const MOCK_OPPORTUNITIES = [
    { id: 1, name: 'Alice Smith', vehicle: 'Model 3', stage: 'new', value: '$45,000' },
    { id: 2, name: 'Bob Johnson', vehicle: 'Model Y', stage: 'contacted', value: '$52,000' },
    { id: 3, name: 'Charlie Brown', vehicle: 'Model S', stage: 'test_drive', value: '$85,000' },
    { id: 4, name: 'David Wilson', vehicle: 'Model 3', stage: 'negotiation', value: '$46,000' },
    { id: 5, name: 'Eve Davis', vehicle: 'Model X', stage: 'new', value: '$95,000' },
    { id: 6, name: 'Frank Miller', vehicle: 'Model Y', stage: 'won', value: '$54,000' },
]

const SalesPipelinePage = () => {
    return (
        <div className="flex h-[calc(100vh-8rem)] flex-col space-y-6 overflow-hidden">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Sales Pipeline</h2>
                <p className="text-muted-foreground">Manage deal flow and opportunities</p>
            </div>

            <div className="flex flex-1 gap-4 overflow-x-auto pb-4">
                {PIPELINE_STAGES.map((stage) => (
                    <div key={stage.id} className="flex h-full w-80 min-w-[20rem] flex-col rounded-xl border bg-muted/40">
                        <div className="flex items-center justify-between border-b bg-card p-4">
                            <div className="flex items-center gap-2">
                                <div className={`h-2 w-2 rounded-full ${stage.color}`} />
                                <h3 className="font-semibold">{stage.title}</h3>
                                <span className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                                    {stage.count}
                                </span>
                            </div>
                            <button className="text-muted-foreground hover:text-foreground">
                                <MoreHorizontal className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="flex-1 space-y-3 overflow-y-auto p-3">
                            {MOCK_OPPORTUNITIES.filter((op) => op.stage === stage.id).map((op) => (
                                <div key={op.id} className="cursor-pointer rounded-lg border bg-card p-3 shadow-sm transition-shadow hover:shadow-md">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <h4 className="font-medium">{op.name}</h4>
                                            <p className="text-xs text-muted-foreground">{op.vehicle}</p>
                                        </div>
                                    </div>
                                    <div className="mt-3 flex items-center justify-between text-sm">
                                        <span className="font-semibold">{op.value}</span>
                                        <span className="text-xs text-brand-500">2d ago</span>
                                    </div>
                                </div>
                            ))}
                            {MOCK_OPPORTUNITIES.filter((op) => op.stage === stage.id).length === 0 && (
                                <div className="flex h-20 items-center justify-center rounded-lg border border-dashed text-xs text-muted-foreground">
                                    No opportunities
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default SalesPipelinePage
