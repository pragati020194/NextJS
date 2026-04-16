import { mockCandidates } from '@/data/mockCandidates';

export const getCandidates = async () => {
    return new Promise((res) => setTimeout(() => res(mockCandidates), 500));
};