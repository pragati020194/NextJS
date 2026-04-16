'use client';

import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { mockCandidates } from '@/data/mockCandidates';

export default function AnalyticsDashboard() {
  const data = [
    { stage: 'Applied', count: mockCandidates.filter(c => c.status === 'Applied').length },
    { stage: 'Screening', count: mockCandidates.filter(c => c.status === 'Screening').length },
    { stage: 'Interview', count: mockCandidates.filter(c => c.status === 'Interview').length },
    { stage: 'Offer', count: mockCandidates.filter(c => c.status === 'Offer').length },
  ];

  const total = mockCandidates.length;

  return (
    <div>
      {/* Title */}
      <h2 className="text-xl font-semibold mb-4">
        Hiring Funnel Overview
      </h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-white rounded shadow">
          <p className="text-sm text-gray-500">Total Candidates</p>
          <h2 className="text-xl font-bold">{total}</h2>
        </div>

        {data.map((item) => (
          <div key={item.stage} className="p-4 bg-white rounded shadow">
            <p className="text-sm text-gray-500">{item.stage}</p>
            <h2 className="text-xl font-bold">{item.count}</h2>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="bg-white p-6 rounded-xl shadow w-fit">
        <BarChart width={700} height={350} data={data}>
          <XAxis dataKey="stage" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} />
        </BarChart>
      </div>
    </div>
  );
}