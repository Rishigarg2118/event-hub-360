import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X, ArrowUpRight, Sparkles } from 'lucide-react';

export default function AIAssistant({ rooms, bookings, leads, vendors }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'assistant', text: "Hello! I am your EventHub 360 AI Assistant. Ask me anything about guest lists, room check-in availabilities, bookings, CRM pipelines, or vendor ratings." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const chatHistoryEndRef = useRef(null);

  // Auto scroll to bottom
  useEffect(() => {
    if (chatHistoryEndRef.current) {
      chatHistoryEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Contextual mock AI parsing logic
  const getAIResponse = (userText) => {
    const text = userText.toLowerCase();

    // 1. Hotel PMS room queries
    if (text.includes('room') || text.includes('clean') || text.includes('housekeeping') || text.includes('occupy') || text.includes('vacant') || text.includes('pms')) {
      const cleanRooms = rooms.filter(r => r.status === 'Clean');
      const occupiedRooms = rooms.filter(r => r.status === 'Occupied');
      const dirtyRooms = rooms.filter(r => r.status === 'Dirty');
      return `Resort Room Inventory status:\n- Clean & Vacant: ${cleanRooms.length} rooms (e.g., Room ${cleanRooms.map(r => r.number).join(', ')})\n- Occupied: ${occupiedRooms.length} rooms (Priya Patel, Aarav Mehta etc.)\n- Housekeeping Pending: ${dirtyRooms.length} rooms.`;
    }

    // 2. Booking / Event queries
    if (text.includes('booking') || text.includes('event') || text.includes('schedule') || text.includes('wedding')) {
      const activeBkgs = bookings.map(b => `${b.client_name} (${b.booking_ref}) - ${b.status} for ${b.event_date}`).join('\n');
      return `Current confirmed and tentative bookings found in system:\n${activeBkgs}\n\nTo view execution tasks, go to the Event Planner tab.`;
    }

    // 3. CRM Leads queries
    if (text.includes('lead') || text.includes('crm') || text.includes('pipeline') || text.includes('enquiry')) {
      const hotLeads = leads.filter(l => l.stage !== 'Won' && l.stage !== 'Lost').map(l => `- ${l.contact_name} (${l.event_type}) in stage "${l.stage}"`).join('\n');
      return `CRM Sales Pipeline Enquiries:\n${hotLeads || "No open pipeline leads found."}`;
    }

    // 4. Vendors recommendations
    if (text.includes('vendor') || text.includes('decor') || text.includes('cater') || text.includes('av') || text.includes('dj')) {
      const bestVendors = vendors.sort((a,b) => b.rating - a.rating).slice(0, 3).map(v => `- ${v.company_name} (${v.category}) with a rating of ${v.rating}/5.0`).join('\n');
      return `Recommended verified vendors based on rating performance:\n${bestVendors}`;
    }

    // Default reply
    return "I heard you! For this demonstration, you can ask questions like:\n- 'Which rooms are clean?'\n- 'Show active bookings'\n- 'List pipeline leads'\n- 'Recommend vendors'";
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const userMsg = { id: Date.now(), sender: 'user', text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    const currentInput = inputValue;
    setInputValue('');

    // Simulate thinking delay
    setTimeout(() => {
      const aiReplyText = getAIResponse(currentInput);
      const aiMsg = { id: Date.now() + 1, sender: 'assistant', text: aiReplyText };
      setMessages(prev => [...prev, aiMsg]);
    }, 600);
  };

  return (
    <div className="ai-assistant-widget">
      {/* Floating Action Bubble */}
      {!isOpen && (
        <div className="ai-bubble" onClick={() => setIsOpen(true)}>
          <Bot size={28} />
        </div>
      )}

      {/* Floating Chat window */}
      {isOpen && (
        <div className="ai-window">
          <div className="ai-window-header">
            <div className="ai-window-title">
              <Sparkles size={16} />
              <span>EventHub AI Assistant</span>
            </div>
            <button className="icon-button" onClick={() => setIsOpen(false)}>
              <X size={18} />
            </button>
          </div>
          
          <div className="ai-chat-history">
            {messages.map(msg => (
              <div 
                key={msg.id} 
                className={`chat-bubble ${msg.sender}`}
                style={{ whiteSpace: 'pre-line' }}
              >
                {msg.text}
              </div>
            ))}
            <div ref={chatHistoryEndRef} />
          </div>

          <form className="ai-chat-input-bar" onSubmit={handleSendMessage}>
            <input 
              type="text" 
              className="form-control" 
              style={{ fontSize: '0.85rem', flex: 1 }}
              placeholder="Ask about rooms, bookings..." 
              value={inputValue}
              onChange={e => setInputValue(e.target.value)}
            />
            <button className="btn btn-primary" type="submit" style={{ padding: '0.5rem' }}>
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
