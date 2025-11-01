// src/components/BrailleInput.jsx
import { useState, useEffect } from 'react';

const dotMap = [
  { id: 1, key: 'Numpad7' }, { id: 4, key: 'Numpad9' },
  { id: 2, key: 'Numpad4' }, { id: 5, key: 'Numpad6' },
  { id: 3, key: 'Numpad1' }, { id: 6, key: 'Numpad3' },
];

const brailleMap = {
  '1': 'a', '12': 'b', '14': 'c', '145': 'd', '15': 'e', '124': 'f', '1245': 'g',
  '125': 'h', '24': 'i', '245': 'j', '13': 'k', '123': 'l', '134': 'm', '1345': 'n',
  '135': 'o', '1234': 'p', '12345': 'q', '1235': 'r', '234': 's', '2345': 't',
  '136': 'u', '1236': 'v', '2456': 'w', '1346': 'x', '13456': 'y', '1356': 'z',
};

const speak = (text) => {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1.2;
    speechSynthesis.speak(utterance);
  }
};

export default function BrailleInput({ onSendMessage }) {
  const [activeDots, setActiveDots] = useState(new Set());
  const [outputText, setOutputText] = useState('');

  const toggleDot = (dotId) => {
    setActiveDots((prevDots) => {
      const newDots = new Set(prevDots);
      newDots.has(dotId) ? newDots.delete(dotId) : newDots.add(dotId);
      return newDots;
    });
  };

  const handleCharacterEntry = () => {
    if (activeDots.size === 0) {
      setOutputText((prev) => prev + ' ');
      speak('space');
      return;
    }
    const brailleKey = Array.from(activeDots).sort((a, b) => a - b).join('');
    const character = brailleMap[brailleKey];

    if (character) {
      setOutputText((prev) => prev + character);
      speak(character);
    } else {
      speak('unknown');
    }
    setActiveDots(new Set());
  };

  const handleBackspace = () => {
    if (outputText.length > 0) {
      setOutputText((prev) => prev.slice(0, -1));
    }
  };

  const handleSpeakSentence = () => {
    if (outputText.trim().length > 0) {
      speak(outputText);
    }
  };

  const handleSendMessage = () => {
    if (outputText.trim().length > 0 && onSendMessage) {
      onSendMessage(outputText);
      setOutputText('');
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      const dot = dotMap.find((d) => d.key === event.code);
      if (dot) {
        event.preventDefault();
        toggleDot(dot.id);
      }
      if (event.code === 'Space') {
        event.preventDefault();
        handleCharacterEntry();
      }
      if (event.code === 'Enter') {
        event.preventDefault();
        if (onSendMessage) {
          handleSendMessage();
        } else {
          handleSpeakSentence();
        }
      }
      if (event.code === 'Backspace') {
        event.preventDefault();
        handleBackspace();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDots, outputText]);

  return (
    <div style={{
      background: '#f5f5f5',
      padding: '16px',
      borderRadius: '12px',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
      <h3 style={{ margin: '0 0 16px 0', color: '#333' }}>⌨️ Braille Keyboard</h3>

      <div style={{ display: 'flex', gap: '20px', marginBottom: '16px' }}>
        {/* Braille Dots Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '12px',
          padding: '12px',
          background: '#e0e0e0',
          borderRadius: '8px'
        }}>
          {dotMap.map((dot) => {
            const isActive = activeDots.has(dot.id);
            return (
              <button
                key={dot.id}
                onClick={() => toggleDot(dot.id)}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  border: 'none',
                  fontSize: '24px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  background: isActive ? '#667eea' : '#999',
                  color: 'white',
                  transition: 'all 0.2s',
                  transform: isActive ? 'scale(1.1)' : 'scale(1)',
                  opacity: isActive ? 1 : 0.6
                }}
              >
                {dot.id}
              </button>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '120px' }}>
          <button
            onClick={handleCharacterEntry}
            style={{
              padding: '10px 12px',
              background: '#4ade80',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#22c55e'}
            onMouseOut={(e) => e.target.style.background = '#4ade80'}
          >
            Enter Letter
          </button>
          <button
            onClick={handleSpeakSentence}
            style={{
              padding: '10px 12px',
              background: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#2563eb'}
            onMouseOut={(e) => e.target.style.background = '#3b82f6'}
          >
            Speak
          </button>
          <button
            onClick={handleBackspace}
            style={{
              padding: '10px 12px',
              background: '#f59e0b',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              fontWeight: 'bold',
              cursor: 'pointer',
              fontSize: '12px',
              transition: 'background 0.3s'
            }}
            onMouseOver={(e) => e.target.style.background = '#d97706'}
            onMouseOut={(e) => e.target.style.background = '#f59e0b'}
          >
            Backspace
          </button>
          {onSendMessage && (
            <button
              onClick={handleSendMessage}
              style={{
                padding: '10px 12px',
                background: '#a855f7',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '12px',
                transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = '#9333ea'}
              onMouseOut={(e) => e.target.style.background = '#a855f7'}
            >
              Send 📤
            </button>
          )}
        </div>
      </div>

      {/* Text Output */}
      <div>
        <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', color: '#333' }}>
          Text:
        </label>
        <textarea
          readOnly
          value={outputText}
          style={{
            width: '100%',
            height: '80px',
            padding: '8px',
            border: '2px solid #ddd',
            borderRadius: '6px',
            fontSize: '16px',
            fontFamily: 'monospace',
            resize: 'none',
            background: 'white'
          }}
          placeholder="Your text will appear here..."
        />
        <button
          onClick={() => {
            setOutputText('');
            speak('Text cleared');
          }}
          style={{
            marginTop: '8px',
            padding: '6px 12px',
            background: '#ef4444',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#dc2626'}
          onMouseOut={(e) => e.target.style.background = '#ef4444'}
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
