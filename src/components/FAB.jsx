import React from 'react';
import { Pencil } from 'lucide-react';

import { Link } from 'react-router-dom';

export default function FAB() {
    return (
        <Link
            to="/group/create"
            className="fixed bottom-6 right-6 w-14 h-14 bg-[var(--signal-blue)] rounded-full shadow-lg flex items-center justify-center text-white hover:bg-blue-600 transition-colors active:scale-95 z-50"
        >
            <Pencil className="w-6 h-6" />
        </Link>
    );
}
