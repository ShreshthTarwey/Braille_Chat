// // // // src/components/ChatRoom.jsx
// // // import { useEffect, useState, useRef } from 'react';
// // // import { useAuth } from '../hooks/useAuth';
// // // import { useMessages } from '../hooks/useMessages';
// // // import BrailleInput from './BrailleInput';

// // // const speak = (text) => {
// // //   if ('speechSynthesis' in window) {
// // //     speechSynthesis.cancel();
// // //     const utterance = new SpeechSynthesisUtterance(text);
// // //     utterance.rate = 0.9;
// // //     utterance.pitch = 1.2;
// // //     speechSynthesis.speak(utterance);
// // //   }
// // // };

// // // export default function ChatRoom({ chatRoomId, otherUserId, onBack }) {
// // //   const { currentUser } = useAuth();
// // //   const { sendMessage, listenToMessages, getOtherUserName } = useMessages();
// // //   const [messages, setMessages] = useState([]);
// // //   const [otherUserName, setOtherUserName] = useState('');
// // //   const [currentUserName, setCurrentUserName] = useState('');
// // //   const messagesEndRef = useRef(null);
// // //   const lastMessageIdRef = useRef('');

// // //   // Get current user name and other user name
// // //   useEffect(() => {
// // //     if (!currentUser || !otherUserId) return;

// // //     const loadNames = async () => {
// // //       const curName = currentUser.displayName || `User ${currentUser.uid.substring(0, 6)}`;
// // //       setCurrentUserName(curName);

// // //       const otherName = await getOtherUserName(otherUserId);
// // //       setOtherUserName(otherName);
// // //     };

// // //     loadNames();
// // //   }, [currentUser, otherUserId]);

// // //   // Listen to messages
// // //   useEffect(() => {
// // //     if (!chatRoomId) return;

// // //     const unsubscribe = listenToMessages(chatRoomId, (newMessages) => {
// // //       // Check for new messages to read aloud
// // //       if (newMessages.length > 0) {
// // //         const latestMessage = newMessages[newMessages.length - 1];
// // //         if (latestMessage.id !== lastMessageIdRef.current && currentUser) {
// // //           if (latestMessage.senderId === currentUser.uid) {
// // //             // Don't read your own sent messages again (already spoke when sending)
// // //           } else {
// // //             // Read received messages
// // //             speak(`${latestMessage.senderName} says: ${latestMessage.text}`);
// // //           }
// // //           lastMessageIdRef.current = latestMessage.id;
// // //         }
// // //       }

// // //       setMessages(newMessages);
// // //     });

// // //     return () => unsubscribe();
// // //   }, [chatRoomId, currentUser]);

// // //   // Auto-scroll to latest message
// // //   useEffect(() => {
// // //     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
// // //   }, [messages]);

// // //   // Handle sending message
// // //   const handleSendMessage = async (messageText) => {
// // //     if (!currentUser || !messageText.trim()) return;

// // //     // Speak message before sending
// // //     speak(`You sent: ${messageText}`);

// // //     await sendMessage(chatRoomId, currentUser.uid, currentUserName, messageText);
// // //   };

// // //   return (
// // //     <div style={{
// // //       minHeight: '100vh',
// // //       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
// // //       display: 'flex',
// // //       flexDirection: 'column'
// // //     }}>
// // //       {/* Header */}
// // //       <div style={{
// // //         background: 'white',
// // //         padding: '20px',
// // //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
// // //         display: 'flex',
// // //         alignItems: 'center',
// // //         gap: '15px'
// // //       }}>
// // //         <button
// // //           onClick={onBack}
// // //           style={{
// // //             padding: '10px 20px',
// // //             background: '#667eea',
// // //             color: 'white',
// // //             border: 'none',
// // //             borderRadius: '6px',
// // //             cursor: 'pointer',
// // //             fontWeight: 'bold',
// // //             fontSize: '14px',
// // //             transition: 'background 0.3s'
// // //           }}
// // //           onMouseOver={(e) => e.target.style.background = '#5568d3'}
// // //           onMouseOut={(e) => e.target.style.background = '#667eea'}
// // //         >
// // //           ← Back
// // //         </button>
// // //         <div>
// // //           <h1 style={{ margin: 0, color: '#333', fontSize: '24px' }}>
// // //             💬 Chat with {otherUserName}
// // //           </h1>
// // //           <p style={{ margin: '5px 0 0 0', color: '#999', fontSize: '12px' }}>
// // //             You: {currentUserName}
// // //           </p>
// // //         </div>
// // //       </div>

// // //       {/* Messages Area */}
// // //       <div style={{
// // //         flex: 1,
// // //         padding: '20px',
// // //         overflowY: 'auto',
// // //         display: 'flex',
// // //         flexDirection: 'column',
// // //         gap: '12px'
// // //       }}>
// // //         {messages.length === 0 ? (
// // //           <div style={{
// // //             display: 'flex',
// // //             alignItems: 'center',
// // //             justifyContent: 'center',
// // //             height: '100%'
// // //           }}>
// // //             <p style={{ color: 'white', fontSize: '18px', textAlign: 'center', opacity: 0.8 }}>
// // //               👋 Start a conversation!
// // //             </p>
// // //           </div>
// // //         ) : (
// // //           messages.map((message) => {
// // //             const isOwnMessage = message.senderId === currentUser?.uid;
// // //             return (
// // //               <div
// // //                 key={message.id}
// // //                 style={{
// // //                   display: 'flex',
// // //                   justifyContent: isOwnMessage ? 'flex-end' : 'flex-start'
// // //                 }}
// // //               >
// // //                 <div
// // //                   style={{
// // //                     maxWidth: '60%',
// // //                     padding: '12px 16px',
// // //                     borderRadius: '12px',
// // //                     background: isOwnMessage ? '#667eea' : 'white',
// // //                     color: isOwnMessage ? 'white' : '#333',
// // //                     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
// // //                     wordWrap: 'break-word'
// // //                   }}
// // //                 >
// // //                   <p style={{ margin: '0 0 4px 0', fontSize: '12px', opacity: 0.7 }}>
// // //                     {isOwnMessage ? 'You' : message.senderName}
// // //                   </p>
// // //                   <p style={{ margin: 0, fontSize: '16px' }}>
// // //                     {message.text}
// // //                   </p>
// // //                 </div>
// // //               </div>
// // //             );
// // //           })
// // //         )}
// // //         <div ref={messagesEndRef} />
// // //       </div>

// // //       {/* Braille Input Area */}
// // //       <div style={{
// // //         background: 'white',
// // //         borderTop: '2px solid #ddd',
// // //         padding: '20px',
// // //         maxHeight: '400px',
// // //         overflowY: 'auto'
// // //       }}>
// // //         <BrailleInput onSendMessage={handleSendMessage} />
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // src/components/ChatRoom.jsx
// // import { useEffect, useState, useRef } from 'react';
// // import { useAuth } from '../hooks/useAuth';
// // import { useMessages } from '../hooks/useMessages';
// // import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// // import { db } from '../lib/firebase';
// // import BrailleInput from './BrailleInput';

// // const speak = (text) => {
// //   if ('speechSynthesis' in window) {
// //     speechSynthesis.cancel();
// //     const utterance = new SpeechSynthesisUtterance(text);
// //     utterance.rate = 0.9;
// //     utterance.pitch = 1.2;
// //     speechSynthesis.speak(utterance);
// //   }
// // };

// // export default function ChatRoom({ chatRoomId, otherUserId, onBack }) {
// //   const { currentUser } = useAuth();
// //   const { sendMessage, listenToMessages, getOtherUserName } = useMessages();
// //   const [messages, setMessages] = useState([]);
// //   const [otherUserName, setOtherUserName] = useState('');
// //   const [currentUserName, setCurrentUserName] = useState('');
// //   const messagesEndRef = useRef(null);
// //   const lastMessageIdRef = useRef('');

// //   // Get current user name and other user name
// //   useEffect(() => {
// //     if (!currentUser || !otherUserId) return;

// //     const loadNames = async () => {
// //       const curName = currentUser.displayName || `User ${currentUser.uid.substring(0, 6)}`;
// //       setCurrentUserName(curName);

// //       const otherName = await getOtherUserName(otherUserId);
// //       setOtherUserName(otherName);
// //     };

// //     loadNames();
// //   }, [currentUser, otherUserId]);

// //   // Keep user online while in chat room
// //   useEffect(() => {
// //     if (!currentUser) return;

// //     const keepOnline = async () => {
// //       const userRef = doc(db, 'users', currentUser.uid);
// //       await setDoc(userRef, {
// //         online: true,
// //         lastSeen: serverTimestamp(),
// //       }, { merge: true });
// //     };

// //     // Update every 5 seconds to keep online status
// //     keepOnline();
// //     const interval = setInterval(keepOnline, 5000);

// //     return () => clearInterval(interval);
// //   }, [currentUser]);

// //   // Listen to messages
// //   useEffect(() => {
// //     if (!chatRoomId) return;

// //     const unsubscribe = listenToMessages(chatRoomId, (newMessages) => {
// //       // Check for new messages to read aloud
// //       if (newMessages.length > 0) {
// //         const latestMessage = newMessages[newMessages.length - 1];
// //         if (latestMessage.id !== lastMessageIdRef.current && currentUser) {
// //           if (latestMessage.senderId === currentUser.uid) {
// //             // Don't read your own sent messages again (already spoke when sending)
// //           } else {
// //             // Read received messages
// //             speak(`${latestMessage.senderName} says: ${latestMessage.text}`);
// //           }
// //           lastMessageIdRef.current = latestMessage.id;
// //         }
// //       }

// //       setMessages(newMessages);
// //     });

// //     return () => unsubscribe();
// //   }, [chatRoomId, currentUser]);

// //   // Auto-scroll to latest message
// //   useEffect(() => {
// //     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
// //   }, [messages]);

// //   // Handle sending message
// //   const handleSendMessage = async (messageText) => {
// //     if (!currentUser || !messageText.trim()) return;

// //     // Speak message before sending
// //     speak(`You sent: ${messageText}`);

// //     await sendMessage(chatRoomId, currentUser.uid, currentUserName, messageText);
// //   };

// //   const handleBack = async () => {
// //     // Set user offline when leaving chat
// //     if (currentUser) {
// //       const userRef = doc(db, 'users', currentUser.uid);
// //       await setDoc(userRef, {
// //         online: false,
// //         lastSeen: serverTimestamp(),
// //       }, { merge: true });
// //     }
// //     onBack();
// //   };

// //   return (
// //     <div style={{
// //       minHeight: '100vh',
// //       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
// //       display: 'flex',
// //       flexDirection: 'column'
// //     }}>
// //       {/* Header */}
// //       <div style={{
// //         background: 'white',
// //         padding: '20px',
// //         boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
// //         display: 'flex',
// //         alignItems: 'center',
// //         gap: '15px'
// //       }}>
// //         <button
// //           onClick={handleBack}
// //           style={{
// //             padding: '10px 20px',
// //             background: '#667eea',
// //             color: 'white',
// //             border: 'none',
// //             borderRadius: '6px',
// //             cursor: 'pointer',
// //             fontWeight: 'bold',
// //             fontSize: '14px',
// //             transition: 'background 0.3s'
// //           }}
// //           onMouseOver={(e) => e.target.style.background = '#5568d3'}
// //           onMouseOut={(e) => e.target.style.background = '#667eea'}
// //         >
// //           ← Back
// //         </button>
// //         <div>
// //           <h1 style={{ margin: 0, color: '#333', fontSize: '24px' }}>
// //             💬 Chat with {otherUserName}
// //           </h1>
// //           <p style={{ margin: '5px 0 0 0', color: '#999', fontSize: '12px' }}>
// //             You: {currentUserName}
// //           </p>
// //         </div>
// //       </div>

// //       {/* Messages Area */}
// //       <div style={{
// //         flex: 1,
// //         padding: '20px',
// //         overflowY: 'auto',
// //         display: 'flex',
// //         flexDirection: 'column',
// //         gap: '12px'
// //       }}>
// //         {messages.length === 0 ? (
// //           <div style={{
// //             display: 'flex',
// //             alignItems: 'center',
// //             justifyContent: 'center',
// //             height: '100%'
// //           }}>
// //             <p style={{ color: 'white', fontSize: '18px', textAlign: 'center', opacity: 0.8 }}>
// //               👋 Start a conversation!
// //             </p>
// //           </div>
// //         ) : (
// //           messages.map((message) => {
// //             const isOwnMessage = message.senderId === currentUser?.uid;
// //             return (
// //               <div
// //                 key={message.id}
// //                 style={{
// //                   display: 'flex',
// //                   justifyContent: isOwnMessage ? 'flex-end' : 'flex-start'
// //                 }}
// //               >
// //                 <div
// //                   style={{
// //                     maxWidth: '60%',
// //                     padding: '12px 16px',
// //                     borderRadius: '12px',
// //                     background: isOwnMessage ? '#667eea' : 'white',
// //                     color: isOwnMessage ? 'white' : '#333',
// //                     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
// //                     wordWrap: 'break-word'
// //                   }}
// //                 >
// //                   <p style={{ margin: '0 0 4px 0', fontSize: '12px', opacity: 0.7 }}>
// //                     {isOwnMessage ? 'You' : message.senderName}
// //                   </p>
// //                   <p style={{ margin: 0, fontSize: '16px' }}>
// //                     {message.text}
// //                   </p>
// //                 </div>
// //               </div>
// //             );
// //           })
// //         )}
// //         <div ref={messagesEndRef} />
// //       </div>

// //       {/* Braille Input Area */}
// //       <div style={{
// //         background: 'white',
// //         borderTop: '2px solid #ddd',
// //         padding: '20px',
// //         maxHeight: '400px',
// //         overflowY: 'auto'
// //       }}>
// //         <BrailleInput onSendMessage={handleSendMessage} />
// //       </div>
// //     </div>
// //   );
// // }


// // src/components/ChatRoom.jsx
// import { useEffect, useState, useRef } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { useMessages } from '../hooks/useMessages';
// import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
// import { db } from '../lib/firebase';
// import BrailleInput from './BrailleInput';

// const speak = (text) => {
//   if ('speechSynthesis' in window) {
//     speechSynthesis.cancel();
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.rate = 0.9;
//     utterance.pitch = 1.2;
//     speechSynthesis.speak(utterance);
//   }
// };

// export default function ChatRoom({ chatRoomId, otherUserId, onBack }) {
//   const { currentUser } = useAuth();
//   const { sendMessage, listenToMessages, getOtherUserName } = useMessages();
//   const [messages, setMessages] = useState([]);
//   const [otherUserName, setOtherUserName] = useState('');
//   const [currentUserName, setCurrentUserName] = useState('');
//   const messagesEndRef = useRef(null);
//   const lastMessageIdRef = useRef('');

//     useEffect(() => {
//     if (!currentUser) return;

//     const keepOnline = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
//       await setDoc(userRef, {
//         online: true,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//     };

//     keepOnline();
//     const interval = setInterval(keepOnline, 5000);

//     // Handle page visibility
//     const handleVisibilityChange = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
      
//       if (document.hidden) {
//         await setDoc(userRef, {
//           online: false,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       } else {
//         await setDoc(userRef, {
//           online: true,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       }
//     };

//     document.addEventListener('visibilitychange', handleVisibilityChange);

//     return () => {
//       clearInterval(interval);
//       document.removeEventListener('visibilitychange', handleVisibilityChange);
//     };
//   }, [currentUser]);


//   useEffect(() => {
//     if (!chatRoomId) return;

//     const unsubscribe = listenToMessages(chatRoomId, (newMessages) => {
//       if (newMessages.length > 0) {
//         const latestMessage = newMessages[newMessages.length - 1];
//         if (latestMessage.id !== lastMessageIdRef.current && currentUser) {
//           if (latestMessage.senderId !== currentUser.uid) {
//             speak(`${latestMessage.senderName} says: ${latestMessage.text}`);
//           }
//           lastMessageIdRef.current = latestMessage.id;
//         }
//       }

//       setMessages(newMessages);
//     });

//     return () => unsubscribe();
//   }, [chatRoomId, currentUser]);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   const handleSendMessage = async (messageText) => {
//     if (!currentUser || !messageText.trim()) return;

//     speak(`You sent: ${messageText}`);

//     await sendMessage(chatRoomId, currentUser.uid, currentUserName, messageText);
//   };

//   const handleBack = async () => {
//     if (currentUser) {
//       const userRef = doc(db, 'users', currentUser.uid);
//       await setDoc(userRef, {
//         online: false,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//     }
//     onBack();
//   };

//   return (
//     <div style={{
//       width: '100%',
//       height: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       overflow: 'hidden'
//     }}>
//       {/* Header */}
//       <div style={{
//         background: 'white',
//         padding: '16px 24px',
//         boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
//         display: 'flex',
//         alignItems: 'center',
//         gap: '16px',
//         flexShrink: 0
//       }}>
//         <button
//           onClick={handleBack}
//           style={{
//             padding: '10px 16px',
//             background: '#667eea',
//             color: 'white',
//             border: 'none',
//             borderRadius: '8px',
//             cursor: 'pointer',
//             fontWeight: 'bold',
//             fontSize: '14px',
//             transition: 'background 0.3s',
//             whiteSpace: 'nowrap'
//           }}
//           onMouseOver={(e) => e.target.style.background = '#5568d3'}
//           onMouseOut={(e) => e.target.style.background = '#667eea'}
//         >
//           ← Back to Lobby
//         </button>
//         <div style={{ flex: 1 }}>
//           <h1 style={{ margin: 0, color: '#333', fontSize: '24px' }}>
//             💬 {otherUserName}
//           </h1>
//           <p style={{ margin: '4px 0 0 0', color: '#999', fontSize: '12px' }}>
//             You are {currentUserName}
//           </p>
//         </div>
//       </div>

//       {/* Messages Area */}
//       <div style={{
//         flex: 1,
//         padding: '20px 24px',
//         overflowY: 'auto',
//         display: 'flex',
//         flexDirection: 'column',
//         gap: '12px',
//         minHeight: 0
//       }}>
//         {messages.length === 0 ? (
//           <div style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             height: '100%'
//           }}>
//             <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', textAlign: 'center' }}>
//               👋 Start the conversation!
//             </p>
//           </div>
//         ) : (
//           messages.map((message) => {
//             const isOwnMessage = message.senderId === currentUser?.uid;
//             return (
//               <div
//                 key={message.id}
//                 style={{
//                   display: 'flex',
//                   justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
//                   marginBottom: '8px'
//                 }}
//               >
//                 <div
//                   style={{
//                     maxWidth: '70%',
//                     padding: '12px 16px',
//                     borderRadius: '12px',
//                     background: isOwnMessage ? '#667eea' : 'white',
//                     color: isOwnMessage ? 'white' : '#333',
//                     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
//                     wordWrap: 'break-word'
//                   }}
//                 >
//                   <p style={{ margin: '0 0 6px 0', fontSize: '12px', opacity: 0.75, fontWeight: 'bold' }}>
//                     {isOwnMessage ? 'You' : message.senderName}
//                   </p>
//                   <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.4' }}>
//                     {message.text}
//                   </p>
//                 </div>
//               </div>
//             );
//           })
//         )}
//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input Area */}
//       <div style={{
//         background: 'white',
//         borderTop: '2px solid #ddd',
//         padding: '20px 24px',
//         flexShrink: 0,
//         maxHeight: '45vh',
//         overflowY: 'auto'
//       }}>
//         <BrailleInput onSendMessage={handleSendMessage} />
//       </div>

//       <style>{`
//         div::-webkit-scrollbar {
//           width: 8px;
//         }
//         div::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         div::-webkit-scrollbar-thumb {
//           background: rgba(0, 0, 0, 0.2);
//           borderRadius: 10px;
//         }
//         div::-webkit-scrollbar-thumb:hover {
//           background: rgba(0, 0, 0, 0.3);
//         }
//       `}</style>
//     </div>
//   );
// }

// // src/components/ChatRoom.jsx
// import { useEffect, useState, useRef } from 'react';
// import { useAuth } from '../hooks/useAuth';
// import { useMessages } from '../hooks/useMessages';
// import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
// import { db } from '../lib/firebase';
// import BrailleInput from './BrailleInput';

// const speak = (text) => {
//   if ('speechSynthesis' in window) {
//     speechSynthesis.cancel();
//     const utterance = new SpeechSynthesisUtterance(text);
//     utterance.rate = 0.9;
//     utterance.pitch = 1.2;
//     speechSynthesis.speak(utterance);
//   }
// };

// export default function ChatRoom({ chatRoomId, otherUserId, onBack }) {
//   const { currentUser } = useAuth();
//   const { sendMessage, listenToMessages, getOtherUserName } = useMessages();
//   const [messages, setMessages] = useState([]);
//   const [otherUserName, setOtherUserName] = useState('');
//   const [currentUserName, setCurrentUserName] = useState('');
//   const messagesEndRef = useRef(null);
//   const lastMessageIdRef = useRef('');

//   // Get current user name and other user name
//   useEffect(() => {
//     if (!currentUser || !otherUserId) return;

//     const loadNames = async () => {
//       try {
//         // Get current user's display name from Firestore
//         const currentUserDoc = await getDoc(doc(db, 'users', currentUser.uid));
//         const curName = currentUserDoc.exists() 
//           ? currentUserDoc.data().displayName 
//           : `User ${currentUser.uid.substring(0, 6)}`;
//         setCurrentUserName(curName);

//         // Get other user's display name
//         const otherName = await getOtherUserName(otherUserId);
//         setOtherUserName(otherName);
//       } catch (error) {
//         console.error('Error loading names:', error);
//       }
//     };

//     loadNames();
//   }, [currentUser, otherUserId]);

//   // Keep user online while in chat room
//   useEffect(() => {
//     if (!currentUser) return;

//     const keepOnline = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
//       await setDoc(userRef, {
//         online: true,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//     };

//     keepOnline();
//     const interval = setInterval(keepOnline, 5000);

//     // Handle page visibility
//     const handleVisibilityChange = async () => {
//       const userRef = doc(db, 'users', currentUser.uid);
      
//       if (document.hidden) {
//         console.log('Tab hidden - setting offline');
//         await setDoc(userRef, {
//           online: false,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       } else {
//         console.log('Tab visible - setting online');
//         await setDoc(userRef, {
//           online: true,
//           lastSeen: serverTimestamp(),
//         }, { merge: true });
//       }
//     };

//     document.addEventListener('visibilitychange', handleVisibilityChange);

//     return () => {
//       clearInterval(interval);
//       document.removeEventListener('visibilitychange', handleVisibilityChange);
//     };
//   }, [currentUser]);

//   // Listen to messages
//   useEffect(() => {
//     if (!chatRoomId) return;

//     const unsubscribe = listenToMessages(chatRoomId, (newMessages) => {
//       if (newMessages.length > 0) {
//         const latestMessage = newMessages[newMessages.length - 1];
//         if (latestMessage.id !== lastMessageIdRef.current && currentUser) {
//           if (latestMessage.senderId !== currentUser.uid) {
//             speak(`${latestMessage.senderName} says: ${latestMessage.text}`);
//           }
//           lastMessageIdRef.current = latestMessage.id;
//         }
//       }

//       setMessages(newMessages);
//     });

//     return () => unsubscribe();
//   }, [chatRoomId, currentUser]);

//   // Auto-scroll to latest message
//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
//   }, [messages]);

//   // Handle sending message
//   const handleSendMessage = async (messageText) => {
//     if (!currentUser || !messageText.trim()) return;

//     speak(`You sent: ${messageText}`);

//     await sendMessage(chatRoomId, currentUser.uid, currentUserName, messageText);
//   };

//   // Handle back to lobby
//   const handleBack = async () => {
//     if (currentUser) {
//       const userRef = doc(db, 'users', currentUser.uid);
//       await setDoc(userRef, {
//         online: false,
//         lastSeen: serverTimestamp(),
//       }, { merge: true });
//       console.log('User set offline - going back to lobby');
//     }
//     onBack();
//   };

//   return (
//     <div style={{
//       width: '100%',
//       height: '100vh',
//       display: 'flex',
//       flexDirection: 'column',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//       overflow: 'hidden'
//     }}>
//       {/* Header */}
//       <div style={{
//         background: 'white',
//         padding: '16px 24px',
//         boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
//         display: 'flex',
//         alignItems: 'center',
//         gap: '16px',
//         flexShrink: 0
//       }}>
//         <button
//           onClick={handleBack}
//           style={{
//             padding: '10px 16px',
//             background: '#667eea',
//             color: 'white',
//             border: 'none',
//             borderRadius: '8px',
//             cursor: 'pointer',
//             fontWeight: 'bold',
//             fontSize: '14px',
//             transition: 'background 0.3s',
//             whiteSpace: 'nowrap'
//           }}
//           onMouseOver={(e) => e.target.style.background = '#5568d3'}
//           onMouseOut={(e) => e.target.style.background = '#667eea'}
//         >
//           ← Back to Lobby
//         </button>
//         <div style={{ flex: 1 }}>
//           <h1 style={{ margin: 0, color: '#333', fontSize: '24px' }}>
//             💬 {otherUserName || 'Loading...'}
//           </h1>
//           <p style={{ margin: '4px 0 0 0', color: '#999', fontSize: '12px' }}>
//             You are {currentUserName || 'Loading...'}
//           </p>
//         </div>
//       </div>

//       {/* Messages Area */}
//       <div style={{
//         flex: 1,
//         padding: '20px 24px',
//         overflowY: 'auto',
//         display: 'flex',
//         flexDirection: 'column',
//         gap: '12px',
//         minHeight: 0
//       }}>
//         {messages.length === 0 ? (
//           <div style={{
//             display: 'flex',
//             alignItems: 'center',
//             justifyContent: 'center',
//             height: '100%'
//           }}>
//             <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', textAlign: 'center' }}>
//               👋 Start the conversation!
//             </p>
//           </div>
//         ) : (
//           messages.map((message) => {
//             const isOwnMessage = message.senderId === currentUser?.uid;
//             return (
//               <div
//                 key={message.id}
//                 style={{
//                   display: 'flex',
//                   justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
//                   marginBottom: '8px'
//                 }}
//               >
//                 <div
//                   style={{
//                     maxWidth: '70%',
//                     padding: '12px 16px',
//                     borderRadius: '12px',
//                     background: isOwnMessage ? '#667eea' : 'white',
//                     color: isOwnMessage ? 'white' : '#333',
//                     boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
//                     wordWrap: 'break-word'
//                   }}
//                 >
//                   <p style={{ margin: '0 0 6px 0', fontSize: '12px', opacity: 0.75, fontWeight: 'bold' }}>
//                     {isOwnMessage ? 'You' : message.senderName}
//                   </p>
//                   <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.4' }}>
//                     {message.text}
//                   </p>
//                 </div>
//               </div>
//             );
//           })
//         )}
//         <div ref={messagesEndRef} />
//       </div>

//       {/* Input Area */}
//       <div style={{
//         background: 'white',
//         borderTop: '2px solid #ddd',
//         padding: '20px 24px',
//         flexShrink: 0,
//         maxHeight: '45vh',
//         overflowY: 'auto'
//       }}>
//         <BrailleInput onSendMessage={handleSendMessage} />
//       </div>

//       <style>{`
//         div::-webkit-scrollbar {
//           width: 8px;
//         }
//         div::-webkit-scrollbar-track {
//           background: transparent;
//         }
//         div::-webkit-scrollbar-thumb {
//           background: rgba(0, 0, 0, 0.2);
//           borderRadius: 10px;
//         }
//         div::-webkit-scrollbar-thumb:hover {
//           background: rgba(0, 0, 0, 0.3);
//         }
//       `}</style>
//     </div>
//   );
// }


// src/components/ChatRoom.jsx
import { useEffect, useState, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useMessages } from '../hooks/useMessages';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import BrailleInput from './BrailleInput';

const speak = (text) => {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    speechSynthesis.speak(utterance);
  }
};

export default function ChatRoom({ chatRoomId, otherUserId, onBack }) {
  const { currentUser } = useAuth();
  const { sendMessage, listenToMessages, getOtherUserName } = useMessages();
  const [messages, setMessages] = useState([]);
  const [otherUserName, setOtherUserName] = useState('');
  const [currentUserName, setCurrentUserName] = useState('');
  const messagesEndRef = useRef(null);
  const lastMessageIdRef = useRef('');

  // Get current user name and other user name
  useEffect(() => {
    if (!currentUser || !otherUserId) return;

    const loadNames = async () => {
      try {
        // Get current user's display name from Firestore
        const currentUserDoc = await getDoc(doc(db, 'users', currentUser.uid));
        const curName = currentUserDoc.exists() 
          ? currentUserDoc.data().displayName 
          : `User ${currentUser.uid.substring(0, 6)}`;
        setCurrentUserName(curName);

        // Get other user's display name
        const otherName = await getOtherUserName(otherUserId);
        setOtherUserName(otherName);
      } catch (error) {
        console.error('Error loading names:', error);
      }
    };

    loadNames();
  }, [currentUser, otherUserId]);

  // Keep user online while in chat room (interval only - no visibility change here)
  useEffect(() => {
    if (!currentUser) return;

    const keepOnline = async () => {
      const userRef = doc(db, 'users', currentUser.uid);
      await setDoc(userRef, {
        online: true,
        lastSeen: serverTimestamp(),
      }, { merge: true });
    };

    keepOnline();
    const interval = setInterval(keepOnline, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [currentUser]);

  // Listen to messages
  useEffect(() => {
    if (!chatRoomId) return;

    const unsubscribe = listenToMessages(chatRoomId, (newMessages) => {
      if (newMessages.length > 0) {
        const latestMessage = newMessages[newMessages.length - 1];
        if (latestMessage.id !== lastMessageIdRef.current && currentUser) {
          if (latestMessage.senderId !== currentUser.uid) {
            speak(`${latestMessage.senderName} says: ${latestMessage.text}`);
          }
          lastMessageIdRef.current = latestMessage.id;
        }
      }

      setMessages(newMessages);
    });

    return () => unsubscribe();
  }, [chatRoomId, currentUser]);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle sending message
  const handleSendMessage = async (messageText) => {
    if (!currentUser || !messageText.trim()) return;

    speak(`You sent: ${messageText}`);

    await sendMessage(chatRoomId, currentUser.uid, currentUserName, messageText);
  };

  // Handle back to lobby
  const handleBack = async () => {
    if (currentUser) {
      const userRef = doc(db, 'users', currentUser.uid);
      await setDoc(userRef, {
        online: false,
        lastSeen: serverTimestamp(),
      }, { merge: true });
      console.log('User set offline - going back to lobby');
    }
    onBack();
  };

  return (
    <div style={{
      width: '100%',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '16px 24px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        display: 'flex',
        alignItems: 'center',
        gap: '16px',
        flexShrink: 0
      }}>
        <button
          onClick={handleBack}
          style={{
            padding: '10px 16px',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px',
            transition: 'background 0.3s',
            whiteSpace: 'nowrap'
          }}
          onMouseOver={(e) => e.target.style.background = '#5568d3'}
          onMouseOut={(e) => e.target.style.background = '#667eea'}
        >
          ← Back to Lobby
        </button>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, color: '#333', fontSize: '24px' }}>
            💬 {otherUserName || 'Loading...'}
          </h1>
          <p style={{ margin: '4px 0 0 0', color: '#999', fontSize: '12px' }}>
            You are {currentUserName || 'Loading...'}
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div style={{
        flex: 1,
        padding: '20px 24px',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        minHeight: 0
      }}>
        {messages.length === 0 ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%'
          }}>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', textAlign: 'center' }}>
              👋 Start the conversation!
            </p>
          </div>
        ) : (
          messages.map((message) => {
            const isOwnMessage = message.senderId === currentUser?.uid;
            return (
              <div
                key={message.id}
                style={{
                  display: 'flex',
                  justifyContent: isOwnMessage ? 'flex-end' : 'flex-start',
                  marginBottom: '8px'
                }}
              >
                <div
                  style={{
                    maxWidth: '70%',
                    padding: '12px 16px',
                    borderRadius: '12px',
                    background: isOwnMessage ? '#667eea' : 'white',
                    color: isOwnMessage ? 'white' : '#333',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    wordWrap: 'break-word'
                  }}
                >
                  <p style={{ margin: '0 0 6px 0', fontSize: '12px', opacity: 0.75, fontWeight: 'bold' }}>
                    {isOwnMessage ? 'You' : message.senderName}
                  </p>
                  <p style={{ margin: 0, fontSize: '15px', lineHeight: '1.4' }}>
                    {message.text}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div style={{
        background: 'white',
        borderTop: '2px solid #ddd',
        padding: '20px 24px',
        flexShrink: 0,
        maxHeight: '45vh',
        overflowY: 'auto'
      }}>
        <BrailleInput onSendMessage={handleSendMessage} />
      </div>

      <style>{`
        div::-webkit-scrollbar {
          width: 8px;
        }
        div::-webkit-scrollbar-track {
          background: transparent;
        }
        div::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          borderRadius: 10px;
        }
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
}
