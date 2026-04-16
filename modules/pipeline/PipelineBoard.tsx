'use client';

import {
    DndContext,
    closestCenter,
    DragEndEvent,
} from '@dnd-kit/core';
import { useEffect, useState } from 'react';
import { mockCandidates } from '@/data/mockCandidates';
import PipelineColumn from './PipelineColumn';

const stages = ['Applied', 'Screening', 'Interview', 'Offer'];

export default function PipelineBoard() {
    const [candidates, setCandidates] = useState(mockCandidates);

    // ✅ Load from localStorage
    useEffect(() => {
        const saved = localStorage.getItem('candidates');
        if (saved) {
            setCandidates(JSON.parse(saved));
        }
    }, []);

    // ✅ Save to localStorage
    useEffect(() => {
        localStorage.setItem('candidates', JSON.stringify(candidates));
    }, [candidates]);

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;

        if (!over) return;

        const candidateId = active.id;
        const newStatus = over.id;

        setCandidates((prev) =>
            prev.map((c) =>
                c.id === candidateId
                    ? { ...c, status: newStatus as string }
                    : c
            )
        );
    };

    return (
        <DndContext collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-4 gap-4">
                {stages.map((stage) => (
                    <PipelineColumn
                        key={stage}
                        id={stage}
                        title={stage}
                        candidates={candidates.filter((c) => c.status === stage)}
                    />
                ))}
            </div>
        </DndContext>
    );
}