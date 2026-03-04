import React, { createContext, useState, useContext, useEffect } from 'react';
import { formatTime, getBotResponse } from '../utils/constants';
import { contactsData } from '../data/contacts.Data.jsx';
import { initialMessages } from "../data/initialMessages";
import { useNavigate } from "react-router-dom";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const navigate = useNavigate();
  const contacts = contactsData;

  // ======================
  // USER
  // ======================
  const [userName, setUserName] = useState(() => {
    return localStorage.getItem('Comunidad Artista_user') || 'Usuario';
  });

  // ======================
  // STATUS
  // ======================
  const [activeStatus, setActiveStatus] = useState(null);
  const openStatus = (videoUrl) => setActiveStatus(videoUrl);
  const closeStatus = () => setActiveStatus(null);

  // ======================
  // MENSAJES
  // Estructura esperada:
  // messages = { [contactId]: Message[] }
  // ======================
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('Comunidad Artista_messages');
    const initialUser = localStorage.getItem('Comunidad Artista_user') || 'Usuario';

    if (saved) {
      try {
        const parsed = JSON.parse(saved);

        // Blindaje: debe ser objeto (NO array) para tu estructura actual
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          return parsed;
        }
      } catch (e) {
        // si el JSON está roto, caemos a initialMessages
      }
    }

    return initialMessages(initialUser);
  });

  const [isTyping, setIsTyping] = useState(null);

  // ======================
  // STORAGE
  // ======================
  useEffect(() => {
    localStorage.setItem('Comunidad Artista_user', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('Comunidad Artista_messages', JSON.stringify(messages));
  }, [messages]);

  // ======================
  // (OPCIONAL) Marcar como leídos los mensajes del usuario
  // cuando cambia el userName, sin romper (messages es OBJETO)
  // Si no querés esto, podés borrar todo este useEffect.
  // ======================
  useEffect(() => {
    if (userName === 'Usuario') return;

    setMessages(prev => {
      const prevObj = prev && typeof prev === 'object' ? prev : {};

      const updated = Object.fromEntries(
        Object.entries(prevObj).map(([cid, arr]) => {
          const safeArr = Array.isArray(arr) ? arr : [];
          return [
            cid,
            safeArr.map(m =>
              m.author === userName ? { ...m, status: 'read' } : m
            ),
          ];
        })
      );

      return updated;
    });
  }, [userName]);

  // ======================
  // LOGOUT
  // ======================
  const logout = () => {
    localStorage.removeItem('Comunidad Artista_user');
    localStorage.removeItem('Comunidad Artista_messages');
    setUserName('Usuario');
    navigate("/login");

  };

  // ======================
  // SEND MESSAGE
  // ======================
  const sendMessage = (contactId, text) => {
    const hora = formatTime(new Date());

    const newMessage = {
      id: Date.now(),
      text,
      author: userName,
      time: hora,
      status: 'sent'
    };

    // 1) Agrega el mensaje del usuario (blindado)
    setMessages(prev => {
      const prevObj = prev && typeof prev === 'object' ? prev : {};
      const currentChat = Array.isArray(prevObj[contactId]) ? prevObj[contactId] : [];

      return {
        ...prevObj,
        [contactId]: [...currentChat, newMessage]
      };
    });

    // typing animation
    setIsTyping(contactId);

    setTimeout(() => {
      const contact = contacts.find(c => c.PhoneNumber === contactId);

      if (contact) {
        const reply = {
          id: Date.now() + 1,
          text: getBotResponse(userName, text),
          author: contact.name,
          time: formatTime(new Date()),
          status: 'read'
        };

        // 2) Marca mensajes del usuario como "read" y agrega reply (blindado)
        setMessages(prev => {
          const prevObj = prev && typeof prev === 'object' ? prev : {};
          const chatActual = Array.isArray(prevObj[contactId]) ? prevObj[contactId] : [];

          const chatActualizado = chatActual.map(m =>
            m.author === userName
              ? { ...m, status: 'read' }
              : m
          );

          return {
            ...prevObj,
            [contactId]: [...chatActualizado, reply]
          };
        });

        setIsTyping(null);
      } else {
        // si no encuentra el contacto, igual saca el typing
        setIsTyping(null);
      }
    }, 2000);
  };

  return (
    <ChatContext.Provider value={{
      contacts,
      messages,
      sendMessage,
      userName,
      setUserName,
      isTyping,
      logout,
      openStatus,
      closeStatus,
      activeStatus
    }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
