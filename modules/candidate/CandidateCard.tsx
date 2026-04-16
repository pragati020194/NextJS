'use client';

import { useRouter } from 'next/navigation';
import { Candidate } from '@/types/candidate';

export default function CandidateCard({ candidate }: { candidate: Candidate }) {
    const router = useRouter();

    return (
        <div
            onClick={() => router.push(`/candidates/${candidate.id}`)}
            className="p-5 bg-white rounded-xl border shadow-sm hover:shadow-lg transition-all cursor-pointer"
        >
            <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">{candidate.name}</h3>
                <span className="text-xs px-2 py-1 bg-blue-100 text-blue-600 rounded">
                    {candidate.status}
                </span>
            </div>

            <p className="text-gray-600 mt-1">{candidate.role}</p>
            <p className="text-sm text-gray-400">{candidate.experience}</p>
        </div>
    );
}