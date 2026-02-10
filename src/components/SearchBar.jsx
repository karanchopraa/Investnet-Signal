import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar() {
    return (
        <div className="px-4 py-3 bg-white">
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    placeholder="Search"
                    className="block w-full pl-10 pr-3 py-2 border border-transparent rounded-lg leading-5 bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:bg-white focus:ring-0 focus:border-transparent sm:text-sm transition-colors duration-200"
                />
            </div>
        </div>
    );
}
