// // // src/components/Lobby.jsx
// // import { useEffect, useState } from 'react';
// // import { useAuth } from '../hooks/useAuth';
// // import { useFirestore } from '../hooks/useFirestore';
// // import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// // import { db } from '../lib/firebase';

// // export default function Lobby({ onStartChat }) {
// //   const { currentUser } = useAuth();
// //   const { listenToOnlineUsers } = useFirestore();
// //   const [displayName, setDisplayName] = useState('');
// //   const [onlineUsers, setOnlineUsers] = useState([]);
// //   const [inputName, setInputName] = useState('');

// //   // Update user presence when component mounts
// //   useEffect(() => {
// //     if (!currentUser) return;

// //     console.log('Current user:', currentUser.uid);

// //     // Set initial presence
// //     const updatePresence = async () => {
// //       const userRef = doc(db, 'users', currentUser.uid);
// //       const nameToSet = displayName || `User ${currentUser.uid.substring(0, 6)}`;
      
// //       try {
// //         await setDoc(userRef, {
// //           userId: currentUser.uid,
// //           displayName: nameToSet,
// //           online: true,
// //           lastSeen: serverTimestamp(),
// //         }, { merge: true });
        
// //         console.log('User presence set in Firestore:', currentUser.uid, nameToSet);
// //       } catch (error) {
// //         console.error('Error setting presence:', error);
// //       }
// //     };

// //     updatePresence();

// //     // Small delay to ensure Firestore has written the data before listening
// //     const timer = setTimeout(() => {
// //       console.log('Setting up listener for online users...');
      
// //       // Listen to online users
// //       const unsubscribe = listenToOnlineUsers(currentUser.uid, (users) => {
// //         console.log('Received users from listener:', users);
// //         setOnlineUsers(users);
// //       });

// //       return () => {
// //         unsubscribe();
// //       };
// //     }, 500);

// //     // Cleanup on unmount
// //     return () => {
// //       clearTimeout(timer);
// //       // Set user offline
// //       const setOffline = async () => {
// //         const userRef = doc(db, 'users', currentUser.uid);
// //         try {
// //           await setDoc(userRef, {
// //             online: false,
// //             lastSeen: serverTimestamp(),
// //           }, { merge: true });
// //           console.log('User set offline:', currentUser.uid);
// //         } catch (error) {
// //           console.error('Error setting offline:', error);
// //         }
// //       };
// //       setOffline();
// //     };
// //   }, [currentUser, displayName]);

// //   const handleUpdateName = async () => {
// //     if (!inputName.trim()) {
// //       alert('Please enter a name');
// //       return;
// //     }
    
// //     setDisplayName(inputName);
    
// //     // Update in Firestore
// //     const userRef = doc(db, 'users', currentUser.uid);
// //     try {
// //       await setDoc(userRef, {
// //         displayName: inputName,
// //         online: true,
// //         lastSeen: serverTimestamp(),
// //       }, { merge: true });

// //       console.log('Name updated to:', inputName);
// //     } catch (error) {
// //       console.error('Error updating name:', error);
// //     }
// //   };

// //   const handleStartChat = (otherUserId) => {
// //     if (!currentUser) return;
// //     // Create chatRoomId by sorting userIds
// //     const chatRoomId = [currentUser.uid, otherUserId].sort().join('_');
// //     console.log('Starting chat with room ID:', chatRoomId);
// //     onStartChat(chatRoomId, otherUserId);
// //   };

// //   return (
// //     <div style={{
// //       minHeight: '100vh',
// //       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
// //       padding: '20px',
// //       fontFamily: 'Arial, sans-serif'
// //     }}>
// //       <div style={{
// //         maxWidth: '800px',
// //         margin: '0 auto',
// //         background: 'white',
// //         borderRadius: '12px',
// //         padding: '30px',
// //         boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
// //       }}>
// //         {/* Header */}
// //         <h1 style={{ textAlign: 'center', color: '#333', marginBottom: '10px' }}>
// //           🎤 Braille Chat Lobby
// //         </h1>
// //         <p style={{ textAlign: 'center', color: '#666', marginBottom: '30px' }}>
// //           Your ID: <code style={{ background: '#f0f0f0', padding: '5px 10px', borderRadius: '4px' }}>
// //             {currentUser?.uid.substring(0, 10)}...
// //           </code>
// //         </p>

// //         {/* Display Name Input */}
// //         <div style={{ marginBottom: '30px' }}>
// //           <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
// //             Your Display Name
// //           </label>
// //           <div style={{ display: 'flex', gap: '10px' }}>
// //             <input
// //               type="text"
// //               value={inputName}
// //               onChange={(e) => setInputName(e.target.value)}
// //               onKeyPress={(e) => e.key === 'Enter' && handleUpdateName()}
// //               placeholder="Enter your name..."
// //               style={{
// //                 flex: 1,
// //                 padding: '12px',
// //                 border: '2px solid #ddd',
// //                 borderRadius: '6px',
// //                 fontSize: '16px',
// //                 fontFamily: 'Arial, sans-serif'
// //               }}
// //             />
// //             <button
// //               onClick={handleUpdateName}
// //               style={{
// //                 padding: '12px 24px',
// //                 background: '#667eea',
// //                 color: 'white',
// //                 border: 'none',
// //                 borderRadius: '6px',
// //                 fontWeight: 'bold',
// //                 cursor: 'pointer',
// //                 fontSize: '16px',
// //                 transition: 'background 0.3s'
// //               }}
// //               onMouseOver={(e) => e.target.style.background = '#5568d3'}
// //               onMouseOut={(e) => e.target.style.background = '#667eea'}
// //             >
// //               Update
// //             </button>
// //           </div>
// //           {displayName && (
// //             <p style={{ marginTop: '8px', color: '#667eea', fontWeight: 'bold' }}>
// //               ✅ Name set to: {displayName}
// //             </p>
// //           )}
// //         </div>

// //         {/* Online Users List */}
// //         <div>
// //           <h2 style={{ color: '#333', marginBottom: '15px' }}>
// //             👥 Online Users ({onlineUsers.length})
// //           </h2>

// //           {onlineUsers.length === 0 ? (
// //             <p style={{
// //               textAlign: 'center',
// //               color: '#999',
// //               padding: '40px 20px',
// //               background: '#f9f9f9',
// //               borderRadius: '8px',
// //               fontStyle: 'italic'
// //             }}>
// //               No other users online. Open another tab or window to test! 👋
// //             </p>
// //           ) : (
// //             <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
// //               {onlineUsers.map((user) => (
// //                 <div
// //                   key={user.userId}
// //                   style={{
// //                     display: 'flex',
// //                     alignItems: 'center',
// //                     justifyContent: 'space-between',
// //                     padding: '15px',
// //                     background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
// //                     border: '2px solid #667eea',
// //                     borderRadius: '8px',
// //                     transition: 'all 0.3s'
// //                   }}
// //                   onMouseOver={(e) => {
// //                     e.currentTarget.style.background = 'linear-gradient(135deg, #667eea25 0%, #764ba225 100%)';
// //                     e.currentTarget.style.transform = 'translateX(5px)';
// //                   }}
// //                   onMouseOut={(e) => {
// //                     e.currentTarget.style.background = 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)';
// //                     e.currentTarget.style.transform = 'translateX(0)';
// //                   }}
// //                 >
// //                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
// //                     <div style={{
// //                       width: '12px',
// //                       height: '12px',
// //                       background: '#4ade80',
// //                       borderRadius: '50%',
// //                       animation: 'pulse 2s infinite'
// //                     }}></div>
// //                     <span style={{ fontSize: '16px', fontWeight: '500', color: '#333' }}>
// //                       {user.displayName}
// //                     </span>
// //                   </div>
// //                   <button
// //                     onClick={() => handleStartChat(user.userId)}
// //                     style={{
// //                       padding: '8px 16px',
// //                       background: '#764ba2',
// //                       color: 'white',
// //                       border: 'none',
// //                       borderRadius: '6px',
// //                       fontWeight: 'bold',
// //                       cursor: 'pointer',
// //                       fontSize: '14px',
// //                       transition: 'background 0.3s'
// //                     }}
// //                     onMouseOver={(e) => e.target.style.background = '#6a3d8a'}
// //                     onMouseOut={(e) => e.target.style.background = '#764ba2'}
// //                   >
// //                     Start Chat →
// //                   </button>
// //                 </div>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       {/* Pulse animation CSS */}
// //       <style>{`
// //         @keyframes pulse {
// //           0%, 100% { opacity: 1; }
// //           50% { opacity: 0.5; }
// //         }
// //       `}</style>
// //     </div>
// //   );
// // }

// // src/components/Lobby.jsx
// import { useEffect, useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { useFirestore } from '../hooks/useFirestore';
// import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// import { db } from '../lib/firebase';

// export default function Lobby({ onStartChat }) {
//   const { currentUser } = useAuth();
//   const { listenToOnlineUsers } = useFirestore();
//   const [displayName, setDisplayName] = useState('');
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [inputName, setInputName] = useState('');

//   useEffect(() => {
//     if (!currentUser) return;

//     const updatePresence = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
//       const nameToSet = displayName || `User ${currentUser.uid.substring(0, 6)}`;
      
//       try {
//         await setDoc(userRef, {
//           userId: currentUser.uid,
//           displayName: nameToSet,
//           online: true,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       } catch (error) {
//         console.error('Error setting presence:', error);
//       }
//     };

//     updatePresence();

//     const timer = setTimeout(() => {
//       const unsubscribe = listenToOnlineUsers(currentUser.uid, (users) => {
//         setOnlineUsers(users);
//       });

//       return () => {
//         unsubscribe();
//       };
//     }, 500);

//     return () => {
//       clearTimeout(timer);
//       const setOffline = async () => {
//         const userRef = doc(db, 'users', currentUser.uid);
//         try {
//           await setDoc(userRef, {
//             online: false,
//             lastSeen: serverTimestamp(),
//           }, { merge: true });
//         } catch (error) {
//           console.error('Error setting offline:', error);
//         }
//       };
//       setOffline();
//     };
//   }, [currentUser, displayName]);

//   const handleUpdateName = async () => {
//     if (!inputName.trim()) {
//       alert('Please enter a name');
//       return;
//     }
    
//     setDisplayName(inputName);
    
//     const userRef = doc(db, 'users', currentUser.uid);
//     try {
//       await setDoc(userRef, {
//         displayName: inputName,
//         online: true,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//     } catch (error) {
//       console.error('Error updating name:', error);
//     }
//   };

//   const handleStartChat = (otherUserId) => {
//     if (!currentUser) return;
//     const chatRoomId = [currentUser.uid, otherUserId].sort().join('_');
//     onStartChat(chatRoomId, otherUserId);
//   };

//   return (
//     <div style={{
//       width: '100%',
//       height: '100vh',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       display: 'flex',
//       padding: '20px',
//       gap: '20px',
//       fontFamily: 'Arial, sans-serif',
//       overflow: 'hidden'
//     }}>
//       {/* Main Content */}
//       <div style={{
//         flex: 1,
//         display: 'flex',
//         flexDirection: 'column',
//         gap: '20px',
//         minWidth: 0
//       }}>
//         {/* Header Card */}
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '24px',
//           boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
//           flex: 'shrink',
//         }}>
//           <h1 style={{ 
//             fontSize: '32px',
//             fontWeight: 'bold', 
//             color: '#333', 
//             marginBottom: '12px',
//             textAlign: 'center'
//           }}>
//             🎤 Braille Chat
//           </h1>
//           <p style={{ 
//             textAlign: 'center', 
//             color: '#666',
//             fontSize: '14px'
//           }}>
//             Your ID: <code style={{ 
//               background: '#f0f0f0', 
//               padding: '4px 8px', 
//               borderRadius: '4px',
//               fontFamily: 'monospace'
//             }}>
//               {currentUser?.uid.substring(0, 12)}...
//             </code>
//           </p>
//         </div>

//         {/* Display Name Section */}
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '24px',
//           boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
//           flex: 'shrink'
//         }}>
//           <label style={{ 
//             display: 'block', 
//             fontWeight: 'bold', 
//             marginBottom: '12px', 
//             color: '#333',
//             fontSize: '16px'
//           }}>
//             Your Display Name
//           </label>
//           <div style={{ display: 'flex', gap: '12px' }}>
//             <input
//               type="text"
//               value={inputName}
//               onChange={(e) => setInputName(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && handleUpdateName()}
//               placeholder="Enter your name..."
//               style={{
//                 flex: 1,
//                 padding: '12px',
//                 border: '2px solid #ddd',
//                 borderRadius: '8px',
//                 fontSize: '16px',
//                 fontFamily: 'Arial, sans-serif'
//               }}
//             />
//             <button
//               onClick={handleUpdateName}
//               style={{
//                 padding: '12px 28px',
//                 background: '#667eea',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 fontSize: '16px',
//                 transition: 'all 0.3s',
//                 whiteSpace: 'nowrap'
//               }}
//               onMouseOver={(e) => e.target.style.background = '#5568d3'}
//               onMouseOut={(e) => e.target.style.background = '#667eea'}
//             >
//               Update
//             </button>
//           </div>
//           {displayName && (
//             <p style={{ marginTop: '12px', color: '#667eea', fontWeight: 'bold', fontSize: '14px' }}>
//               ✅ Name set to: {displayName}
//             </p>
//           )}
//         </div>

//         {/* Online Users Section */}
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '24px',
//           boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
//           flex: 1,
//           display: 'flex',
//           flexDirection: 'column',
//           minHeight: 0,
//           overflow: 'hidden'
//         }}>
//           <h2 style={{ color: '#333', marginBottom: '16px', fontSize: '20px' }}>
//             👥 Online Users ({onlineUsers.length})
//           </h2>

//           <div style={{
//             flex: 1,
//             overflowY: 'auto',
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '12px',
//             paddingRight: '8px'
//           }}>
//             {onlineUsers.length === 0 ? (
//               <p style={{
//                 textAlign: 'center',
//                 color: '#999',
//                 padding: '40px 20px',
//                 background: '#f9f9f9',
//                 borderRadius: '8px',
//                 fontStyle: 'italic'
//               }}>
//                 No other users online. Open another tab or window to test! 👋
//               </p>
//             ) : (
//               onlineUsers.map((user) => (
//                 <button
//                   key={user.userId}
//                   onClick={() => handleStartChat(user.userId)}
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     padding: '16px',
//                     background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
//                     border: '2px solid #667eea',
//                     borderRadius: '10px',
//                     cursor: 'pointer',
//                     transition: 'all 0.3s',
//                     fontSize: '16px',
//                     fontFamily: 'Arial, sans-serif'
//                   }}
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.background = 'linear-gradient(135deg, #667eea25 0%, #764ba225 100%)';
//                     e.currentTarget.style.transform = 'translateX(8px)';
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.background = 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)';
//                     e.currentTarget.style.transform = 'translateX(0)';
//                   }}
//                 >
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                     <div style={{
//                       width: '12px',
//                       height: '12px',
//                       background: '#4ade80',
//                       borderRadius: '50%',
//                       animation: 'pulse 2s infinite'
//                     }}></div>
//                     <span style={{ fontWeight: '500', color: '#333' }}>
//                       {user.displayName}
//                     </span>
//                   </div>
//                   <span style={{ color: '#667eea', fontWeight: 'bold' }}>
//                     Start Chat →
//                   </span>
//                 </button>
//               ))
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Pulse animation CSS */}
//       <style>{`
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.5; }
//         }
        
//         /* Scrollbar styling */
//         div::-webkit-scrollbar {
//           width: 8px;
//         }
//         div::-webkit-scrollbar-track {
//           background: #f1f1f1;
//           borderRadius: 10px;
//         }
//         div::-webkit-scrollbar-thumb {
//           background: #667eea;
//           borderRadius: 10px;
//         }
//         div::-webkit-scrollbar-thumb:hover {
//           background: #5568d3;
//         }
//       `}</style>
//     </div>
//   );
// }


// // src/components/Lobby.jsx
// import { useEffect, useState } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { useFirestore } from '../hooks/useFirestore';
// import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// import { db } from '../lib/firebase';

// export default function Lobby({ onStartChat }) {
//   const { currentUser } = useAuth();
//   const { listenToOnlineUsers } = useFirestore();
//   const [displayName, setDisplayName] = useState('');
//   const [onlineUsers, setOnlineUsers] = useState([]);
//   const [inputName, setInputName] = useState('');

//   useEffect(() => {
//     if (!currentUser) return;

//     const updatePresence = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
//       const nameToSet = displayName || `User ${currentUser.uid.substring(0, 6)}`;
      
//       try {
//         await setDoc(userRef, {
//           userId: currentUser.uid,
//           displayName: nameToSet,
//           online: true,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       } catch (error) {
//         console.error('Error setting presence:', error);
//       }
//     };

//     updatePresence();

//     const timer = setTimeout(() => {
//       const unsubscribe = listenToOnlineUsers(currentUser.uid, (users) => {
//         setOnlineUsers(users);
//       });

//       return () => {
//         unsubscribe();
//       };
//     }, 500);

//     // Handle visibility change (tab hidden/shown)
//     const handleVisibilityChange = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
      
//       if (document.hidden) {
//         // Tab is hidden - set offline
//         console.log('Tab hidden - setting user offline');
//         await setDoc(userRef, {
//           online: false,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       } else {
//         // Tab is visible - set online
//         console.log('Tab visible - setting user online');
//         await setDoc(userRef, {
//           online: true,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       }
//     };

//     // Handle page unload
//     const handleBeforeUnload = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
//       await setDoc(userRef, {
//         online: false,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//     };

//     document.addEventListener('visibilitychange', handleVisibilityChange);
//     window.addEventListener('beforeunload', handleBeforeUnload);

//     // Cleanup on unmount
//     return () => {
//       clearTimeout(timer);
//       document.removeEventListener('visibilitychange', handleVisibilityChange);
//       window.removeEventListener('beforeunload', handleBeforeUnload);
      
//       // Set user offline when component unmounts
//       const setOffline = async () => {
//         const userRef = doc(db, 'users', currentUser.uid);
//         try {
//           await setDoc(userRef, {
//             online: false,
//             lastSeen: serverTimestamp(),
//           }, { merge: true });
//           console.log('User set offline on unmount');
//         } catch (error) {
//           console.error('Error setting offline:', error);
//         }
//       };
//       setOffline();
//     };
//   }, [currentUser, displayName]);

//   const handleUpdateName = async () => {
//     if (!inputName.trim()) {
//       alert('Please enter a name');
//       return;
//     }
    
//     setDisplayName(inputName);
    
//     const userRef = doc(db, 'users', currentUser.uid);
//     try {
//       await setDoc(userRef, {
//         displayName: inputName,
//         online: true,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//     } catch (error) {
//       console.error('Error updating name:', error);
//     }
//   };

//   const handleStartChat = (otherUserId) => {
//     if (!currentUser) return;
//     const chatRoomId = [currentUser.uid, otherUserId].sort().join('_');
//     onStartChat(chatRoomId, otherUserId);
//   };

//   return (
//     <div style={{
//       width: '100%',
//       height: '100vh',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       display: 'flex',
//       padding: '20px',
//       gap: '20px',
//       fontFamily: 'Arial, sans-serif',
//       overflow: 'hidden'
//     }}>
//       {/* Main Content */}
//       <div style={{
//         flex: 1,
//         display: 'flex',
//         flexDirection: 'column',
//         gap: '20px',
//         minWidth: 0
//       }}>
//         {/* Header Card */}
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '24px',
//           boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
//           flex: 'shrink',
//         }}>
//           <h1 style={{ 
//             fontSize: '32px',
//             fontWeight: 'bold', 
//             color: '#333', 
//             marginBottom: '12px',
//             textAlign: 'center'
//           }}>
//             🎤 Braille Chat
//           </h1>
//           <p style={{ 
//             textAlign: 'center', 
//             color: '#666',
//             fontSize: '14px'
//           }}>
//             Your ID: <code style={{ 
//               background: '#f0f0f0', 
//               padding: '4px 8px', 
//               borderRadius: '4px',
//               fontFamily: 'monospace'
//             }}>
//               {currentUser?.uid.substring(0, 12)}...
//             </code>
//           </p>
//         </div>

//         {/* Display Name Section */}
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '24px',
//           boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
//           flex: 'shrink'
//         }}>
//           <label style={{ 
//             display: 'block', 
//             fontWeight: 'bold', 
//             marginBottom: '12px', 
//             color: '#333',
//             fontSize: '16px'
//           }}>
//             Your Display Name
//           </label>
//           <div style={{ display: 'flex', gap: '12px' }}>
//             <input
//               type="text"
//               value={inputName}
//               onChange={(e) => setInputName(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && handleUpdateName()}
//               placeholder="Enter your name..."
//               style={{
//                 flex: 1,
//                 padding: '12px',
//                 border: '2px solid #ddd',
//                 borderRadius: '8px',
//                 fontSize: '16px',
//                 fontFamily: 'Arial, sans-serif'
//               }}
//             />
//             <button
//               onClick={handleUpdateName}
//               style={{
//                 padding: '12px 28px',
//                 background: '#667eea',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 fontSize: '16px',
//                 transition: 'all 0.3s',
//                 whiteSpace: 'nowrap'
//               }}
//               onMouseOver={(e) => e.target.style.background = '#5568d3'}
//               onMouseOut={(e) => e.target.style.background = '#667eea'}
//             >
//               Update
//             </button>
//           </div>
//           {displayName && (
//             <p style={{ marginTop: '12px', color: '#667eea', fontWeight: 'bold', fontSize: '14px' }}>
//               ✅ Name set to: {displayName}
//             </p>
//           )}
//         </div>

//         {/* Online Users Section */}
//         <div style={{
//           background: 'white',
//           borderRadius: '16px',
//           padding: '24px',
//           boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
//           flex: 1,
//           display: 'flex',
//           flexDirection: 'column',
//           minHeight: 0,
//           overflow: 'hidden'
//         }}>
//           <h2 style={{ color: '#333', marginBottom: '16px', fontSize: '20px' }}>
//             👥 Online Users ({onlineUsers.length})
//           </h2>

//           <div style={{
//             flex: 1,
//             overflowY: 'auto',
//             display: 'flex',
//             flexDirection: 'column',
//             gap: '12px',
//             paddingRight: '8px'
//           }}>
//             {onlineUsers.length === 0 ? (
//               <p style={{
//                 textAlign: 'center',
//                 color: '#999',
//                 padding: '40px 20px',
//                 background: '#f9f9f9',
//                 borderRadius: '8px',
//                 fontStyle: 'italic'
//               }}>
//                 No other users online. Open another tab or window to test! 👋
//               </p>
//             ) : (
//               onlineUsers.map((user) => (
//                 <button
//                   key={user.userId}
//                   onClick={() => handleStartChat(user.userId)}
//                   style={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     padding: '16px',
//                     background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
//                     border: '2px solid #667eea',
//                     borderRadius: '10px',
//                     cursor: 'pointer',
//                     transition: 'all 0.3s',
//                     fontSize: '16px',
//                     fontFamily: 'Arial, sans-serif'
//                   }}
//                   onMouseOver={(e) => {
//                     e.currentTarget.style.background = 'linear-gradient(135deg, #667eea25 0%, #764ba225 100%)';
//                     e.currentTarget.style.transform = 'translateX(8px)';
//                   }}
//                   onMouseOut={(e) => {
//                     e.currentTarget.style.background = 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)';
//                     e.currentTarget.style.transform = 'translateX(0)';
//                   }}
//                 >
//                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
//                     <div style={{
//                       width: '12px',
//                       height: '12px',
//                       background: '#4ade80',
//                       borderRadius: '50%',
//                       animation: 'pulse 2s infinite'
//                     }}></div>
//                     <span style={{ fontWeight: '500', color: '#333' }}>
//                       {user.displayName}
//                     </span>
//                   </div>
//                   <span style={{ color: '#667eea', fontWeight: 'bold' }}>
//                     Start Chat →
//                   </span>
//                 </button>
//               ))
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Pulse animation CSS */}
//       <style>{`
//         @keyframes pulse {
//           0%, 100% { opacity: 1; }
//           50% { opacity: 0.5; }
//         }
        
//         div::-webkit-scrollbar {
//           width: 8px;
//         }
//         div::-webkit-scrollbar-track {
//           background: #f1f1f1;
//           borderRadius: 10px;
//         }
//         div::-webkit-scrollbar-thumb {
//           background: #667eea;
//           borderRadius: 10px;
//         }
//         div::-webkit-scrollbar-thumb:hover {
//           background: #5568d3;
//         }
//       `}</style>
//     </div>
//   );
// }

// src/components/Lobby.jsx
import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useFirestore } from '../hooks/useFirestore';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function Lobby({ onStartChat }) {
  const { currentUser } = useAuth();
  const { listenToOnlineUsers } = useFirestore();
  const [displayName, setDisplayName] = useState('');
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [inputName, setInputName] = useState('');

  useEffect(() => {
    if (!currentUser) return;

    const updatePresence = async () => {
      const userRef = doc(db, 'users', currentUser.uid);
      const nameToSet = displayName || `User ${currentUser.uid.substring(0, 6)}`;
      
      try {
        await setDoc(userRef, {
          userId: currentUser.uid,
          displayName: nameToSet,
          online: true,
          lastSeen: serverTimestamp(),
        }, { merge: true });
        console.log('Lobby: User presence set');
      } catch (error) {
        console.error('Error setting presence:', error);
      }
    };

    updatePresence();

    const timer = setTimeout(() => {
      const unsubscribe = listenToOnlineUsers(currentUser.uid, (users) => {
        setOnlineUsers(users);
      });

      return () => {
        unsubscribe();
      };
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [currentUser, displayName]);

  const handleUpdateName = async () => {
    if (!inputName.trim()) {
      alert('Please enter a name');
      return;
    }
    
    setDisplayName(inputName);
    
    const userRef = doc(db, 'users', currentUser.uid);
    try {
      await setDoc(userRef, {
        displayName: inputName,
        online: true,
        lastSeen: serverTimestamp(),
      }, { merge: true });
      console.log('Name updated:', inputName);
    } catch (error) {
      console.error('Error updating name:', error);
    }
  };

  const handleStartChat = (otherUserId) => {
    if (!currentUser) return;
    const chatRoomId = [currentUser.uid, otherUserId].sort().join('_');
    onStartChat(chatRoomId, otherUserId);
  };

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      padding: '20px',
      gap: '20px',
      fontFamily: 'Arial, sans-serif',
      overflow: 'hidden'
    }}>
      {/* Main Content */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '20px',
        minWidth: 0
      }}>
        {/* Header Card */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          flex: 'shrink',
        }}>
          <h1 style={{ 
            fontSize: '32px',
            fontWeight: 'bold', 
            color: '#333', 
            marginBottom: '12px',
            textAlign: 'center'
          }}>
            🎤 Braille Chat
          </h1>
          <p style={{ 
            textAlign: 'center', 
            color: '#666',
            fontSize: '14px'
          }}>
            Your ID: <code style={{ 
              background: '#f0f0f0', 
              padding: '4px 8px', 
              borderRadius: '4px',
              fontFamily: 'monospace'
            }}>
              {currentUser?.uid.substring(0, 12)}...
            </code>
          </p>
        </div>

        {/* Display Name Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          flex: 'shrink'
        }}>
          <label style={{ 
            display: 'block', 
            fontWeight: 'bold', 
            marginBottom: '12px', 
            color: '#333',
            fontSize: '16px'
          }}>
            Your Display Name
          </label>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input
              type="text"
              value={inputName}
              onChange={(e) => setInputName(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleUpdateName()}
              placeholder="Enter your name..."
              style={{
                flex: 1,
                padding: '12px',
                border: '2px solid #ddd',
                borderRadius: '8px',
                fontSize: '16px',
                fontFamily: 'Arial, sans-serif'
              }}
            />
            <button
              onClick={handleUpdateName}
              style={{
                padding: '12px 28px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '16px',
                transition: 'all 0.3s',
                whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => e.target.style.background = '#5568d3'}
              onMouseOut={(e) => e.target.style.background = '#667eea'}
            >
              Update
            </button>
          </div>
          {displayName && (
            <p style={{ marginTop: '12px', color: '#667eea', fontWeight: 'bold', fontSize: '14px' }}>
              ✅ Name set to: {displayName}
            </p>
          )}
        </div>

        {/* Online Users Section */}
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '24px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          overflow: 'hidden'
        }}>
          <h2 style={{ color: '#333', marginBottom: '16px', fontSize: '20px' }}>
            👥 Online Users ({onlineUsers.length})
          </h2>

          <div style={{
            flex: 1,
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            paddingRight: '8px'
          }}>
            {onlineUsers.length === 0 ? (
              <p style={{
                textAlign: 'center',
                color: '#999',
                padding: '40px 20px',
                background: '#f9f9f9',
                borderRadius: '8px',
                fontStyle: 'italic'
              }}>
                No other users online. Open another tab or window to test! 👋
              </p>
            ) : (
              onlineUsers.map((user) => (
                <button
                  key={user.userId}
                  onClick={() => handleStartChat(user.userId)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '16px',
                    background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                    border: '2px solid #667eea',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    fontSize: '16px',
                    fontFamily: 'Arial, sans-serif'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, #667eea25 0%, #764ba225 100%)';
                    e.currentTarget.style.transform = 'translateX(8px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '12px',
                      height: '12px',
                      background: '#4ade80',
                      borderRadius: '50%',
                      animation: 'pulse 2s infinite'
                    }}></div>
                    <span style={{ fontWeight: '500', color: '#333' }}>
                      {user.displayName}
                    </span>
                  </div>
                  <span style={{ color: '#667eea', fontWeight: 'bold' }}>
                    Start Chat →
                  </span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Pulse animation CSS */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        
        div::-webkit-scrollbar {
          width: 8px;
        }
        div::-webkit-scrollbar-track {
          background: #f1f1f1;
          borderRadius: 10px;
        }
        div::-webkit-scrollbar-thumb {
          background: #667eea;
          borderRadius: 10px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: #5568d3;
        }
      `}</style>
    </div>
  );
}
