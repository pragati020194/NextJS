'use client';

import { useState } from 'react';
import { mockCandidates } from '@/data/mockCandidates';
import CandidateCard from './CandidateCard';

export default function CandidateList() {
    const isLoading = false;
    const [search, setSearch] = useState('');

    const filtered = mockCandidates.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Candidates</h1>

            {/* 🔍 Search */}
            <div className="mb-4 flex items-center gap-2">
                <input
                    type="text"
                    placeholder="Search candidate..."
                    className="flex-1 p-2 border rounded"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {search && (
                    <button
                        onClick={() => setSearch('')}
                        className="px-3 py-2 text-sm bg-gray-100 rounded hover:bg-gray-200"
                    >
                        Clear
                    </button>
                )}
            </div>

            {/* 📊 Result Count */}
            <p className="text-sm text-gray-500 mb-2">
                {filtered.length} candidate{filtered.length !== 1 && 's'} found
            </p>

            {/* ⏳ Loading */}
            {isLoading && (
                <p className="text-gray-500">Loading candidates...</p>
            )}

            {/* ❌ Empty State */}
            {!isLoading && filtered.length === 0 && (
                <div className="text-center mt-16">
                    <p className="text-lg font-medium text-gray-700">
                        No candidates found
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                        Try a different name or clear your search
                    </p>
                </div>
            )}

            {/* ✅ List */}
            {!isLoading && filtered.length > 0 && (
                <div className="grid gap-4 transition-all">
                    {filtered.map((c) => (
                        <CandidateCard key={c.id} candidate={c} />
                    ))}
                </div>
            )}
        </div>
    );
}