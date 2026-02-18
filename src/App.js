
import { useState } from 'react';
import './App.css';
import io from 'socket.io-client';
import Chat from './chat';

const socket=io.connect("http://localhost:3001")

function App() {
  const [username, setUsername ] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  const joinRoom = () => {
    if(username !== "" && room !==""){
      socket.emit("join_room", room);
      setShowChat(true);
      console.log(`User with ID: ${socket.id} joined room: ${room}`);
    }
  };
  return (
    <div className="App">
      {!showChat ? (
        <div className="joinChatContainer">
          <h3>Join Chat</h3>
          <input type="text" placeholder='john...' onChange={(event) => setUsername(event.target.value)}></input>
          <input type="text" placeholder='Room ID...' onChange={(event) => setRoom(event.target.value)}></input>
          <button onClick={joinRoom}>Join a room</button>
        </div>
      ) : (
        <Chat socket={socket} username={username} room={room}/>
      )}
    </div>
  );
}

export default App;
