import { useParams } from 'react-router-dom'
import { Car, Phone, Mail, MapPin, Calendar, ShieldCheck, History } from 'lucide-react'

const CustomerPage = () => {
    const { id } = useParams()

    return (
        <div className="space-y-6">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Customer Profile</h2>
                    <p className="text-muted-foreground">ID: {id}</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Profile Card */}
                <div className="space-y-6">
                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <div className="flex flex-col items-center">
                            <div className="h-24 w-24 rounded-full bg-primary/20" />
                            <h3 className="mt-4 text-xl font-bold">Alice Smith</h3>
                            <p className="text-muted-foreground">Premium Member</p>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div className="flex items-center gap-3 text-sm">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <span>alice.smith@example.com</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3 text-sm">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <span>San Francisco, CA</span>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-card p-6 shadow-sm">
                        <h4 className="mb-4 font-semibold">Intent Analysis</h4>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span>Purchase Probability</span>
                                <span className="font-bold text-green-600">85%</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-muted">
                                <div className="h-full w-[85%] rounded-full bg-green-500" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Vehicle & History */}
                <div className="col-span-2 space-y-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="rounded-xl border bg-card p-6 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Current Vehicle</h4>
                                <Car className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <p className="mt-2 text-2xl font-bold">Model 3 Startdard</p>
                            <div className="mt-4 flex gap-2">
                                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                    Active Warranty
                                </span>
                            </div>
                        </div>
                        <div className="rounded-xl border bg-card p-6 shadow-sm">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold">Next Service</h4>
                                <Calendar className="h-4 w-4 text-muted-foreground" />
                            </div>
                            <p className="mt-2 text-2xl font-bold">Oct 24, 2024</p>
                            <p className="text-xs text-muted-foreground">Scheduled Maintenance</p>
                        </div>
                    </div>

                    <div className="rounded-xl border bg-card shadow-sm">
                        <div className="border-b p-6">
                            <h3 className="font-semibold">Interaction History</h3>
                        </div>
                        <div className="p-6">
                            <div className="space-y-8">
                                {[1, 2, 3].map((i) => (
                                    <div key={i} className="flex gap-4">
                                        <div className="mt-1">
                                            <History className="h-4 w-4 text-muted-foreground" />
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">Test Drive Completed</p>
                                            <p className="text-sm text-muted-foreground">
                                                Customer extremely satisfied with handling. Asked about financing options.
                                            </p>
                                            <p className="text-xs text-muted-foreground">2 days ago</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CustomerPage
