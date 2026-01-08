const SettingsPage = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Settings</h2>
                <p className="text-muted-foreground">Manage your preferences and configurations</p>
            </div>

            <div className="rounded-xl border bg-card shadow-sm">
                <div className="border-b p-6">
                    <h3 className="font-semibold">General Preferences</h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-sm font-medium">Dark Mode</label>
                            <p className="text-sm text-muted-foreground">Enable dark mode for the interface</p>
                        </div>
                        <button className="h-6 w-11 rounded-full bg-muted ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            <span className="block h-5 w-5 rounded-full bg-background shadow-sm ring-0 transition-transform translate-x-0.5" />
                        </button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                            <label className="text-sm font-medium">Notifications</label>
                            <p className="text-sm text-muted-foreground">Receive email notifications for new leads</p>
                        </div>
                        <button className="h-6 w-11 rounded-full bg-primary ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                            <span className="block h-5 w-5 rounded-full bg-background shadow-sm ring-0 transition-transform translate-x-5" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SettingsPage
