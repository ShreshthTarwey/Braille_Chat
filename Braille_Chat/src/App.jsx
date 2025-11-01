// src/App.jsx
import { useState } from 'react';
import Lobby from './components/Lobby';
import ChatRoom from './components/ChatRoom';
import './App.css';

function App() {
  const [currentChatRoomId, setCurrentChatRoomId] = useState(null);
  const [otherUserId, setOtherUserId] = useState(null);

  const handleStartChat = (chatRoomId, otherUserId) => {
    setCurrentChatRoomId(chatRoomId);
    setOtherUserId(otherUserId);
  };

  const handleBackToLobby = () => {
    setCurrentChatRoomId(null);
    setOtherUserId(null);
  };

  return (
    <>
      {currentChatRoomId ? (
        <ChatRoom 
          chatRoomId={currentChatRoomId} 
          otherUserId={otherUserId}
          onBack={handleBackToLobby}
        />
      ) : (
        <Lobby onStartChat={handleStartChat} />
      )}
    </>
  );
}

export default App;
