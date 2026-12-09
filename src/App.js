import { useState } from 'react';
import './App.css';
import Formulaire from './components/Formulaire';
import Message from './components/Message';
import { useParams } from 'react-router-dom'


function App() {
  let { login } = useParams()

  const [pseudo, setPseudo] = useState(login)
  const [messages, setMessages] = useState({})

  const addMessage = message => {
    const newMessages = {...messages}
    newMessages[`message-${Date.now()}`] = message
    setMessages(newMessages)
  }

  // messages = [
  //   'message-123156489' => {
  //     pseudo: "Jordan",
  //     message: "le message"
  //   },
  //   'message-21316561' => {
  //     pseudo: 'Test',
  //     message: "un message test"
  //   }
  // ]


  return (
    <div className="box">
      <div>
        <div className="messages">
          <Message />
          <Message />
          <Message />
        </div>
      </div>
      <Formulaire 
        pseudo={login}
        addMessage={addMessage}
      />
    </div>
  );
}

export default App;
