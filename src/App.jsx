import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import ChatList from './components/ChatList';
import FAB from './components/FAB';
import ChatDetail from './components/ChatDetail';
import Settings from './components/Settings';
import OnboardingContainer from './components/onboarding/OnboardingContainer';
import GroupMemberSelect from './components/group/GroupMemberSelect';
import GroupSetup from './components/group/GroupSetup';
import GroupInfo from './components/group/GroupInfo';
import VideoCall from './components/call/VideoCall';
import VoiceCall from './components/call/VoiceCall';
import StoryViewer from './components/stories/StoryViewer';
import StoryCreation from './components/stories/StoryCreation';
import Home from './components/Home';



function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white max-w-md mx-auto relative shadow-2xl overflow-hidden border-x border-gray-100">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/chat/:id" element={<ChatDetail />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/onboarding" element={<OnboardingContainer />} />
          <Route path="/group/create" element={<GroupMemberSelect />} />
          <Route path="/group/setup" element={<GroupSetup />} />
          <Route path="/group/info/:id" element={<GroupInfo />} />
          {/* Mock route for the new group chat created */}
          <Route path="/group/chat/:id" element={<ChatDetail />} />
          <Route path="/call/:id" element={<VideoCall />} />
          <Route path="/call/voice/:id" element={<VoiceCall />} />
          <Route path="/story/view/:id" element={<StoryViewer />} />
          <Route path="/story/create" element={<StoryCreation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
