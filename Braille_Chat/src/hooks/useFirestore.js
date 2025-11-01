// src/hooks/useFirestore.js
import { doc, setDoc, collection, query, where, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export const useFirestore = () => {
  const updateUserPresence = async (userId, displayName) => {
    try {
      const userRef = doc(db, 'users', userId);
      await setDoc(userRef, {
        userId,
        displayName: displayName || `User ${userId.substring(0, 6)}`,
        online: true,
        lastSeen: serverTimestamp(),
      }, { merge: true });
      console.log('Presence updated:', userId, displayName);
    } catch (error) {
      console.error('Error updating user presence:', error);
    }
  };

  const setUserOffline = async (userId) => {
    try {
      const userRef = doc(db, 'users', userId);
      await setDoc(userRef, {
        online: false,
        lastSeen: serverTimestamp(),
      }, { merge: true });
      console.log('User set offline:', userId);
    } catch (error) {
      console.error('Error setting user offline:', error);
    }
  };

  const listenToOnlineUsers = (userId, callback) => {
    try {
      const usersRef = collection(db, 'users');
      const q = query(usersRef, where('online', '==', true));

      console.log('Setting up listener for user:', userId);

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const users = [];
        snapshot.forEach((doc) => {
          const data = doc.data();
          console.log('Found user:', data);
          
          // Filter out current user
          if (data.userId !== userId) {
            users.push(data);
          }
        });
        
        console.log('Filtered online users (excluding self):', users);
        callback(users);
      }, (error) => {
        console.error('Firestore listener error:', error);
      });

      return unsubscribe;
    } catch (error) {
      console.error('Error setting up listener:', error);
      return () => {};
    }
  };

  return { updateUserPresence, setUserOffline, listenToOnlineUsers };
};
