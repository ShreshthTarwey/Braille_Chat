// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from 'react';
import { auth, db } from '../lib/firebase';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Sign out first to ensure fresh session
    auth.signOut().catch(() => {});

    const timer = setTimeout(async () => {
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (user) {
          setCurrentUser(user);
          console.log('User authenticated:', user.uid);
        } else {
          try {
            const result = await signInAnonymously(auth);
            console.log('New anonymous user:', result.user.uid);
            setCurrentUser(result.user);
          } catch (error) {
            console.error('Auth error:', error);
          }
        }
        setLoading(false);
      });

      return () => unsubscribe();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Handle page unload - set user offline
  useEffect(() => {
    if (!currentUser) return;

    const handleBeforeUnload = async () => {
      const userRef = doc(db, 'users', currentUser.uid);
      try {
        await setDoc(userRef, {
          online: false,
          lastSeen: serverTimestamp(),
        }, { merge: true });
        console.log('User offline on page unload');
      } catch (error) {
        console.error('Error:', error);
      }
    };

    // Handle visibility change
    const handleVisibilityChange = async () => {
      const userRef = doc(db, 'users', currentUser.uid);
      
      if (document.hidden) {
        console.log('Page hidden - setting offline');
        await setDoc(userRef, {
          online: false,
          lastSeen: serverTimestamp(),
        }, { merge: true });
      } else {
        console.log('Page visible - setting online');
        await setDoc(userRef, {
          online: true,
          lastSeen: serverTimestamp(),
        }, { merge: true });
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [currentUser]);

  // Auto-cleanup stale users (30 minutes of inactivity)
  useEffect(() => {
    if (!currentUser) return;

    const inactivityTimer = setTimeout(() => {
      const userRef = doc(db, 'users', currentUser.uid);
      setDoc(userRef, {
        online: false,
        lastSeen: serverTimestamp(),
      }, { merge: true });
      console.log('User auto-logout due to inactivity');
    }, 30 * 60 * 1000); // 30 minutes

    return () => clearTimeout(inactivityTimer);
  }, [currentUser]);

  return (
    <AuthContext.Provider value={{ currentUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Export the hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
