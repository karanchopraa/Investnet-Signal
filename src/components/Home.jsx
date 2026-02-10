import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import SearchBar from './SearchBar';
import ChatList from './ChatList';
import FAB from './FAB';
import BottomNav from './stories/BottomNav';
import StoriesList from './stories/StoriesList';

export default function Home() {
    const [activeTab, setActiveTab] = useState('chats'); // 'chats' | 'stories'

    return (
        <>
            <Header />

            {activeTab === 'chats' ? (
                <>
                    <SearchBar />
                    <ChatList />
                    <div className="flex justify-center pb-24">
                        <Link to="/onboarding" className="text-xs text-gray-400 hover:text-signal-blue">
                            (Dev: Go to Onboarding)
                        </Link>
                    </div>
                    <FAB />
                </>
            ) : (
                <StoriesList />
            )}

            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
        </>
    );
}
