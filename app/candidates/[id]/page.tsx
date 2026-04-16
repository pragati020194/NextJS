import { mockCandidates } from '@/data/mockCandidates';
import CandidateDetail from '@/modules/candidate/CandidateDetail';

export default async function CandidateDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // ✅ unwrap params
    const { id } = await params;

    const candidate = mockCandidates.find((c) => c.id === id);

    if (!candidate) {
        return (
            <div className="flex flex-col items-center justify-center mt-24">
                <h2 className="text-2xl font-semibold">Candidate not found</h2>
                <p className="text-gray-500 mt-2">
                    The candidate you’re looking for doesn’t exist.
                </p>
            </div>
        );
    }

    return <CandidateDetail candidate={candidate} />;
}