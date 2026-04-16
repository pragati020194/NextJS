'use client';

export default function Navbar() {
    return (
        <div className="h-16 bg-white shadow flex items-center justify-between px-6">
            <h1 className="text-lg font-semibold">Hiring Dashboard</h1>

            <div className="flex items-center gap-3">
                <input
                    placeholder="Global search..."
                    className="border px-2 py-1 rounded text-sm"
                />
                <span className="text-sm">Admin</span>
                <div className="w-8 h-8 bg-gray-300 rounded-full" />
            </div>
        </div>
    );
}