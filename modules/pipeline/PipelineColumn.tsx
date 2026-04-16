'use client';

import { useDroppable } from '@dnd-kit/core';
import PipelineCard from './PipelineCard';
import { Candidate } from '@/types/candidate';

export default function PipelineColumn({
    id,
    title,
    candidates,
}: {
    id: string;
    title: string;
    candidates: Candidate[];
}) {
    const { setNodeRef } = useDroppable({ id });

    return (
        <div
            ref={setNodeRef}
            className="bg-gray-100 p-3 rounded min-h-[300px] hover:bg-gray-200 transition"
        >
            <h3 className="font-semibold mb-3">{title}</h3>

            {candidates.map((c) => (
                <PipelineCard key={c.id} candidate={c} />
            ))}
        </div>
    );
}