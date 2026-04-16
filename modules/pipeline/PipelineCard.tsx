'use client';

import { useDraggable } from '@dnd-kit/core';
import { Candidate } from '@/types/candidate';

export default function PipelineCard({
    candidate,
}: {
    candidate: Candidate;
}) {
    const { attributes, listeners, setNodeRef, transform } =
        useDraggable({
            id: candidate.id,
        });

    const style = {
        transform: transform
            ? `translate(${transform.x}px, ${transform.y}px)`
            : undefined,
    };

    return (
        <div
            ref={setNodeRef}
            {...listeners}
            {...attributes}
            style={style}
            className="p-3 bg-white rounded shadow mb-2 cursor-grab"
        >
            <p className="font-medium">{candidate.name}</p>
            <p className="text-sm text-gray-500">{candidate.role}</p>
        </div>
    );
}