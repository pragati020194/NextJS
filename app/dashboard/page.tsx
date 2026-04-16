import { mockCandidates } from '@/data/mockCandidates';

export default function DashboardPage() {
    const total = mockCandidates.length;
    const screening = mockCandidates.filter(c => c.status === 'Screening').length;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>

            <div className="grid grid-cols-3 gap-4">
                <div className="p-5 bg-white rounded-xl shadow">
                    <p className="text-gray-500 text-sm">Total Candidates</p>
                    <h2 className="text-2xl font-bold">{total}</h2>
                </div>

                <div className="p-5 bg-white rounded-xl shadow">
                    <p className="text-gray-500 text-sm">In Screening</p>
                    <h2 className="text-2xl font-bold">{screening}</h2>
                </div>
            </div>
        </div>
    );
}