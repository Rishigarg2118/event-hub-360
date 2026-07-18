import React, { useState } from 'react';
import { catalogItems } from '../mockData';
import { 
  Plus, 
  Trash2, 
  Percent, 
  Check, 
  AlertTriangle, 
  ShieldCheck, 
  Download, 
  Bell, 
  Clock, 
  Printer, 
  ChevronRight, 
  Edit2, 
  Search, 
  FileText, 
  CheckSquare, 
  Users, 
  Send, 
  Mail, 
  MessageSquare, 
  Image as ImageIcon,
  DollarSign,
  UserSquare2,
  Calendar,
  Sparkles,
  ArrowRight,
  Eye,
  BookOpen,
  CheckCircle,
  Briefcase,
  Layers,
  FileDown
} from 'lucide-react';

// Confetti particle system
const Confetti = () => {
  const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b1d3d', '#e04f36', '#fb923c', '#4ade80'];
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', zIndex: 10 }}>
      {Array.from({ length: 50 }).map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 4;
        const duration = 2.5 + Math.random() * 3;
        const size = 5 + Math.random() * 8;
        const color = colors[Math.floor(Math.random() * colors.length)];
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: '-20px',
              left: `${left}%`,
              width: `${size}px`,
              height: `${size * (0.6 + Math.random() * 1.4)}px`,
              background: color,
              opacity: 0.85,
              borderRadius: Math.random() > 0.5 ? '50%' : '2px',
              transform: `rotate(${Math.random() * 360}deg)`,
              animation: `fall ${duration}s linear infinite`,
              animationDelay: `${delay}s`
            }}
          />
        );
      })}
      <style>{`
        @keyframes fall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(650px) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default function Quotation({ leads, bookings, setBookings, setLeads, userRole, initialSubTab }) {
  // Tabs: 'all_quotes' | 'drafts' | 'pending_approval' | 'history' | 'editor' | 'approval_detail' | 'booking_success'
  const [activeSubTab, setActiveSubTab] = useState(
    initialSubTab === 'comms_center' ? 'history' : 
    initialSubTab === 'templates' ? 'drafts' :
    initialSubTab || 'all_quotes'
  );
  const [selectedQuoteId, setSelectedQuoteId] = useState(null);
  const [selectedApprovalId, setSelectedApprovalId] = useState(null);
  
  // Existing Editor States
  const [selectedLeadId, setSelectedLeadId] = useState(leads[0]?.lead_id || '');
  const [quoteLines, setQuoteLines] = useState([
    { catalogId: 'cat-1', name: 'Premium Resort Venue Rental (Per Day)', category: 'Venue', qty: 2, cost: 250000, rate: 400000 },
    { catalogId: 'cat-3', name: 'Grand Royal Wedding Menu (Per Pax)', category: 'Catering', qty: 250, cost: 2200, rate: 3500 }
  ]);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [taxRate, setTaxRate] = useState(18); // default 18% GST (9% CGST + 9% SGST)
  const [showProposalPreview, setShowProposalPreview] = useState(false);
  const [signatureName, setSignatureName] = useState('');

  // Search filter inside sub-views
  const [searchQuery, setSearchQuery] = useState('');

  // History Tab toggles: 'comparison' | 'composer'
  const [historyViewMode, setHistoryViewMode] = useState(initialSubTab === 'comms_center' ? 'composer' : 'comparison');

  // 1. Mock Data for "All Quotes" (Image 4)
  const [drafts, setDrafts] = useState([
    { id: 'Q-88124', client: 'Global Spheres Inc.', lastEdited: 'Yesterday, 4:15 PM', progress: 4, maxSteps: 8, val: 68200 },
    { id: 'Q-88129', client: 'Apex Ventures', lastEdited: 'Mar 12, 10:20 AM', progress: 7, maxSteps: 8, val: 210000 },
    { id: 'Q-88135', client: 'Metaform Dynamics', lastEdited: 'Mar 11, 2:45 PM', progress: 2, maxSteps: 8, val: 12400 },
    { id: 'Q-88142', client: 'Skyline Creative', lastEdited: 'Mar 10, 09:15 AM', progress: 5, maxSteps: 8, val: 45000 }
  ]);

  // 2. Mock Data for "Proposal Template Library" (Image 1)
  const [activeTemplateCategory, setActiveTemplateCategory] = useState('All');
  const templates = [
    { id: 't-1', title: 'The Eternal Grandeur', category: 'Luxury Wedding', imgUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80', usedCount: 412, rating: 4.9, desc: 'Luxury destination wedding template with room blocks, multi-day itinerary layout and premium menu design.' },
    { id: 't-2', title: 'Tech-Nexus Summit', category: 'Corporate Gala', imgUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=500&q=80', usedCount: 124, rating: 4.7, desc: 'Corporate presentation, audio-visual technical specs sheet, and cocktail gala banquet planner.' },
    { id: 't-3', title: 'Boutique Escapes', category: 'Hotel Partnerships', imgUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80', usedCount: 89, rating: 4.8, desc: 'Exclusive resort takeover package template incorporating rooms, catering, spa privileges, and airport shuttle fleets.' }
  ];

  // 3. Mock Data for "Approval Workbench" (Image 5)
  const [activeApprovalTab, setActiveApprovalTab] = useState('manager');
  const [approvals, setApprovals] = useState([
    { id: 'QT-2023-149', client: 'Acme Corp', status: 'ON TRACK', requester: 'Sarah Jenkins', timeAgo: '2 hours ago', discount: 'Standard Discount', val: 45000, comments: 2 },
    { id: 'QT-2023-150', client: 'Stark Industries', status: 'AT RISK', requester: 'Michael Chang', timeAgo: '1 day ago', discount: 'Custom Payment Terms', val: 120000, comments: 4 }
  ]);

  // Detailed Approval view states (Image 2)
  const [newDiscussionMsg, setNewDiscussionMsg] = useState('');
  const [discussionMessages, setDiscussionMessages] = useState([
    { id: 1, sender: 'Marcus Avery (Project Lead)', avatar: 'MA', time: '10:45 AM', text: "The discount applied is slightly above our standard 10% threshold. Julianne, can we confirm the ROI projection for this client's multi-year contract?" },
    { id: 2, sender: 'Julianne Devis (Requester)', avatar: 'JD', time: '11:15 AM', text: "Yes Marcus, they've signed an LOI for three additional regional summits if this one goes well. The 15% is a strategic investment." }
  ]);

  // 4. Mock Data for "Communication Center" / History (Image 3)
  const [emailTo, setEmailTo] = useState('marcus.chen@grandplaza.com');
  const [emailSubject, setEmailSubject] = useState('Quotation for Summer Corporate Gala 2024 - EventHub360');
  const [emailBody, setEmailBody] = useState(
    `Dear Marcus,\n\nIt was a pleasure discussing the Summer Corporate Gala with your team earlier this week. Following our conversation, I am delighted to present the revised quotation for the EventHub360 full-service package.\n\nWe have incorporated the additional AV requirements and the premium catering options we discussed. You will find the detailed breakdown in the attached PDF proposal.`
  );
  const [activeEmailTab, setActiveEmailTab] = useState('email'); // 'email' | 'whatsapp' | 'sms'
  const [selectedEmailTemplate, setSelectedEmailTemplate] = useState('revised');

  const emailTemplatesList = [
    { id: 'first_draft', title: 'First Draft Proposal', desc: 'A professional introduction to the initial quotation...' },
    { id: 'revised', title: 'Revised Quote', desc: 'Updates based on our most recent meeting and feedback...' },
    { id: 'follow_up', title: 'Follow-up Reminder', desc: "A gentle nudge for clients who haven't responded yet..." },
    { id: 'limited_offer', title: 'Limited Time Offer', desc: 'Urgency-focused template for seasonal discounts...' }
  ];

  // Helper actions
  const addDiscussionMessage = () => {
    if (!newDiscussionMsg.trim()) return;
    const newMsg = {
      id: Date.now(),
      sender: userRole === 'super_admin' ? 'Super Admin (You)' : 'Reviewer (You)',
      avatar: 'ME',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      text: newDiscussionMsg
    };
    setDiscussionMessages([...discussionMessages, newMsg]);
    setNewDiscussionMsg('');
  };

  const handleUseTemplate = (template) => {
    // Populate the editor with template items
    if (template.id === 't-1') {
      setQuoteLines([
        { catalogId: 'cat-1', name: 'Luxury Lawn Venue (Udaipur wing)', category: 'Venue', qty: 3, cost: 300000, rate: 500000 },
        { catalogId: 'cat-3', name: 'Premium Traditional Wedding Buffet (Pax)', category: 'Catering', qty: 300, cost: 2500, rate: 3800 },
        { catalogId: 'cat-4', name: 'Royal Mandap & Floral Decor Setup', category: 'Decor', qty: 1, cost: 400000, rate: 650000 }
      ]);
      setDiscountPercent(10);
    } else if (template.id === 't-2') {
      setQuoteLines([
        { catalogId: 'cat-2', name: 'Main Conference Auditorium Rental', category: 'Venue', qty: 2, cost: 150000, rate: 250000 },
        { catalogId: 'cat-5', name: 'High-Lumen Projector & AV Integration', category: 'AV', qty: 1, cost: 80000, rate: 120000 },
        { catalogId: 'cat-3', name: 'Executive Plated Lunch Package (Pax)', category: 'Catering', qty: 120, cost: 1500, rate: 2200 }
      ]);
      setDiscountPercent(5);
    }
    setActiveSubTab('editor');
  };

  // Editor formulas
  const totalCost = quoteLines.reduce((sum, line) => sum + (line.cost * line.qty), 0);
  const rawSubtotal = quoteLines.reduce((sum, line) => sum + (line.rate * line.qty), 0);
  const discountAmount = (rawSubtotal * discountPercent) / 100;
  const subtotal = rawSubtotal - discountAmount;
  const taxAmount = (subtotal * taxRate) / 100;
  const totalVal = subtotal + taxAmount;
  const marginVal = subtotal - totalCost;
  const marginPercent = subtotal > 0 ? (marginVal / subtotal) * 100 : 0;
  const isMarginWarning = marginPercent < 25;

  return (
    <div className="quotation-view" style={{ animation: 'fadeIn 0.3s ease-out', position: 'relative' }}>
      
      {/* Sub-Navigation Header Bar (matching screenshot layout) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1.25rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', color: 'var(--color-primary)', fontWeight: '800', margin: 0, letterSpacing: '-0.01em' }}>Quotation Management</h2>
          
          <div style={{ display: 'flex', gap: '1.5rem', margin: 0 }}>
            {[
              { id: 'all_quotes', label: 'All Quotes' },
              { id: 'drafts', label: 'Drafts' },
              { id: 'pending_approval', label: 'Pending Approval' },
              { id: 'history', label: 'History' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSubTab(tab.id);
                  setSelectedApprovalId(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  borderBottom: activeSubTab === tab.id || (tab.id === 'pending_approval' && activeSubTab === 'approval_detail') || (tab.id === 'history' && activeSubTab === 'booking_success')
                    ? '3px solid var(--color-primary)' 
                    : '3px solid transparent',
                  color: activeSubTab === tab.id || (tab.id === 'pending_approval' && activeSubTab === 'approval_detail') || (tab.id === 'history' && activeSubTab === 'booking_success')
                    ? 'var(--color-primary)' 
                    : 'var(--text-secondary)',
                  fontWeight: activeSubTab === tab.id || (tab.id === 'pending_approval' && activeSubTab === 'approval_detail') || (tab.id === 'history' && activeSubTab === 'booking_success')
                    ? '700' 
                    : '500',
                  paddingBottom: '0.65rem',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  transition: 'var(--transition-fast)'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <Search size={14} style={{ position: 'absolute', left: '10px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="form-control" 
              placeholder="Global search..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{ width: '220px', padding: '0.4rem 0.8rem 0.4rem 2rem', fontSize: '0.8rem', borderRadius: '20px' }} 
            />
          </div>
          <button className="icon-button" style={{ border: '1px solid var(--glass-border)', padding: '0.5rem', borderRadius: '50%' }}><Bell size={16} /></button>
          <button className="icon-button" style={{ border: '1px solid var(--glass-border)', padding: '0.5rem', borderRadius: '50%' }}><Clock size={16} /></button>
          <button className="icon-button" style={{ border: '1px solid var(--glass-border)', padding: '0.5rem', borderRadius: '50%' }}><Printer size={16} /></button>
          <button className="btn btn-primary" onClick={() => { setQuoteLines([]); setActiveSubTab('editor'); }} style={{ fontSize: '0.8rem', padding: '0.45rem 1rem', borderRadius: '20px', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)' }}>
            Create New
          </button>
        </div>
      </div>

      {/* ------------------ TAB 1: ALL QUOTES (Image 4) ------------------ */}
      {activeSubTab === 'all_quotes' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          {/* Resume Most Recent Hero Card */}
          <div className="glass-card glow" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', overflow: 'hidden', padding: 0, marginBottom: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr' }}>
              <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <Clock size={12} /> Resume Most Recent
                </div>
                
                <h3 style={{ fontSize: '1.85rem', fontWeight: '800', color: 'var(--text-primary)', margin: 0 }}>Annual Tech Summit 2024</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', margin: '0.5rem 0', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Client</span>
                    <strong style={{ color: 'var(--text-primary)' }}>Lumina Innovations</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Est. Value</span>
                    <strong style={{ color: 'var(--color-primary)', fontSize: '0.95rem' }}>$142,500.00</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Last Edited</span>
                    <strong style={{ color: 'var(--text-primary)' }}>2 hours ago</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Progress</span>
                    <strong style={{ color: 'var(--text-primary)' }}>Step 6 of 8</strong>
                  </div>
                </div>

                <div style={{ margin: '0.5rem 0' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                    <span>Completing Proposal details</span>
                    <span>75%</span>
                  </div>
                  <div style={{ height: '6px', background: '#e5e7eb', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: '75%', height: '100%', background: 'linear-gradient(90deg, var(--color-primary) 0%, var(--color-accent) 100%)' }}></div>
                  </div>
                </div>

                <div style={{ marginTop: '0.5rem' }}>
                  <button className="btn btn-primary" onClick={() => { setSelectedQuoteId('Q-annual'); setActiveSubTab('editor'); }} style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%)', border: 'none', padding: '0.65rem 1.5rem' }}>
                    Continue Editing <ArrowRight size={14} />
                  </button>
                </div>
              </div>

              {/* Decorative Banquet Hall Image */}
              <div style={{ 
                backgroundImage: 'url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '280px',
                position: 'relative'
              }}>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, #ffffff 0%, rgba(255,255,255,0) 25%)' }}></div>
              </div>
            </div>
          </div>

          {/* Your Drafts Table */}
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
            <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: '800', margin: 0 }}>Your Drafts</h3>
              <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>Sort by: Date</button>
            </div>

            <div className="table-container">
              <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    <th>Quote #</th>
                    <th>Client</th>
                    <th>Last Edited</th>
                    <th>Progress</th>
                    <th>Est. Value</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {drafts.map(d => (
                    <tr key={d.id} style={{ transition: 'var(--transition-fast)', cursor: 'pointer' }} onClick={() => { setSelectedQuoteId(d.id); setActiveSubTab('editor'); }}>
                      <td style={{ fontWeight: '700', color: 'var(--color-primary)' }}>{d.id}</td>
                      <td style={{ fontWeight: '600' }}>{d.client}</td>
                      <td>{d.lastEdited}</td>
                      <td style={{ width: '220px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', minWidth: '60px' }}>Step {d.progress} of {d.maxSteps}</span>
                          <div style={{ flex: 1, height: '4px', background: '#eaeaea', borderRadius: '2px', overflow: 'hidden' }}>
                            <div style={{ width: `${(d.progress/d.maxSteps)*100}%`, height: '100%', background: 'var(--color-primary)' }}></div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: '700' }}>${d.val.toLocaleString()}</td>
                      <td style={{ textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                        <button className="icon-button" onClick={() => { setSelectedQuoteId(d.id); setActiveSubTab('editor'); }} style={{ color: 'var(--color-primary)', marginRight: '0.5rem' }}>
                          <Edit2 size={13} />
                        </button>
                        <button className="icon-button" style={{ color: 'var(--text-muted)' }}>
                          <Printer size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ------------------ TAB 2: DRAFTS/TEMPLATES (Image 1) ------------------ */}
      {activeSubTab === 'drafts' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.65rem', fontWeight: '800', margin: 0 }}>Proposal Template Library</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.2rem 0 0 0' }}>Streamline your curation process with our collection of high-conversion designs.</p>
            </div>
            <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--color-primary)', color: 'var(--color-primary)' }}>
              <Plus size={14} /> Create New Template
            </button>
          </div>

          {/* Categories Toggle Pills */}
          <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '2rem' }}>
            {['All Templates', 'Luxury Weddings', 'Corporate Galas', 'Hotel Partnerships', 'Custom'].map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTemplateCategory(cat.replace(' Templates', ''))}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '20px',
                  border: '1px solid var(--glass-border)',
                  background: activeTemplateCategory === cat.replace(' Templates', '') || (cat === 'All Templates' && activeTemplateCategory === 'All')
                    ? 'var(--color-primary)' 
                    : '#ffffff',
                  color: activeTemplateCategory === cat.replace(' Templates', '') || (cat === 'All Templates' && activeTemplateCategory === 'All')
                    ? '#ffffff' 
                    : 'var(--text-secondary)',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  cursor: 'pointer',
                  boxShadow: activeTemplateCategory === cat.replace(' Templates', '') || (cat === 'All Templates' && activeTemplateCategory === 'All')
                    ? '0 4px 12px rgba(139, 29, 61, 0.2)' 
                    : 'none',
                  transition: 'var(--transition-fast)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Templates Grid Layout */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
            {templates
              .filter(t => activeTemplateCategory === 'All' || t.category === activeTemplateCategory)
              .map(t => (
                <div className="glass-card glow" key={t.id} style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', overflow: 'hidden', padding: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                  <div>
                    <div style={{ position: 'relative', height: '180px', overflow: 'hidden' }}>
                      <img src={t.imgUrl} alt={t.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(255,255,255,0.9)', padding: '0.2rem 0.6rem', borderRadius: '4px', fontSize: '0.675rem', fontWeight: '700', color: 'var(--color-primary)', textTransform: 'uppercase' }}>
                        {t.category}
                      </span>
                    </div>

                    <div style={{ padding: '1.25rem' }}>
                      <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>{t.title}</h4>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', margin: '0 0 1rem 0' }}>{t.desc}</p>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        <span>Used {t.usedCount} times</span>
                        <span style={{ color: 'var(--color-warning)', fontWeight: 'bold' }}>★ {t.rating} Rating</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ padding: '1.25rem', borderTop: '1px solid var(--glass-border)' }}>
                    <button className="btn btn-primary" onClick={() => handleUseTemplate(t)} style={{ width: '100%', justifyContent: 'center', background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%)', border: 'none' }}>
                      Use Template
                    </button>
                  </div>
                </div>
            ))}

            {/* Custom Dotted Card (matching image) */}
            <div style={{ 
              background: '#ffffff',
              borderRadius: '16px',
              border: '2px dashed var(--glass-border)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '2.5rem',
              textAlign: 'center',
              minHeight: '380px',
              cursor: 'pointer',
              transition: 'var(--transition-fast)'
            }}
            onClick={() => { setQuoteLines([]); setActiveSubTab('editor'); }}
            >
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: 'var(--color-primary-glow)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                <Plus size={24} />
              </div>
              <h4 style={{ fontSize: '1.15rem', fontWeight: '700', color: 'var(--text-primary)', margin: '0 0 0.5rem 0' }}>Create Custom</h4>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', margin: 0, maxWidth: '200px' }}>Start from a blank canvas or import your own design assets.</p>
            </div>
          </div>
        </div>
      )}

      {/* ------------------ TAB 3: PENDING APPROVAL / WORKBENCH (Image 5 & 2) ------------------ */}
      {activeSubTab === 'pending_approval' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          {!selectedApprovalId ? (
            <div>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.65rem', fontWeight: '800', margin: 0 }}>Approval Workbench</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.2rem 0 0 0' }}>Review, approve, and manage quotation exceptions and escalations.</p>
              </div>

              {/* SLA KPI Tracker Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '2.5rem' }}>
                {[
                  { title: 'Avg Turnaround', val: '4.2 Hrs', badge: 'On Track', color: 'var(--color-success)' },
                  { title: 'On Track', val: '18', badge: 'Active', color: 'var(--color-primary)' },
                  { title: 'At Risk', val: '3', badge: 'SLA Warning', color: 'var(--color-warning)' },
                  { title: 'Breached SLA', val: '1', badge: 'Critical', color: 'var(--color-danger)' }
                ].map((kpi, idx) => (
                  <div className="glass-card" key={idx} style={{ padding: '1.25rem 1.5rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '600' }}>{kpi.title}</span>
                    <div style={{ fontSize: '1.85rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.25rem', fontFamily: 'var(--font-title)' }}>{kpi.val}</div>
                    <span style={{ display: 'inline-block', fontSize: '0.675rem', padding: '0.1rem 0.4rem', borderRadius: '4px', background: 'var(--bg-primary)', color: kpi.color, fontWeight: '700', marginTop: '0.5rem', textTransform: 'uppercase' }}>
                      {kpi.badge}
                    </span>
                  </div>
                ))}
              </div>

              {/* Internal Workbench category tabs */}
              <div style={{ display: 'flex', gap: '0.75rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                {[
                  { id: 'manager', label: 'Manager Review', count: 4 },
                  { id: 'finance', label: 'Finance Review', count: 2 },
                  { id: 'director', label: 'Director Review', count: 1 },
                  { id: 'escalated', label: 'Escalated Requests', count: 0 }
                ].map(subTab => (
                  <button
                    key={subTab.id}
                    onClick={() => setActiveApprovalTab(subTab.id)}
                    style={{
                      background: activeApprovalTab === subTab.id ? 'var(--color-primary)' : 'var(--bg-ter)',
                      border: activeApprovalTab === subTab.id ? 'none' : '1px solid var(--glass-border)',
                      borderRadius: '8px',
                      color: activeApprovalTab === subTab.id ? '#ffffff' : 'var(--text-secondary)',
                      fontWeight: '600',
                      padding: '0.5rem 1rem',
                      fontSize: '0.85rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    {subTab.label}
                    <span style={{
                      fontSize: '0.7rem',
                      padding: '0.05rem 0.35rem',
                      borderRadius: '20px',
                      background: activeApprovalTab === subTab.id ? 'rgba(255,255,255,0.2)' : 'var(--color-primary-glow)',
                      color: activeApprovalTab === subTab.id ? '#ffffff' : 'var(--color-primary)',
                      fontWeight: '700'
                    }}>{subTab.count}</span>
                  </button>
                ))}
              </div>

              {/* Approval cards list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {approvals.map(app => (
                  <div 
                    className="glass-card glow" 
                    key={app.id} 
                    onClick={() => { setSelectedApprovalId(app.id); setActiveSubTab('approval_detail'); }}
                    style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', transition: 'var(--transition-fast)' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700' }}>{app.client}</h4>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{app.id}</span>
                        <span style={{
                          fontSize: '0.675rem',
                          fontWeight: '800',
                          padding: '0.15rem 0.4rem',
                          borderRadius: '4px',
                          background: app.status === 'ON TRACK' ? 'rgba(16,185,129,0.1)' : 'rgba(245,158,11,0.1)',
                          color: app.status === 'ON TRACK' ? 'var(--color-success)' : 'var(--color-warning)'
                        }}>{app.status}</span>
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Submitted by <strong style={{ color: 'var(--text-primary)' }}>{app.requester}</strong> · {app.timeAgo}
                      </div>
                      
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                        <span style={{ fontSize: '0.725rem', padding: '0.1rem 0.4rem', background: 'rgba(139, 29, 61, 0.05)', color: 'var(--color-primary)', border: '1px solid rgba(139,29,61,0.1)', borderRadius: '4px', fontWeight: '600' }}>
                          {app.discount}
                        </span>
                        <span style={{ fontSize: '0.725rem', padding: '0.1rem 0.4rem', background: 'rgba(16,185,129,0.05)', color: 'var(--color-success)', border: '1px solid rgba(16,185,129,0.1)', borderRadius: '4px', fontWeight: '600' }}>
                          ${app.val.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }} onClick={e => e.stopPropagation()}>
                      <button className="btn btn-secondary" onClick={() => { setSelectedApprovalId(app.id); setActiveSubTab('approval_detail'); }} style={{ color: 'var(--color-primary)', borderColor: 'var(--glass-border)', fontSize: '0.75rem', padding: '0.45rem 0.85rem' }}>
                        Review Request
                      </button>
                      <button className="btn" style={{ background: 'var(--color-primary-glow)', color: 'var(--color-primary)', fontSize: '0.75rem', padding: '0.45rem 0.85rem' }} onClick={() => alert(`${app.id} Approved Successfully`)}>
                        Approve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ------------------ APPROVAL REQUEST DETAILED SCREEN (Image 2) ------------------ */}
      {activeSubTab === 'approval_detail' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          {/* Timeline breadcrumbs */}
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '1.25rem 2rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '16px', left: '10%', right: '10%', height: '3px', background: '#e5e7eb', zIndex: 0 }}>
                <div style={{ width: '50%', height: '100%', background: 'var(--color-primary)' }}></div>
              </div>
              
              {[
                { label: 'Draft', time: 'Oct 12, 10:45 AM', active: true, done: true },
                { label: 'Manager Review', time: 'In Progress', active: true, done: false },
                { label: 'Finance Review', time: 'Upcoming', active: false, done: false },
                { label: 'Approved', time: 'Awaiting', active: false, done: false }
              ].map((step, idx) => (
                <div key={idx} style={{ zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', textAlign: 'center' }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    background: step.done ? 'var(--color-success)' : step.active ? 'var(--color-primary)' : '#ffffff',
                    border: '2px solid',
                    borderColor: step.done ? 'var(--color-success)' : step.active ? 'var(--color-primary)' : '#cbd5e1',
                    color: step.done || step.active ? '#ffffff' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: '700',
                    fontSize: '0.8rem'
                  }}>
                    {step.done ? '✓' : idx + 1}
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: step.active ? '700' : '500', color: step.active ? 'var(--color-primary)' : 'var(--text-secondary)' }}>{step.label}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{step.time}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '7fr 4fr', gap: '2rem' }}>
            {/* Left Side: Content info, discussions */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Quote info block */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: '700', display: 'block' }}>QUOTATION #QT-2024-0892</span>
                    <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.2rem' }}>Global Leadership Summit 2024</h3>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Luxury Hospitality Package</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.75rem', borderRadius: '20px', background: 'rgba(245,158,11,0.12)', color: 'var(--color-warning)', fontWeight: '700', border: '1px solid rgba(245,158,11,0.2)' }}>
                    Priority High
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem', fontSize: '0.85rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Requester</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginTop: '0.25rem' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--color-primary-glow)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold' }}>JD</div>
                      <strong>Julianne Devis</strong>
                    </div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Total Value</span>
                    <strong style={{ color: 'var(--color-primary)', fontSize: '1.1rem', display: 'block', marginTop: '0.15rem' }}>$142,500.00</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Date Created</span>
                    <strong style={{ color: 'var(--text-primary)', display: 'block', marginTop: '0.15rem' }}>October 12, 2023</strong>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)', display: 'block', fontSize: '0.75rem', textTransform: 'uppercase' }}>Region</span>
                    <strong style={{ color: 'var(--text-primary)', display: 'block', marginTop: '0.15rem' }}>North America - Hospitality</strong>
                  </div>
                </div>

                <div style={{ background: 'rgba(139, 29, 61, 0.03)', border: '1px solid var(--glass-border)', padding: '1.25rem', borderRadius: '12px' }}>
                  <h4 style={{ fontSize: '0.85rem', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', fontWeight: '700' }}>
                    <BookOpen size={14} /> Executive Summary
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                    This quotation covers the full-service management of the Global Leadership Summit, including premium lounge setup, Michelin-star catering for 250 executives, and advanced AV technical support for 3 days. The client has requested a 15% loyalty discount which has been applied under special terms.
                  </p>
                </div>
              </div>

              {/* Reviewer Discussion Thread */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                    <MessageSquare size={16} /> Reviewer Discussion
                  </h3>
                  <button className="btn btn-secondary" style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem', border: 'none', color: 'var(--color-primary)' }}>+ Add Private Note</button>
                </div>

                {/* Messages list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '1.5rem' }}>
                  {discussionMessages.map(msg => (
                    <div key={msg.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', fontSize: '0.8rem', color: 'var(--color-primary)', flexShrink: 0 }}>
                        {msg.avatar}
                      </div>
                      <div style={{ flex: 1, background: msg.avatar === 'JD' ? 'rgba(139, 29, 61, 0.02)' : 'var(--bg-primary)', padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                        <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                          <strong>{msg.sender}</strong>
                          <span>{msg.time}</span>
                        </div>
                        <p style={{ fontSize: '0.825rem', color: 'var(--text-primary)', lineHeight: '1.4', margin: 0 }}>{msg.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message input */}
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
                  <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Type a message or response..." 
                    value={newDiscussionMsg}
                    onChange={e => setNewDiscussionMsg(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addDiscussionMessage()}
                    style={{ fontSize: '0.85rem', flex: 1 }}
                  />
                  <button className="btn btn-primary" onClick={addDiscussionMessage} style={{ background: 'var(--color-primary)', border: 'none', padding: '0.55rem 1rem' }}>
                    <Send size={14} /> Send
                  </button>
                </div>
              </div>

            </div>

            {/* Right Side: Actions, Media */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Take Action Box */}
              <div className="glass-card glow" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1.25rem', letterSpacing: '0.05em' }}>Take Action</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                  <button className="btn btn-primary" onClick={() => { alert('Request Approved'); setActiveSubTab('pending_approval'); }} style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%)', border: 'none', width: '100%', justifyContent: 'center', padding: '0.75rem 1.25rem' }}>
                    Approve Request
                  </button>
                  <button className="btn btn-secondary" onClick={() => { alert('Request Rejected'); setActiveSubTab('pending_approval'); }} style={{ width: '100%', justifyContent: 'center', padding: '0.75rem 1.25rem', background: '#f1f5f9', border: 'none', color: '#475569' }}>
                    Reject
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  <label style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: '600' }}>Request Changes</label>
                  <textarea 
                    className="form-control" 
                    placeholder="Add feedback for the requester..." 
                    style={{ fontSize: '0.8rem', minHeight: '80px', resize: 'none' }}
                  />
                  <button className="btn btn-secondary" style={{ border: '1px solid #f87171', color: '#ef4444', justifyContent: 'center', marginTop: '0.5rem' }}>
                    Send Back to Draft
                  </button>
                </div>

                <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                    <span>Estimated Approval Time</span>
                    <strong>~4.5 Hours</strong>
                  </div>
                  <div style={{ height: '5px', background: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ width: '85%', height: '100%', background: 'var(--color-success)' }}></div>
                  </div>
                </div>
              </div>

              {/* Venue thumbnail */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '0.75rem', overflow: 'hidden' }}>
                <div style={{ 
                  height: '140px', 
                  backgroundImage: 'url(https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=500&q=80)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '10px',
                  position: 'relative',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '1rem'
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 80%)', borderRadius: '10px' }}></div>
                  <span style={{ position: 'relative', color: '#ffffff', fontSize: '0.8rem', fontWeight: '700' }}>Venue: Ritz-Carlton Grand Hall</span>
                </div>
              </div>

            </div>
          </div>

          {/* Workflow history log */}
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem', marginTop: '2rem' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Clock size={16} /> Workflow History
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', paddingLeft: '0.5rem' }}>
              {[
                { title: 'Quotation Created & Submitted', actor: 'Julianne Devis (Regional Manager)', time: 'Oct 12, 2023 · 09:20 AM', icon: '📝' },
                { title: 'Project Lead Review Started', actor: 'Marcus Avery', time: 'Oct 12, 2023 · 10:45 AM', icon: '🔍' },
                { title: 'Internal Discussion Thread', actor: '2 new comments added regarding strategic investment', time: 'Oct 12, 2023 · 11:15 AM', icon: '💬' }
              ].map((log, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem', position: 'relative', paddingLeft: '1.5rem' }}>
                  {idx < 2 && <div style={{ position: 'absolute', left: '7px', top: '15px', bottom: '-25px', width: '2px', background: 'var(--glass-border)' }}></div>}
                  <div style={{ position: 'absolute', left: '0', top: '2px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--color-primary)', display: 'flex', alignItems: 'center', justifySelf: 'center', justifyContent: 'center', fontSize: '0.65rem' }}>
                    {log.icon}
                  </div>
                  <div>
                    <h5 style={{ fontSize: '0.875rem', fontWeight: '700', margin: 0 }}>{log.title}</h5>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{log.actor}</span>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{log.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ------------------ TAB 4: HISTORY / VERSION COMPARISON & EMAIL COMPOSER (Image 2 & 3) ------------------ */}
      {activeSubTab === 'history' && (
        <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
          
          {/* History Sub-View Toggle */}
          <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-primary)', fontWeight: '700', display: 'block' }}>Quotes &gt; QT-88291 &gt; Version History</span>
              <h3 style={{ fontSize: '1.65rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                {historyViewMode === 'comparison' ? 'Version Comparison' : 'Communication Center'}
              </h3>
            </div>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button 
                className="btn btn-secondary" 
                onClick={() => setHistoryViewMode(historyViewMode === 'comparison' ? 'composer' : 'comparison')}
                style={{ fontSize: '0.85rem' }}
              >
                {historyViewMode === 'comparison' ? 'Open Communication Composer' : 'View Version History Comparison'}
              </button>
              {historyViewMode === 'comparison' ? (
                <>
                  <button className="btn btn-secondary" onClick={() => alert('Exporting Comparison...')} style={{ fontSize: '0.85rem' }}>
                    Export Comparison
                  </button>
                  <button className="btn btn-primary" onClick={() => alert('Latest Version Approved!')} style={{ background: 'var(--color-primary)', border: 'none', fontSize: '0.85rem' }}>
                    Approve Latest
                  </button>
                </>
              ) : (
                <button className="btn btn-secondary" onClick={() => alert('Opening PDF proposal download...')} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Download size={14} /> Preview PDF
                </button>
              )}
            </div>
          </div>

          {/* 4A. Version Comparison Side-by-Side View (Image 2) */}
          {historyViewMode === 'comparison' ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              
              {/* Column 1: Version 1.2 (Archived) */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', background: '#eaeaea', color: 'var(--text-secondary)', fontWeight: '700', borderRadius: '4px', textTransform: 'uppercase' }}>Archived</span>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '800', margin: '0.35rem 0 0.15rem 0' }}>Version 1.2</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Modified on Oct 14, 2023 by Sarah J.</span>
                  </div>
                  <button className="btn btn-secondary" onClick={() => alert('Version 1.2 restored!')} style={{ fontSize: '0.75rem', padding: '0.45rem 1rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Clock size={12} /> Restore
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.8rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Total Price</span>
                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.2rem' }}>$42,500.00</div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Net Margin</span>
                    <div style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.2rem' }}>24%</div>
                  </div>
                </div>

                <h5 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.05em' }}>Line Items</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {[
                    { name: 'Grand Ballroom Rental', desc: 'Full Day - Corporate Rate', val: '$12,000' },
                    { name: 'Premium AV Package', desc: 'Projectors, Audio, Live-stream', val: '$8,500' },
                    { name: 'Standard Stage Setup', desc: '4x4 Risers (Removed)', val: '$2,000', removed: true },
                    { name: 'Catering - Gold Tier', desc: '150 Guests - $133/pp', val: '$20,000' }
                  ].map((item, idx) => (
                    <div key={idx} style={{ 
                      display: 'flex', 
                      justifySelf: 'space-between', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      padding: '0.85rem 1rem', 
                      background: item.removed ? 'rgba(239,68,68,0.04)' : 'rgba(255,255,255,0.02)', 
                      border: '1px solid',
                      borderColor: item.removed ? 'rgba(239,68,68,0.15)' : 'var(--glass-border)',
                      borderRadius: '8px' 
                    }}>
                      <div>
                        <strong style={{ fontSize: '0.85rem', textDecoration: item.removed ? 'line-through' : 'none', color: item.removed ? '#ef4444' : 'var(--text-primary)' }}>{item.name}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
                      </div>
                      <span style={{ fontWeight: '700', fontSize: '0.85rem', color: item.removed ? '#ef4444' : 'var(--text-primary)' }}>{item.val}</span>
                    </div>
                  ))}
                </div>

                <h5 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.05em' }}>Terms & Conditions</h5>
                <div style={{ background: 'rgba(139,29,61,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '1rem', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div>• 50% deposit required upon signing.</div>
                  <div style={{ textDecoration: 'line-through', color: 'var(--text-muted)' }}>• Cancellation within 30 days forfeit 100% deposit.</div>
                  <div>• Liability insurance must be provided by client.</div>
                </div>
              </div>

              {/* Column 2: Version 1.3 (Current Latest Active) */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem', background: 'rgba(16,185,129,0.12)', color: 'var(--color-success)', fontWeight: '700', borderRadius: '4px', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                      ✓ Currently Active
                    </span>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: '800', margin: '0.35rem 0 0.15rem 0' }}>Version 1.3</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Modified Today, 10:45 AM by Admin</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--bg-primary)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.8rem' }}>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Total Price</span>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-success)' }}>$48,200.00</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--color-success)', fontWeight: '700' }}>+13.4%</span>
                    </div>
                  </div>
                  <div>
                    <span style={{ color: 'var(--text-secondary)' }}>Net Margin</span>
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
                      <span style={{ fontSize: '1.25rem', fontWeight: '800', color: 'var(--color-success)' }}>28%</span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--color-success)', fontWeight: '700' }}>+4%</span>
                    </div>
                  </div>
                </div>

                <h5 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.05em' }}>Line Items</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                  {[
                    { name: 'Grand Ballroom Rental', desc: 'Full Day - Corporate Rate', val: '$12,000' },
                    { name: 'Premium AV Package', desc: 'Projectors, Audio, Live-stream', val: '$8,500' },
                    { name: 'Signature Floral Arch', desc: 'Entrance Installation (New Item)', val: '$3,200', isNew: true },
                    { name: 'Custom Stage Branding', desc: 'Backdrop & Floor Vinyl (New Item)', val: '$4,500', isNew: true },
                    { name: 'Catering - Gold Tier', desc: '150 Guests - $133/pp', val: '$20,000' }
                  ].map((item, idx) => (
                    <div key={idx} style={{ 
                      display: 'flex', 
                      justifySelf: 'space-between', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      padding: '0.85rem 1rem', 
                      background: item.isNew ? 'rgba(16,185,129,0.04)' : 'rgba(255,255,255,0.02)', 
                      border: '1px solid',
                      borderColor: item.isNew ? 'rgba(16,185,129,0.15)' : 'var(--glass-border)',
                      borderRadius: '8px' 
                    }}>
                      <div>
                        <strong style={{ fontSize: '0.85rem', color: item.isNew ? 'var(--color-success)' : 'var(--text-primary)' }}>{item.name}</strong>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.desc}</div>
                      </div>
                      <span style={{ fontWeight: '700', fontSize: '0.85rem', color: item.isNew ? 'var(--color-success)' : 'var(--text-primary)' }}>{item.val}</span>
                    </div>
                  ))}
                </div>

                <h5 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.05em' }}>Terms & Conditions</h5>
                <div style={{ background: 'rgba(139,29,61,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px', padding: '1rem', fontSize: '0.8rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div>• 50% deposit required upon signing.</div>
                  <div style={{ color: 'var(--color-success)' }}>• Cancellation within 14 days forfeit 100% deposit (Relaxed from 30d).</div>
                  <div>• Liability insurance must be provided by client.</div>
                </div>
              </div>

            </div>
          ) : (
            /* 4B. Email Composer/Communication view (Image 3) */
            <div style={{ display: 'grid', gridTemplateColumns: '7fr 4fr', gap: '2rem' }}>
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '2rem' }}>
                <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.85rem', marginBottom: '1.5rem' }}>
                  {[
                    { id: 'email', label: 'Email', icon: Mail },
                    { id: 'whatsapp', label: 'WhatsApp', icon: MessageSquare },
                    { id: 'sms', label: 'SMS', icon: MessageSquare }
                  ].map(channel => {
                    const Icon = channel.icon;
                    return (
                      <button
                        key={channel.id}
                        onClick={() => setActiveEmailTab(channel.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          borderBottom: activeEmailTab === channel.id ? '2px solid var(--color-primary)' : '2px solid transparent',
                          color: activeEmailTab === channel.id ? 'var(--color-primary)' : 'var(--text-secondary)',
                          fontWeight: activeEmailTab === channel.id ? '700' : '500',
                          paddingBottom: '0.5rem',
                          cursor: 'pointer',
                          fontSize: '0.85rem',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        <Icon size={14} /> {channel.label}
                      </button>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', minWidth: '60px' }}>To:</span>
                    <div style={{ background: 'var(--bg-primary)', padding: '0.25rem 0.75rem', borderRadius: '20px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
                      <span>{emailTo}</span>
                      <button onClick={() => setEmailTo('')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontWeight: 'bold' }}>×</button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', minWidth: '60px' }}>Subject:</span>
                    <input 
                      type="text" 
                      value={emailSubject}
                      onChange={e => setEmailSubject(e.target.value)}
                      style={{ border: 'none', outline: 'none', flex: 1, fontSize: '0.85rem', color: 'var(--text-primary)' }}
                    />
                  </div>

                  <textarea 
                    value={emailBody}
                    onChange={e => setEmailBody(e.target.value)}
                    style={{
                      background: '#f8fafc',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '12px',
                      padding: '1.5rem',
                      minHeight: '240px',
                      fontSize: '0.9rem',
                      lineHeight: '1.6',
                      fontFamily: 'var(--font-body)',
                      color: 'var(--text-primary)',
                      outline: 'none',
                      resize: 'vertical'
                    }}
                  />

                  <div style={{ display: 'flex', alignItems: 'center', justifySelf: 'space-between', justifyContent: 'space-between', padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '12px', background: '#f8fafc' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '40px', height: '40px', background: 'rgba(239,68,68,0.08)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ef4444' }}>
                        <FileText size={20} />
                      </div>
                      <div>
                        <strong style={{ fontSize: '0.85rem', display: 'block', color: 'var(--text-primary)' }}>Summer_Gala_Proposal_v2.pdf</strong>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>2.4 MB · PDF Document</span>
                      </div>
                    </div>
                    <button className="icon-button" style={{ border: '1px solid var(--glass-border)', padding: '0.4rem', borderRadius: '50%' }}><Download size={14} /></button>
                  </div>

                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                      <button className="icon-button" style={{ fontWeight: 'bold', fontSize: '1rem', width: '28px', height: '28px' }}>B</button>
                      <button className="icon-button" style={{ fontStyle: 'italic', fontSize: '1rem', width: '28px', height: '28px' }}>I</button>
                      <button className="icon-button" style={{ textDecoration: 'underline', fontSize: '1rem', width: '28px', height: '28px' }}>U</button>
                    </div>

                    <div style={{ display: 'flex', gap: '0.75rem' }}>
                      <button className="btn btn-secondary" style={{ padding: '0.55rem 1.25rem', fontSize: '0.85rem' }}>
                        <Clock size={13} /> Schedule for Later
                      </button>
                      <button className="btn btn-primary" onClick={() => alert('Proposal Email Dispatched!')} style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%)', border: 'none', padding: '0.55rem 1.5rem', fontSize: '0.85rem' }}>
                        Send Now <Send size={13} style={{ marginLeft: '4px' }} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right side templates */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.5rem' }}>
                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                    <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Templates</h4>
                    <Plus size={16} style={{ color: 'var(--color-primary)', cursor: 'pointer' }} />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {emailTemplatesList.map(template => (
                      <div 
                        key={template.id} 
                        onClick={() => {
                          setSelectedEmailTemplate(template.id);
                          if (template.id === 'first_draft') {
                            setEmailSubject('Event Proposal: Draft Quotation details');
                            setEmailBody('Dear Client, here is our initial proposal outline...');
                          } else {
                            setEmailSubject('Quotation for Summer Corporate Gala 2024 - EventHub360');
                            setEmailBody(`Dear Marcus,\n\nIt was a pleasure discussing the Summer Corporate Gala with your team earlier this week. Following our conversation, I am delighted to present the revised quotation for the EventHub360 full-service package...`);
                          }
                        }}
                        style={{
                          padding: '1rem',
                          borderRadius: '10px',
                          border: '1px solid',
                          borderColor: selectedEmailTemplate === template.id ? 'var(--color-primary)' : 'var(--glass-border)',
                          background: selectedEmailTemplate === template.id ? 'rgba(139, 29, 61, 0.03)' : '#ffffff',
                          cursor: 'pointer',
                          transition: 'var(--transition-fast)'
                        }}
                      >
                        <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                          <strong style={{ fontSize: '0.85rem', color: selectedEmailTemplate === template.id ? 'var(--color-primary)' : 'var(--text-primary)' }}>{template.title}</strong>
                          {selectedEmailTemplate === template.id && <Check size={14} style={{ color: 'var(--color-primary)' }} />}
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', margin: '0.25rem 0 0 0', lineHeight: '1.3' }}>{template.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-card" style={{ background: 'var(--color-primary)', color: '#ffffff', borderRadius: '16px', padding: '1.75rem', border: 'none', boxShadow: '0 8px 30px rgba(139, 29, 61, 0.15)' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '1rem' }}>Send Readiness</span>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
                    <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem' }}>
                      <span>Quote Status</span>
                      <span style={{ background: 'rgba(255,255,255,0.15)', padding: '0.1rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700' }}>READY</span>
                    </div>
                    <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.75rem' }}>
                      <span>Attachment Check</span>
                      <ShieldCheck size={16} style={{ color: '#34d399' }} />
                    </div>
                  </div>

                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.85)', lineHeight: '1.4', margin: 0 }}>
                    The PDF was generated 12 minutes ago. All line items are currently locked for sending.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ------------------ MILESTONE REACHED SUCCESS SCREEN (Image 1) ------------------ */}
      {activeSubTab === 'booking_success' && (
        <div style={{ animation: 'fadeIn 0.4s ease-out', position: 'relative' }}>
          {/* Active Confetti effect! */}
          <Confetti />

          {/* Green Milestone Alert Banner */}
          <div style={{ 
            background: '#34a853', 
            borderRadius: '16px', 
            color: '#ffffff', 
            padding: '2.25rem', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginBottom: '2.5rem',
            boxShadow: '0 10px 25px rgba(52, 168, 83, 0.15)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Soft decorative background circles */}
            <div style={{ position: 'absolute', right: '-20px', width: '200px', height: '200px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }}></div>
            
            <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CheckCircle size={22} style={{ color: '#ffffff' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', maxWidth: '600px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(255,255,255,0.85)' }}>Milestone Reached</span>
                <h4 style={{ fontSize: '1.25rem', fontWeight: '800', margin: 0 }}>Quotation Accepted by Client!</h4>
                <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', lineHeight: '1.4', margin: 0 }}>
                  The client has digitally signed Proposal #QT-8821. You are now ready to finalize the booking and initialize the event operations workflow.
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'right', position: 'relative', zIndex: 1 }}>
              <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.75)', textTransform: 'uppercase', display: 'block', fontWeight: '700' }}>Reference ID</span>
              <strong style={{ fontSize: '1.2rem', fontFamily: 'var(--font-title)', display: 'block', marginTop: '0.2rem' }}>QT-8821-2024</strong>
            </div>
          </div>

          {/* Grid Layout below Banner */}
          <div style={{ display: 'grid', gridTemplateColumns: '7fr 4fr', gap: '2rem' }}>
            
            {/* Left Content Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Value and Date Summary Cards side-by-side */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Total value card */}
                <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700' }}>Total Quote Value</span>
                  <div style={{ fontSize: '1.85rem', fontWeight: '800', color: 'var(--color-primary)', marginTop: '0.5rem', fontFamily: 'var(--font-title)' }}>$142,500.00</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-success)', fontSize: '0.8rem', fontWeight: '600', marginTop: '0.75rem' }}>
                    <ShieldCheck size={14} /> ✓ 10% Deposit Received
                  </div>
                </div>

                {/* Event date card */}
                <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700' }}>Event Date</span>
                  <div style={{ fontSize: '1.15rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.5rem' }}>September 24, 2024</div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'block', marginTop: '0.15rem' }}>Lakeside Pavilion & Resort</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-secondary)', fontSize: '0.775rem', marginTop: '0.75rem' }}>
                    <Clock size={12} /> 154 Days Remaining
                  </div>
                </div>
              </div>

              {/* Primary Vendor List */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '2rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
                    Primary Vendor List
                  </h3>
                  <span style={{ fontSize: '0.7rem', padding: '0.2rem 0.5rem', background: 'var(--color-primary-glow)', color: 'var(--color-primary)', borderRadius: '20px', fontWeight: '700', textTransform: 'uppercase' }}>6 Vendors Total</span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                  {[
                    { name: 'Elite Catering Co.', desc: 'Gastronomy & Beverage Services', cost: '$42,000', icon: '🍽️' },
                    { name: 'Lumina Lighting & Sound', desc: 'Audio-Visual Production', cost: '$28,500', icon: '🔉' },
                    { name: 'Bloom & Stem Artistry', desc: 'Floral Design & Decor', cost: '$18,200', icon: '💐' }
                  ].map((vendor, idx) => (
                    <div key={idx} style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '12px' }}>
                      <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem' }}>
                          {vendor.icon}
                        </div>
                        <div>
                          <strong style={{ fontSize: '0.875rem', display: 'block', color: 'var(--text-primary)' }}>{vendor.name}</strong>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{vendor.desc}</span>
                        </div>
                      </div>
                      <strong style={{ fontSize: '0.9rem', color: 'var(--color-primary)' }}>{vendor.cost}</strong>
                    </div>
                  ))}
                </div>

                <div style={{ textSelf: 'center', textAlign: 'center' }}>
                  <button className="btn btn-secondary" onClick={() => alert('Loading all allocated suppliers list...')} style={{ border: 'none', color: 'var(--color-primary)', fontWeight: 'bold' }}>
                    View All Vendors ➔
                  </button>
                </div>
              </div>

            </div>

            {/* Right Action Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Workflow Activation Box */}
              <div className="glass-card glow" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700', display: 'block', marginBottom: '1.25rem' }}>Workflow Activation</span>
                
                <button 
                  className="btn btn-primary" 
                  onClick={() => alert('Confirmed: Final operational booking instantiated.')}
                  style={{ 
                    width: '100%', 
                    justifyContent: 'center', 
                    padding: '1.25rem', 
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #e05e36 0%, #c12929 100%)', 
                    border: 'none', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    gap: '0.15rem',
                    boxShadow: '0 8px 25px rgba(224, 94, 54, 0.25)'
                  }}
                >
                  <strong style={{ fontSize: '0.95rem', color: '#ffffff' }}>Generate Final Booking</strong>
                  <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.85)' }}>and Create Operational Event</span>
                </button>

                <h5 style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', marginTop: '2rem', marginBottom: '1rem', letterSpacing: '0.05em' }}>Secondary Actions</h5>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {[
                    { label: 'Assign Project Team', icon: Users },
                    { label: 'Notify Finance Department', icon: Layers },
                    { label: 'Download Signed Contract', icon: FileDown }
                  ].map((act, idx) => {
                    const Icon = act.icon;
                    return (
                      <button key={idx} onClick={() => alert(`${act.label} initiated.`)} style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', padding: '0.85rem 1rem', background: '#ffffff', border: '1px solid var(--glass-border)', borderRadius: '8px', cursor: 'pointer', transition: 'var(--transition-fast)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', fontSize: '0.825rem', fontWeight: '600', color: 'var(--text-primary)' }}>
                          <Icon size={14} style={{ color: 'var(--color-primary)' }} />
                          {act.label}
                        </span>
                        <ChevronRight size={14} style={{ color: 'var(--text-muted)' }} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Info Block */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--color-primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🏢</div>
                  <div>
                    <strong style={{ fontSize: '0.9rem', display: 'block', color: 'var(--text-primary)' }}>Global Horizon Corp</strong>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Key Account: Annual Gala</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', background: 'rgba(139, 29, 61, 0.03)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '0.75rem 1rem' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'var(--color-primary)', color: '#ffffff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 'bold' }}>SJ</div>
                  <div>
                    <strong style={{ fontSize: '0.8rem', display: 'block', color: 'var(--text-primary)' }}>Sarah Jenkins</strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Lead Event Coordinator</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ------------------ TAB 5: ACTIVE QUOTATION BUILDER EDITOR ------------------ */}
      {activeSubTab === 'editor' && (
        <div style={{ animation: 'fadeIn 0.3s' }}>
          <div className="view-header" style={{ border: 'none', padding: 0 }}>
            <div>
              <h3>Quotation Editor Desk</h3>
              <p className="view-description">Cost-sheet pricing, margin guardrails, and digital e-signature acceptance</p>
            </div>
            <button className="btn btn-secondary" onClick={() => setShowProposalPreview(!showProposalPreview)}>
              {showProposalPreview ? "Edit Pricing Sheet" : "Preview Digital Proposal"}
            </button>
          </div>

          {!showProposalPreview ? (
            <div className="quote-layout">
              {/* Left panel: Build Quote */}
              <div className="glass-card">
                <h3>Line Item Quotation</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Link to sales enquiry & add package items</p>

                <div className="form-group" style={{ maxWidth: '300px' }}>
                  <label>Select Contact Enquiry</label>
                  <select className="form-control" value={selectedLeadId} onChange={e => setSelectedLeadId(e.target.value)}>
                    <option value="">Create without Lead association</option>
                    {leads.map(l => (
                      <option key={l.lead_id} value={l.lead_id}>{l.contact_name} ({l.event_type})</option>
                    ))}
                  </select>
                </div>

                <div className="table-container">
                  <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                    <thead>
                      <tr>
                        <th style={{ width: '40%' }}>Description</th>
                        <th>Qty</th>
                        <th>Cost (Internal)</th>
                        <th>Sell Rate</th>
                        <th>Total Sell</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {quoteLines.map((line, idx) => (
                        <tr key={idx}>
                          <td>
                            <input 
                              type="text" className="form-control" style={{ padding: '0.4rem', fontSize: '0.85rem' }}
                              value={line.name} onChange={e => updateLine(idx, 'name', e.target.value)}
                            />
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{line.category}</span>
                          </td>
                          <td>
                            <input 
                              type="number" className="form-control" style={{ padding: '0.4rem', width: '60px', fontSize: '0.85rem' }}
                              value={line.qty} onChange={e => updateLine(idx, 'qty', e.target.value)}
                            />
                          </td>
                          <td>
                            <input 
                              type="number" className="form-control" style={{ padding: '0.4rem', width: '100px', fontSize: '0.85rem' }}
                              value={line.cost} onChange={e => updateLine(idx, 'cost', e.target.value)}
                            />
                          </td>
                          <td>
                            <input 
                              type="number" className="form-control" style={{ padding: '0.4rem', width: '100px', fontSize: '0.85rem' }}
                              value={line.rate} onChange={e => updateLine(idx, 'rate', e.target.value)}
                            />
                          </td>
                          <td style={{ fontWeight: '600' }}>
                            ₹{(line.rate * line.qty).toLocaleString('en-IN')}
                          </td>
                          <td>
                            <button className="icon-button" style={{ color: 'var(--color-danger)' }} onClick={() => removeLine(idx)}>
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1rem' }}>
                  <button className="btn btn-secondary" onClick={addCustomLine}>
                    <Plus size={14} /> Add Custom Line
                  </button>
                  <button className="btn btn-primary" onClick={() => { setHistoryViewMode('composer'); setActiveSubTab('history'); }} style={{ background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)', border: 'none' }}>
                    Go to Dispatch
                  </button>
                </div>
              </div>

              {/* Right Panel: Catalog Discovery & Pricing calculations */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div className="glass-card">
                  <h3>Service Catalog Items</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>Click to append onto pricing sheet</p>
                  
                  <div className="catalog-list">
                    {catalogItems.map(item => (
                      <div className="catalog-item" key={item.id}>
                        <div className="catalog-item-info">
                          <h4>{item.name}</h4>
                          <span>{item.category} · Cost: ₹{item.cost}/{item.unit} · Sell: ₹{item.rate}</span>
                        </div>
                        <button className="icon-button" style={{ color: 'var(--color-primary)' }} onClick={() => addItemFromCatalog(item)}>
                          <Plus size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calculations & Profit Margin Card */}
                <div className="glass-card glow">
                  <h3>Proposal Financials</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1rem', fontSize: '0.9rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Itemized Total (Cost):</span>
                      <span>₹{totalCost.toLocaleString('en-IN')}</span>
                    </div>
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Itemized Total (Sell):</span>
                      <span>₹{rawSubtotal.toLocaleString('en-IN')}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Apply Discount (%):</span>
                      <input 
                        type="number" className="form-control" style={{ width: '70px', padding: '0.2rem 0.5rem', textAlign: 'right', fontSize: '0.85rem' }} 
                        value={discountPercent} onChange={e => setDiscountPercent(Number(e.target.value) || 0)} min="0" max="100"
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>Taxable Subtotal:</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                      <span style={{ color: 'var(--text-secondary)' }}>GST Tax Rate (%):</span>
                      <select 
                        className="form-control" style={{ width: '80px', padding: '0.2rem 0.5rem', fontSize: '0.85rem' }}
                        value={taxRate} onChange={e => setTaxRate(Number(e.target.value))}
                      >
                        <option value="0">0% Excl</option>
                        <option value="5">5% GST</option>
                        <option value="12">12% GST</option>
                        <option value="18">18% GST</option>
                        <option value="28">28% GST</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.15rem', fontWeight: '700' }}>
                      <span>Grand Total (incl GST):</span>
                      <span style={{ color: 'var(--color-primary)' }}>₹{Math.round(totalVal).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  {/* Profitability Guardrail Alert (FR-QTN-008) */}
                  <div className="margin-banner" style={{
                    background: isMarginWarning ? 'rgba(239, 68, 68, 0.12)' : 'rgba(16, 185, 129, 0.12)',
                    borderColor: isMarginWarning ? 'rgba(239, 68, 68, 0.3)' : 'rgba(16, 185, 129, 0.3)'
                  }}>
                    <div>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Expected Profit Margin</span>
                      <h4 style={{ color: isMarginWarning ? 'var(--color-danger)' : 'var(--color-success)', fontFamily: 'var(--font-title)' }}>
                        ₹{marginVal.toLocaleString('en-IN')} ({marginPercent.toFixed(1)}%)
                      </h4>
                    </div>
                    {isMarginWarning ? (
                      <AlertTriangle size={24} color="var(--color-danger)" title="Margin below 25% floor! Approvals required." />
                    ) : (
                      <ShieldCheck size={24} color="var(--color-success)" />
                    )}
                  </div>
                  
                  {isMarginWarning && (
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-danger)', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <AlertTriangle size={12} /> Super Admin / Owner approval required before proposal locks.
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Digital Proposal Preview (Client Portal Simulator) */
            <div className="glass-card glow" style={{ maxWidth: '850px', margin: '0 auto', animation: 'fadeIn 0.3s' }}>
              <div>
                {/* Fake PDF Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--glass-border)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
                  <div>
                    <h1 style={{ fontSize: '1.75rem', color: 'var(--color-primary)', fontWeight: '800' }}>EVENTHUB 360 PROPOSAL</h1>
                    <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Proposal Ref: EH-QTN-2026-928</span>
                  </div>
                  <div style={{ alignSelf: 'flex-end', textAlign: 'right' }}>
                    <h4 style={{ fontSize: '1rem' }}>Grand Plaza & Resorts Group</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Udaipur Main Rd, Rajasthan</span>
                  </div>
                </div>

                {/* Client Info */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem', fontSize: '0.9rem' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Prepared For</span>
                    <h4 style={{ fontSize: '1.15rem', color: 'var(--color-primary)', marginTop: '0.25rem' }}>
                      {leads.find(l => l.lead_id === Number(selectedLeadId))?.contact_name || 'Valued Client'}
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      Enquiry for {leads.find(l => l.lead_id === Number(selectedLeadId))?.event_type || 'Wedding'} planning. Scheduled Date: {leads.find(l => l.lead_id === Number(selectedLeadId))?.event_date || 'TBD'}
                    </p>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Terms & Inclusions</span>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
                      Rates valid for 14 days. Advance deposit of ₹1,50,000 required to lock rooms and resort lawn slots. Taxes calculated as per GST rules.
                    </p>
                  </div>
                </div>

                {/* Items List */}
                <div style={{ border: '1px solid var(--glass-border)', borderRadius: '8px', overflow: 'hidden', marginBottom: '2rem' }}>
                  <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                    <thead style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <tr>
                        <th>Service Details</th>
                        <th>Quantity</th>
                        <th style={{ textAlign: 'right' }}>Unit Rate</th>
                        <th style={{ textAlign: 'right' }}>Net Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {quoteLines.map((line, idx) => (
                        <tr key={idx}>
                          <td style={{ fontWeight: '600' }}>
                            {line.name}
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>{line.category}</div>
                          </td>
                          <td>{line.qty}</td>
                          <td style={{ textAlign: 'right' }}>₹{line.rate.toLocaleString('en-IN')}</td>
                          <td style={{ textAlign: 'right', fontWeight: '600' }}>₹{(line.rate * line.qty).toLocaleString('en-IN')}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Totals Box */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', marginBottom: '2.5rem', fontSize: '0.9rem' }}>
                  <div style={{ display: 'flex', width: '300px', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Itemized Subtotal:</span>
                    <span>₹{rawSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', width: '300px', justifyContent: 'space-between', color: 'var(--color-danger)' }}>
                      <span>Discounts ({discountPercent}%):</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', width: '300px', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>GST ({taxRate}%):</span>
                    <span>₹{taxAmount.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', width: '300px', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '800', borderTop: '1px solid rgba(0,0,0,0.1)', paddingTop: '0.5rem' }}>
                    <span>Grand Total:</span>
                    <span style={{ color: 'var(--color-primary)' }}>₹{Math.round(totalVal).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Digital E-Signature Acceptance Desk */}
                <div style={{ background: 'rgba(139, 29, 61, 0.04)', border: '1px dashed rgba(139, 29, 61, 0.3)', borderRadius: '12px', padding: '1.5rem' }}>
                  <h4 style={{ color: 'var(--color-primary)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ShieldCheck size={16} /> Client digital agreement sign-off
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    By typing your full name below, you confirm acceptance of this event brief, pricing, and resort terms of deposit schedules.
                  </p>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <input 
                      type="text" className="form-control" style={{ maxWidth: '300px' }} placeholder="Type name (e.g. Priya Patel)"
                      value={signatureName} onChange={e => setSignatureName(e.target.value)}
                    />
                    <button className="btn btn-primary" onClick={handleDigitalAcceptance} disabled={!signatureName.trim()} style={{ background: 'var(--color-primary)', border: 'none' }}>
                      Sign & Confirm Booking
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );

  // Editor Actions
  function addItemFromCatalog(item) {
    const existing = quoteLines.find(line => line.catalogId === item.id);
    if (existing) {
      setQuoteLines(quoteLines.map(line => 
        line.catalogId === item.id ? { ...line, qty: line.qty + 1 } : line
      ));
    } else {
      setQuoteLines([...quoteLines, {
        catalogId: item.id,
        name: item.name,
        category: item.category,
        qty: 1,
        cost: item.cost,
        rate: item.rate
      }]);
    }
  }

  function addCustomLine() {
    setQuoteLines([...quoteLines, {
      catalogId: null,
      name: 'Custom Event Service / Item',
      category: 'Other',
      qty: 1,
      cost: 0,
      rate: 0
    }]);
  }

  function updateLine(index, field, value) {
    setQuoteLines(quoteLines.map((line, idx) => {
      if (idx === index) {
        let updatedVal = value;
        if (field === 'qty' || field === 'rate' || field === 'cost') {
          updatedVal = Number(value) || 0;
        }
        return { ...line, [field]: updatedVal };
      }
      return line;
    }));
  }

  function removeLine(index) {
    setQuoteLines(quoteLines.filter((_, idx) => idx !== index));
  }

  function handleDigitalAcceptance() {
    if (!signatureName.trim()) return;
    const lead = leads.find(l => l.lead_id === Number(selectedLeadId));
    const newBookingRef = `EH-BKG-${Date.now().toString().slice(-4)}`;
    const newBkg = {
      booking_id: Date.now(),
      booking_ref: newBookingRef,
      client_name: lead ? lead.contact_name : signatureName,
      event_type: lead ? lead.event_type : 'Wedding',
      event_date: lead ? lead.event_date : new Date().toISOString().split('T')[0],
      venue_name: lead ? lead.venue_preference : 'Selected Resort Wing',
      total_amount: Math.round(totalVal),
      paid_amount: 150000,
      status: 'Confirmed',
      lead_id: lead ? lead.lead_id : null,
      hold_expires_at: null
    };

    setBookings([newBkg, ...bookings]);

    if (lead) {
      setLeads(leads.map(l => 
        l.lead_id === lead.lead_id ? { ...l, stage: 'Won' } : l
      ));
    }
    
    // Redirect to Booking Success Screen!
    setActiveSubTab('booking_success');
    setShowProposalPreview(false);
  }
}
