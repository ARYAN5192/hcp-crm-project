import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormField, sendChatMessage, clearForm } from '../store/interactionSlice';

export default function LogInteractionScreen() {
  const dispatch = useDispatch();
  const { chatHistory, structuredForm, loading } = useSelector((state) => state.interaction);
  const [activeTab, setActiveTab] = useState('structured'); 
  const [chatInput, setChatInput] = useState('');

  const handleInputChange = (field, value) => {
    dispatch(updateFormField({ field, value }));
  };

 const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Explicitly construct the text string for the AI using the current form values
    const payload = "Log interaction for HCP " + structuredForm.hcpName + ", Specialty: " + structuredForm.specialty + ". Notes: " + structuredForm.notes;
    
    // Send the structured data directly to your active LangGraph backend slice
    dispatch(sendChatMessage(payload));
    dispatch(clearForm());
  };

  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    
    dispatch(sendChatMessage(chatInput));
    setChatInput('');
  };

  return (
    <div style={{ fontFamily: "'Inter', sans-serif", padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '24px', color: '#111827' }}>
        HCP Interaction Logging Module
      </h1>
      
      {/* Navigation Tabs */}
      <div style={{ display: 'flex', borderBottom: '2px solid #E5E7EB', marginBottom: '32px' }}>
        <button
          type="button"
          onClick={() => setActiveTab('structured')}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            borderBottom: activeTab === 'structured' ? '3px solid #2563EB' : 'none',
            color: activeTab === 'structured' ? '#2563EB' : '#4B5563'
          }}
        >
          Structured Form
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('chat')}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            fontWeight: 600,
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            borderBottom: activeTab === 'chat' ? '3px solid #2563EB' : 'none',
            color: activeTab === 'chat' ? '#2563EB' : '#4B5563'
          }}
        >
          Conversational Chat
        </button>
      </div>

      {/* Structured Interface */}
      {activeTab === 'structured' && (
        <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>HCP Name</label>
            <input
              type="text"
              value={structuredForm.hcpName || ''}
              onChange={(e) => handleInputChange('hcpName', e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1D5DB' }}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>Specialty</label>
            <input
              type="text"
              value={structuredForm.specialty || ''}
              onChange={(e) => handleInputChange('specialty', e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1D5DB' }}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>Interaction Notes</label>
            <textarea
              value={structuredForm.notes || ''}
              onChange={(e) => handleInputChange('notes', e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #D1D5DB', height: '120px' }}
              required
            />
          </div>
          <button type="submit" style={{ padding: '12px', borderRadius: '6px', backgroundColor: '#2563EB', color: '#FFF', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
            Submit Log
          </button>
        </form>
      )}

      {/* Chat Interface */}
      {activeTab === 'chat' && (
        <div style={{ display: 'flex', flexDirection: 'column', height: '450px', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '16px' }}>
          <div style={{ flex: 1, overflowY: 'auto', marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {chatHistory && chatHistory.map((msg, idx) => (
              <div 
                key={idx} 
                style={{ 
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start', 
                  backgroundColor: msg.sender === 'user' ? '#2563EB' : '#F3F4F6', 
                  color: msg.sender === 'user' ? '#FFF' : '#111827', 
                  padding: '10px 14px', 
                  borderRadius: '8px', 
                  maxWidth: '70%' 
                }}
              >
                {msg.text}
              </div>
            ))}
            {loading && <div style={{ color: '#9CA3AF', fontSize: '14px' }}>AI Agent processing pipeline...</div>}
          </div>
          <form onSubmit={handleChatSubmit} style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Tell the agent to log or edit an interaction..."
              style={{ flex: 1, padding: '10px', borderRadius: '6px', border: '1px solid #D1D5DB' }}
            />
            <button type="submit" style={{ padding: '10px 20px', borderRadius: '6px', backgroundColor: '#10B981', color: '#FFF', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
              Send
            </button>
          </form>
        </div>
      )}
    </div>
  );
}