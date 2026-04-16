'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const menu = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Candidates', path: '/candidates' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'Pipeline', path: '/pipeline' },
    { name: 'Architecture', path: '/architecture' }
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="w-64 h-screen bg-gray-900 text-white p-4">
            <h2 className="text-xl font-bold mb-6">HireFlow AI</h2>

            <nav className="space-y-3">
                {menu.map((item) => (
                    <Link key={item.path} href={item.path}>
                        <div
                            className={`p-2 rounded cursor-pointer ${pathname === item.path
                                ? 'bg-gray-700'
                                : 'hover:bg-gray-800'
                                }`}
                        >
                            {item.name}
                        </div>
                    </Link>
                ))}
            </nav>
        </div>
    );
}