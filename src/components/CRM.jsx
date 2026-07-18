import React, { useState } from 'react';
import { Plus, User, Mail, Phone, MapPin, DollarSign, Calendar, Info, X, ChevronRight, ChevronLeft } from 'lucide-react';

export default function CRM({ leads, setLeads, userRole }) {
  const [selectedLead, setSelectedLead] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newLead, setNewLead] = useState({
    contact_name: '',
    email: '',
    phone: '',
    source: 'Website Form',
    event_type: 'Wedding',
    event_date: '',
    budget: '',
    headcount: '',
    venue_preference: '',
    notes: ''
  });

  const stages = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation'];

  const handleAddLeadSubmit = (e) => {
    e.preventDefault();
    if (!newLead.contact_name) return;

    const leadToAdd = {
      ...newLead,
      lead_id: Date.now(),
      budget: Number(newLead.budget) || 0,
      headcount: Number(newLead.headcount) || 0,
      stage: 'New',
      owner: 'Current User'
    };

    setLeads([leadToAdd, ...leads]);
    setShowAddModal(false);
    setNewLead({
      contact_name: '',
      email: '',
      phone: '',
      source: 'Website Form',
      event_type: 'Wedding',
      event_date: '',
      budget: '',
      headcount: '',
      venue_preference: '',
      notes: ''
    });
  };

  const moveLead = (leadId, direction) => {
    setLeads(leads.map(lead => {
      if (lead.lead_id === leadId) {
        const currentIdx = stages.indexOf(lead.stage);
        let nextIdx = currentIdx + direction;
        if (nextIdx >= 0 && nextIdx < stages.length) {
          return { ...lead, stage: stages[nextIdx] };
        }
      }
      return lead;
    }));
    // Update active selection view too
    if (selectedLead && selectedLead.lead_id === leadId) {
      const currentIdx = stages.indexOf(selectedLead.stage);
      let nextIdx = currentIdx + direction;
      if (nextIdx >= 0 && nextIdx < stages.length) {
        setSelectedLead({ ...selectedLead, stage: stages[nextIdx] });
      }
    }
  };

  const canEdit = userRole !== 'client_guest' && userRole !== 'hotel_mgr';

  return (
    <div className="crm-view">
      <div className="view-header">
        <div>
          <h2>CRM & Lead Management</h2>
          <p className="view-description">Commercial enquiries funnel, round-robin assignments, and client profiles</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={16} /> New Enquiry
          </button>
        )}
      </div>

      {/* Kanban Board */}
      <div className="kanban-board">
        {stages.map(stage => {
          const stageLeads = leads.filter(l => l.stage === stage);
          return (
            <div className="kanban-column" key={stage}>
              <div className="kanban-column-header">
                <h3>{stage}</h3>
                <span className="kanban-column-count">{stageLeads.length}</span>
              </div>
              <div className="kanban-cards-container" style={{ minHeight: '400px' }}>
                {stageLeads.length === 0 ? (
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textAlign: 'center', padding: '2rem 0', border: '1px dashed rgba(255,255,255,0.03)', borderRadius: '4px' }}>
                    No Leads
                  </div>
                ) : (
                  stageLeads.map(lead => (
                    <div 
                      className="lead-card" 
                      key={lead.lead_id}
                      onClick={() => setSelectedLead(lead)}
                    >
                      <div className="lead-card-title">{lead.contact_name}</div>
                      <span className={`lead-card-type type-${lead.event_type.toLowerCase().split(' ')[0]}`}>
                        {lead.event_type}
                      </span>
                      <div className="lead-card-details">
                        <span><DollarSign size={10} style={{ display: 'inline', marginRight: '2px' }} /> ₹{(lead.budget/100000).toFixed(1)} Lakhs</span>
                        <span><Calendar size={10} style={{ display: 'inline', marginRight: '2px' }} /> {lead.event_date || 'TBD'}</span>
                      </div>
                      
                      {canEdit && (
                        <div className="lead-card-footer" onClick={(e) => e.stopPropagation()}>
                          <button 
                            className="icon-button" 
                            disabled={stage === 'New'} 
                            onClick={() => moveLead(lead.lead_id, -1)}
                            style={{ opacity: stage === 'New' ? 0.3 : 1, padding: '2px' }}
                          >
                            <ChevronLeft size={14} />
                          </button>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Move</span>
                          <button 
                            className="icon-button" 
                            disabled={stage === 'Negotiation'} 
                            onClick={() => moveLead(lead.lead_id, 1)}
                            style={{ opacity: stage === 'Negotiation' ? 0.3 : 1, padding: '2px' }}
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Lead Detail Panel (Overlay sidebar) */}
      {selectedLead && (
        <div className="modal-overlay" onClick={() => setSelectedLead(null)}>
          <div className="modal-content" style={{ maxWidth: '600px' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Enquiry Details</h3>
              <button className="icon-button" onClick={() => setSelectedLead(null)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontSize: '1.5rem', color: '#818cf8' }}>{selectedLead.contact_name}</h3>
                  <span className={`lead-card-type type-${selectedLead.event_type.toLowerCase().split(' ')[0]}`} style={{ fontSize: '0.85rem', padding: '0.2rem 0.6rem' }}>
                    {selectedLead.event_type}
                  </span>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Email Address</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', fontSize: '0.9rem' }}>
                      <Mail size={14} color="#818cf8" /> {selectedLead.email}
                    </div>
                  </div>
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Contact Phone</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', fontSize: '0.9rem' }}>
                      <Phone size={14} color="#818cf8" /> {selectedLead.phone}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="glass-card" style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Est. Budget</span>
                    <h4 style={{ color: 'var(--color-success)', marginTop: '0.25rem' }}>₹{(selectedLead.budget/100000).toFixed(1)} Lakhs</h4>
                  </div>
                  <div className="glass-card" style={{ padding: '0.75rem 1rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Event Date</span>
                    <h4 style={{ color: 'var(--color-info)', marginTop: '0.25rem' }}>{selectedLead.event_date || 'TBD'}</h4>
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Venue Preference</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem', fontSize: '0.925rem' }}>
                    <MapPin size={14} color="var(--color-accent)" /> {selectedLead.venue_preference || 'No Preference'}
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Funnel Stage Timeline</span>
                  <div style={{ display: 'flex', gap: '0.25rem', marginTop: '0.5rem' }}>
                    {stages.map((st, i) => {
                      const active = stages.indexOf(selectedLead.stage) >= i;
                      return (
                        <div key={st} style={{
                          flex: 1,
                          height: '6px',
                          borderRadius: '3px',
                          background: active ? 'var(--color-primary)' : 'rgba(255,255,255,0.05)'
                        }} title={st}></div>
                      );
                    })}
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    <span>New Enquiry</span>
                    <span>Active Negotiation</span>
                  </div>
                </div>

                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Architectural / Operational Notes</span>
                  <p style={{ background: 'rgba(0,0,0,0.2)', padding: '0.75rem 1rem', borderRadius: '6px', fontSize: '0.85rem', lineHeight: '1.4', marginTop: '0.25rem' }}>
                    {selectedLead.notes || 'No notes added yet.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedLead(null)}>Close Details</button>
              {canEdit && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-primary" onClick={() => moveLead(selectedLead.lead_id, 1)} disabled={selectedLead.stage === 'Negotiation'}>
                    Advance Pipeline
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="modal-overlay">
          <form className="modal-content" onSubmit={handleAddLeadSubmit}>
            <div className="modal-header">
              <h3>Capture New Lead Enquiry</h3>
              <button className="icon-button" type="button" onClick={() => setShowAddModal(false)}><X size={18} /></button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Contact Name</label>
                  <input 
                    type="text" className="form-control" placeholder="Priya Patel" required
                    value={newLead.contact_name} onChange={e => setNewLead({...newLead, contact_name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Event Classification</label>
                  <select 
                    className="form-control"
                    value={newLead.event_type} onChange={e => setNewLead({...newLead, event_type: e.target.value})}
                  >
                    <option value="Wedding">Wedding Event</option>
                    <option value="Corporate">Corporate Conference</option>
                    <option value="Tour">Tourism Departure</option>
                    <option value="Banquet">Banquet Hall Function</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Email ID</label>
                  <input 
                    type="email" className="form-control" placeholder="email@example.com"
                    value={newLead.email} onChange={e => setNewLead({...newLead, email: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input 
                    type="text" className="form-control" placeholder="+91 99999 88888"
                    value={newLead.phone} onChange={e => setNewLead({...newLead, phone: e.target.value})}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Indicative Budget (INR)</label>
                  <input 
                    type="number" className="form-control" placeholder="1500000"
                    value={newLead.budget} onChange={e => setNewLead({...newLead, budget: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Target Event Date</label>
                  <input 
                    type="date" className="form-control"
                    value={newLead.event_date} onChange={e => setNewLead({...newLead, event_date: e.target.value})}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Expected Headcount</label>
                  <input 
                    type="number" className="form-control" placeholder="150"
                    value={newLead.headcount} onChange={e => setNewLead({...newLead, headcount: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Venue Preference</label>
                  <input 
                    type="text" className="form-control" placeholder="Grand Lawn/Ballroom A"
                    value={newLead.venue_preference} onChange={e => setNewLead({...newLead, venue_preference: e.target.value})}
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Operational requirements / Special instructions</label>
                <textarea 
                  className="form-control" rows="3" placeholder="Needs buffet catering for 200, stage lights..."
                  value={newLead.notes} onChange={e => setNewLead({...newLead, notes: e.target.value})}
                ></textarea>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" type="button" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary" type="submit">Submit Enquiry</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
