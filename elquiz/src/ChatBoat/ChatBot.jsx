import React, { useState } from 'react';
import AppLogo from '../assets/Logo GuideApp.png';
import './Chat.css';
import add from '../assets/addd.png';
import msg from '../assets/message.png';
import home from '../assets/home.png';
import saved from '../assets/saved.png';
import rockk from '../assets/rockk.png';
import send from '../assets/send.png';
import user from '../assets/user.png';
import icon from '../assets/icon.png';
import { sendMsgToOpenIA } from '../openai'; 

export default function ChatBot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      text: "Hi! I'm GuideAPP, and I'll help you choose the right specialty for your future",
      isBot: true,
    }
  ]);

  // Fonction pour démarrer une nouvelle conversation
  const handleNewChat = () => {
    setMessages([
      {
        text: "Hi! I'm GuideAPP, and I'll help you choose the right specialty for your future",
        isBot: true,
      }
    ]);
    setInput('');
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    try {
      const res = await sendMsgToOpenIA(input);
      console.log('Response from OpenAI:', res);
      setMessages([
        ...messages,
        { text: input, isBot: false },
        { text: res, isBot: true }
      ]);
      setInput('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="App">
      <div className="sidebar">
        <div className="upperSide">
          <div className="upersidetop">
            <img src={AppLogo} alt="logo" className="Logo" />
            <button className="midBtn" onClick={handleNewChat}>
              <img src={add} alt="new chat" className="addbtn" />
              New Chat
            </button>
            <div className="upperSideButtom">
              <button className="query">
                <img src={msg} alt="Query" /> Quelles études correspondent à mon profil ?
              </button>
              <br />
              <button className="query">
                <img src={msg} alt="Query" /> Que me conseillez-vous avec mon profil ENFP ?
              </button>
            </div>
          </div>
        </div>
        <div className="lowerSide">
          <div className="ListItems">
            <img src={home} alt="" className="listitemsimg" />Home
          </div>
          <div className="ListItems">
            <img src={saved} alt="" className="listitemsimg" />Saved
          </div>
          <div className="ListItems">
            <img src={rockk} alt="" className="listitemsimg" />Upgrade to prc
          </div>
        </div>
      </div>
      <div className="main">
        <div className="chats">
          {messages.map((message, index) => (
            <div key={index} className={message.isBot ? "chat bot" : "chat"}>
              <img className="chatimg" src={message.isBot ? icon : user} alt={message.isBot ? "Bot" : "User"} />
              <p className="txt">
                {message.text}
              </p>
            </div>
          ))}
        </div>
        <div className="chatFooter">
          <div className="inp">
            <input
              type="text"
              placeholder="I can help you find your way here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button className="send" onClick={handleSend}>
              <img className="sendimg" src={send} alt="Send" />
            </button>
          </div>
          <p>GuideApp helps students choose the right academic path based on their personality and interests.</p>
        </div>
      </div>
    </div>
  );
}
