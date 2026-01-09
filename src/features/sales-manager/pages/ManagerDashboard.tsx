import DataStatsOne from '../components/tailadmin/DataStatsOne';
import ChartOne from '../components/tailadmin/ChartOne';
import EstimatedRevenue from '../components/tailadmin/EstimatedRevenue';
import SalesCategory from '../components/tailadmin/SalesCategory';
import UpcomingSchedule from '../components/tailadmin/UpcomingSchedule';

const ManagerDashboard = () => {
    return (
        <div className="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10 space-y-6">
            {/* Metric Cards */}
            <DataStatsOne />

            {/* Statistics and Estimated Revenue */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Statistics - Takes 2/3 width */}
                <div className="xl:col-span-2">
                    <ChartOne />
                </div>

                {/* Estimated Revenue - Takes 1/3 width */}
                <div className="xl:col-span-1">
                    <EstimatedRevenue />
                </div>
            </div>

            {/* Sales Category and Upcoming Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SalesCategory />
                <UpcomingSchedule />
            </div>
        </div>
    );
};

export default ManagerDashboard;
