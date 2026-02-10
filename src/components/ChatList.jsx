import React from 'react';
import { Link } from 'react-router-dom';
import ChatItem from './ChatItem';
import avatar1 from '../assets/avatar_1.png';
import avatar2 from '../assets/avatar_2.png';
import avatar3 from '../assets/avatar_3.png';
import avatar4 from '../assets/avatar_4.png';

const chats = [
    {
        id: 1,
        name: 'Sarah Chen',
        message: 'Hey! Are we still on for lunch tomorrow?',
        time: '10:42 AM',
        avatar: avatar1,
        isUnread: true,
    },
    {
        id: 2,
        name: 'Michael Ross',
        message: 'I sent over the documents you requested regarding the new project proposal.',
        time: 'Yesterday',
        avatar: avatar2,
        isUnread: false,
    },
    {
        id: 3,
        name: 'Emily Davis',
        message: 'Thanks for your help!',
        time: 'Yesterday',
        avatar: avatar3,
        isUnread: false,
    },
    {
        id: 4,
        name: 'David Wilson',
        message: 'Can you call me back when you have a moment?',
        time: 'Tuesday',
        avatar: avatar4,
        isUnread: true,
    },
    {
        id: 5,
        name: 'Jessica Lee',
        message: 'Sounds good to me.',
        time: 'Monday',
        avatar: avatar1,
        isUnread: false,
    },
    {
        id: 6,
        name: 'Daniel Kim',
        message: 'Meeting rescheduled to 3 PM.',
        time: 'Sunday',
        avatar: avatar2,
        isUnread: false,
    },
    {
        id: 7,
        name: 'Olivia Martinez',
        message: 'Did you see the latest update?',
        time: 'Last Week',
        avatar: avatar3,
        isUnread: false,
    },
    {
        id: 8,
        name: 'James Anderson',
        message: 'Happy Birthday! 🎉',
        time: 'Last Week',
        avatar: avatar4,
        isUnread: false,
    },
    {
        id: 9,
        name: 'Sophia Thomas',
        message: 'Let me know if you need anything else.',
        time: '2 weeks ago',
        avatar: avatar1,
        isUnread: false,
    }
];

export default function ChatList() {
    return (
        <div className="pb-24">
            {chats.map((chat) => (
                <React.Fragment key={chat.id}>
                    <Link to={`/chat/${chat.id}`} className="block">
                        <ChatItem
                            avatar={chat.avatar}
                            name={chat.name}
                            message={chat.message}
                            time={chat.time}
                            isUnread={chat.isUnread}
                        />
                    </Link>
                    <div className="border-b border-gray-100 ml-20" />
                </React.Fragment>
            ))}
        </div>
    );
}
