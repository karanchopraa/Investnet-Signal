import React, { useState } from 'react';
import { Link2, Share2, RefreshCw } from 'lucide-react';

export default function GroupLinkSection() {
    const [linkRevoked, setLinkRevoked] = useState(false);
    const inviteLink = linkRevoked ? "Link revoked" : "https://signal.group/#CjQKIG...";

    const handleRevoke = () => {
        if (confirm("Are you sure you want to revoke this link? The previous link will no longer work.")) {
            setLinkRevoked(true);
            setTimeout(() => setLinkRevoked(false), 2000); // Simulate link reset or leave revoked
        }
    };

    return (
        <div className="mb-8">
            <h2 className="text-signal-blue font-bold text-sm uppercase tracking-wider mb-2 px-4">Group Link</h2>
            <div className="bg-white px-4 py-4 border-y border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-50 p-2 rounded-full">
                        <Link2 className="w-5 h-5 text-signal-blue" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                        <p className="font-semibold text-gray-900">Group Link</p>
                        <p className="text-sm text-gray-500 truncate">{inviteLink}</p>
                    </div>
                    <button className="text-gray-400 hover:text-signal-blue">
                        <Share2 className="w-5 h-5" />
                    </button>
                </div>

                {!linkRevoked && (
                    <div className="flex gap-4 pl-12">
                        <button onClick={handleRevoke} className="text-red-500 text-sm font-medium hover:text-red-600 flex items-center gap-1">
                            <RefreshCw className="w-3 h-3" /> Revoke Link
                        </button>
                    </div>
                )}
            </div>
            <p className="px-4 mt-2 text-xs text-gray-400">
                Share this link with others to let them join this group.
            </p>
        </div>
    );
}
