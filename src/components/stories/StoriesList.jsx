import React from 'react';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import avatar1 from '../../assets/avatar_1.png';
import avatar2 from '../../assets/avatar_2.png';
import avatar3 from '../../assets/avatar_3.png';
import avatar4 from '../../assets/avatar_4.png'; // Me

const STORIES = [
    { id: 1, name: 'Sarah Chen', avatar: avatar1, time: '10m ago', viewed: false },
    { id: 2, name: 'Michael Ross', avatar: avatar2, time: '1h ago', viewed: false },
    { id: 3, name: 'Emily Davis', avatar: avatar3, time: '3h ago', viewed: true },
];

export default function StoriesList() {
    const navigate = useNavigate();

    const handleCreate = () => {
        navigate('/story/create');
    };

    const handleView = (id) => {
        navigate(`/story/view/${id}`);
    };

    return (
        <div className="bg-white min-h-full pb-20">
            <div className="p-4">
                <h2 className="font-bold text-lg mb-4">Stories</h2>

                {/* My Story */}
                <div className="flex items-center gap-4 mb-8 cursor-pointer" onClick={handleCreate}>
                    <div className="relative">
                        <img src={avatar4} alt="My Story" className="w-14 h-14 rounded-full object-cover border border-gray-100" />
                        <div className="absolute bottom-0 right-0 bg-signal-blue text-white rounded-full p-1 border-2 border-white">
                            <Plus className="w-3 h-3" strokeWidth={3} />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900">My Story</h3>
                        <p className="text-sm text-gray-500">Tap to add an update</p>
                    </div>
                </div>

                {/* Recent Updates */}
                <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">Recent Updates</h3>
                <div className="space-y-6">
                    {STORIES.map(story => (
                        <div key={story.id} className="flex items-center gap-4 cursor-pointer" onClick={() => handleView(story.id)}>
                            <div className={`rounded-full p-[2px] ${story.viewed ? 'bg-gray-200' : 'bg-signal-blue'}`}>
                                <img src={story.avatar} alt={story.name} className="w-14 h-14 rounded-full object-cover border-2 border-white" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900">{story.name}</h3>
                                <p className="text-sm text-gray-500">{story.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Encryption Footer */}
            <div className="mt-8 text-center">
                <p className="text-xs text-gray-300 flex items-center justify-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                    End-to-end encrypted
                </p>
            </div>
        </div>
    );
}
