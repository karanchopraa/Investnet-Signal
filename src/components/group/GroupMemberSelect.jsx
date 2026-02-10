import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import avatar1 from '../../assets/avatar_1.png';
import avatar2 from '../../assets/avatar_2.png';
import avatar3 from '../../assets/avatar_3.png';
import avatar4 from '../../assets/avatar_4.png';

const MOCK_CONTACTS = [
    { id: 1, name: 'Sarah Chen', avatar: avatar1 },
    { id: 2, name: 'Alex Morgan', avatar: avatar2 },
    { id: 3, name: 'John Doe', avatar: avatar3 },
    { id: 4, name: 'Emily Davis', avatar: avatar4 },
    { id: 5, name: 'Michael Brown', avatar: avatar1 }, // Reusing avatar for mock
    { id: 6, name: 'Jessica Wilson', avatar: avatar2 },
];

export default function GroupMemberSelect() {
    const navigate = useNavigate();
    const [selectedContacts, setSelectedContacts] = useState([]);

    const toggleContact = (contact) => {
        if (selectedContacts.find(c => c.id === contact.id)) {
            setSelectedContacts(selectedContacts.filter(c => c.id !== contact.id));
        } else {
            setSelectedContacts([...selectedContacts, contact]);
        }
    };

    const handleNext = () => {
        navigate('/group/setup', { state: { members: selectedContacts } });
    };

    return (
        <div className="min-h-screen bg-white pb-20">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Link to="/" className="text-gray-600 hover:text-gray-900 transition-colors">
                        <ArrowLeft className="w-6 h-6" />
                    </Link>
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">New Group</h1>
                        <p className="text-xs text-gray-500">{selectedContacts.length} selected</p>
                    </div>
                </div>

                {selectedContacts.length > 0 && (
                    <button
                        onClick={handleNext}
                        className="text-signal-blue font-semibold text-sm hover:opacity-80 transition-opacity"
                    >
                        Next
                    </button>
                )}
            </header>

            {/* Selected Members Staging Area */}
            {selectedContacts.length > 0 && (
                <div className="px-4 py-3 border-b border-gray-100 overflow-x-auto">
                    <div className="flex gap-4 min-w-max">
                        {selectedContacts.map(contact => (
                            <div key={contact.id} className="flex flex-col items-center w-16 relative animate-fadeIn">
                                <div className="relative">
                                    <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm" />
                                    <button
                                        onClick={() => toggleContact(contact)}
                                        className="absolute -top-1 -right-1 bg-gray-500 text-white rounded-full p-0.5 hover:bg-gray-600 transition-colors"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                                <span className="text-xs text-gray-600 mt-1 truncate w-full text-center">{contact.name.split(' ')[0]}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Contact List */}
            <div className="pt-2">
                <h2 className="px-4 py-2 text-sm font-bold text-gray-500 uppercase tracking-wider">Contacts</h2>
                {MOCK_CONTACTS.map(contact => {
                    const isSelected = selectedContacts.find(c => c.id === contact.id);
                    return (
                        <div
                            key={contact.id}
                            onClick={() => toggleContact(contact)}
                            className={`flex items-center px-4 py-3 cursor-pointer transition-colors ${isSelected ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}
                        >
                            <div className="relative mr-4">
                                <img src={contact.avatar} alt={contact.name} className="w-12 h-12 rounded-full object-cover" />
                                {isSelected && (
                                    <div className="absolute bottom-0 right-0 bg-signal-blue text-white rounded-full p-1 border-2 border-white">
                                        <span className="sr-only">Selected</span>
                                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 border-b border-gray-100 pb-3">
                                <h3 className={`font-semibold text-base ${isSelected ? 'text-signal-blue' : 'text-gray-900'}`}>{contact.name}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Floating Next Button (Alternative) */}
            {selectedContacts.length > 0 && (
                <div className="fixed bottom-6 right-6 z-50">
                    <button
                        onClick={handleNext}
                        className="w-14 h-14 bg-signal-blue rounded-full shadow-lg flex items-center justify-center text-white hover:bg-blue-600 transition-colors hover:scale-105 active:scale-95 duration-200"
                    >
                        <ArrowRight className="w-6 h-6" />
                    </button>
                </div>
            )}
        </div>
    );
}
