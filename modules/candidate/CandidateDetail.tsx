'use client';

import { Candidate } from '@/types/candidate';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CandidateDetail({
    candidate,
}: {
    candidate: Candidate;
}) {
    const router = useRouter();

    const [summary, setSummary] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchSummary = async () => {
        try {
            setLoading(true);

            const res = await fetch('/api/ai-summary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(candidate),
            });

            const data = await res.json();
            setSummary(data.summary);
        } catch (error) {
            setSummary('Something went wrong while generating summary.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl">
            {/* 🔙 Back Button */}
            <button
                onClick={() => router.push('/candidates')}
                className="mb-4 text-sm text-gray-600 hover:text-blue-600 transition"
            >
                ← Back to Candidates
            </button>

            {/* 📦 Card Container */}
            <div className="bg-white p-6 rounded-xl shadow">
                {/* 📍 Breadcrumb */}
                <div className="mb-4 text-sm text-gray-500">
                    <span
                        onClick={() => router.push('/candidates')}
                        className="cursor-pointer hover:underline"
                    >
                        Candidates
                    </span>{' '}
                    / {candidate.name}
                </div>

                {/* 👤 Candidate Info */}
                <h2 className="text-2xl font-bold mb-2">{candidate.name}</h2>

                <div className="mt-4 space-y-2 text-gray-700">
                    <p>
                        <span className="font-medium">Role:</span> {candidate.role}
                    </p>
                    <p>
                        <span className="font-medium">Experience:</span>{' '}
                        {candidate.experience}
                    </p>
                    <p>
                        <span className="font-medium">Status:</span>{' '}
                        <span className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs">
                            {candidate.status}
                        </span>
                    </p>
                </div>

                {/* 🤖 AI Button */}
                <button
                    onClick={fetchSummary}
                    disabled={loading}
                    className="mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {loading ? 'Generating...' : 'Generate AI Summary'}
                </button>

                {/* 🧠 AI Summary */}
                {summary && (
                    <div className="mt-6 p-4 bg-gray-50 border rounded-lg">
                        <h3 className="font-semibold mb-2">AI Summary</h3>
                        <p className="text-gray-700">{summary}</p>
                    </div>
                )}
            </div>
        </div>
    );
}