// src/components/AuthTest.jsx
import { useAuth } from '../hooks/useAuth';

export default function AuthTest() {
  const { currentUser, loading } = useAuth();

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: '20px', border: '1px solid blue' }}>
      <h2>Authentication Test</h2>
      {currentUser ? (
        <>
          <p style={{ color: 'green' }}>✅ Signed In!</p>
          <p>User ID: <code>{currentUser.uid}</code></p>
        </>
      ) : (
        <p style={{ color: 'red' }}>❌ Not signed in</p>
      )}
    </div>
  );
}
