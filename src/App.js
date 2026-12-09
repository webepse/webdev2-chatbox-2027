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

  // ['message-123156489','message-21316561']
  // ['message-123156489','message-21316561'].map => 
  // [
  //    0 => <Message 
  //       key={"message-21316561"}
  //       pseudo={messages["message-21316561"].pseudo}
  //       message={messages["message-21316561"].message}
  //     />,
  //     1 => <Message 
  //       key={"message-123156489"}
  //       pseudo={messages["message-123156489"].pseudo}
  //       message={messages["message-123156489"].message}
  //     />

  // ]
  const myMessages = Object.keys(messages).map(
    key => (
      <Message 
        key={key}
        pseudo={messages[key].pseudo}
        message={messages[key].message}
      />
    )
  )


  return (
    <div className="box">
      <div>
        <div className="messages">
          {myMessages}
        </div>
      </div>
      <Formulaire 
        pseudo={login}
        addMessage={addMessage}
        length={140}
      />
    </div>
  );
}

export default App;
