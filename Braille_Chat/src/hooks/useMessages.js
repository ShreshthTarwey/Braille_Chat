// src/hooks/useMessages.js
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

export const useMessages = () => {
  const sendMessage = async (chatRoomId, senderId, senderName, messageText) => {
    try {
      const messagesRef = collection(db, 'chats', chatRoomId, 'messages');
      await addDoc(messagesRef, {
        senderId,
        senderName,
        text: messageText,
        timestamp: serverTimestamp(),
      });
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const listenToMessages = (chatRoomId, callback) => {
    const messagesRef = collection(db, 'chats', chatRoomId, 'messages');
    const q = query(messagesRef, orderBy('timestamp', 'asc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const messages = [];
      snapshot.forEach((doc) => {
        messages.push({ id: doc.id, ...doc.data() });
      });
      callback(messages);
    });

    return unsubscribe;
  };

  const getOtherUserName = async (userId) => {
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      return userDoc.exists() ? userDoc.data().displayName : `User ${userId.substring(0, 6)}`;
    } catch (error) {
      console.error('Error getting user name:', error);
      return `User ${userId.substring(0, 6)}`;
    }
  };

  return { sendMessage, listenToMessages, getOtherUserName };
};
