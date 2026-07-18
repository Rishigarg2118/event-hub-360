import React, { useState } from 'react';
import { initialBookings } from '../mockData';
import { Calendar, User, FileText, ChevronRight, Check } from 'lucide-react';

export default function BanquetMgmt({ userRole }) {
  const [activeTab, setActiveTab] = useState('halls');
  const [selectedBEO, setSelectedBEO] = useState({
    hall: 'Amber Grand Ballroom',
    capacity: 250,
    setupType: 'Cluster Style',
    menuType: 'Premium Indo-Mughlai Buffet',
    liveCounters: 'Chaats & Tawa Fry, Live Jalebi Counter',
    specialInstructions: 'Provide stage lighting, centerpieces on tables, food service to begin at 19:30 sharp.'
  });

  const halls = [
    { name: 'Amber Grand Ballroom', maxCapacity: 400, layouts: 'Theatre, Cluster, U-Shape', status: 'Booked today' },
    { name: 'Emerald Banquet Hall', maxCapacity: 200, layouts: 'Cluster, Banquet Lounge', status: 'Available' },
    { name: 'Sapphire Lawn', maxCapacity: 600, layouts: 'Outdoor Lawn Reception', status: 'Available' }
  ];

  return (
    <div className="banquet-mgmt-view">
      <div className="view-header">
        <div>
          <h2>Banquet & Venue Operations</h2>
          <p className="view-description">Hall capacity trackers, Banquet Event Orders (BEO) prospectuses, and catering setups</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button className={`btn ${activeTab === 'halls' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('halls')}>
            Banquet Halls
          </button>
          <button className={`btn ${activeTab === 'beo' ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setActiveTab('beo')}>
            BEO Generator
          </button>
        </div>
      </div>

      {activeTab === 'halls' ? (
        <div className="charts-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          {halls.map((hall, idx) => (
            <div className="glass-card glow" key={idx}>
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--color-primary)' }}>{hall.name}</h3>
                <span style={{
                  padding: '0.15rem 0.4rem',
                  fontSize: '0.7rem',
                  borderRadius: '4px',
                  background: hall.status === 'Available' ? 'rgba(16,185,129,0.15)' : 'var(--color-primary-glow)',
                  color: hall.status === 'Available' ? 'var(--color-success)' : 'var(--color-primary)'
                }}>{hall.status}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <div>Max Standing Capacity: <strong style={{ color: 'var(--text-primary)' }}>{hall.maxCapacity} Pax</strong></div>
                <div>Supported Layouts: <span>{hall.layouts}</span></div>
              </div>
              <button className="btn btn-secondary" style={{ width: '100%', marginTop: '1.5rem', justifyContent: 'center' }} onClick={() => setActiveTab('beo')}>
                Configure Setup Order <ChevronRight size={14} />
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* BEO Prospectus Generator Card */
        <div className="glass-card glow" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'flex', borderBottom: '2px solid rgba(255,255,255,0.05)', paddingBottom: '1.25rem', marginBottom: '1.5rem', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={22} color="var(--color-primary)" />
            <div>
              <h3>Banquet Event Order (BEO) Prospectus</h3>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>SAC SAC Code: 996311 · F&B Banquet Directive</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="custom-form">
            <div className="form-group">
              <label>Select Banquet Hall</label>
              <select className="form-control" value={selectedBEO.hall} onChange={e => setSelectedBEO({...selectedBEO, hall: e.target.value})}>
                <option value="Amber Grand Ballroom">Amber Grand Ballroom</option>
                <option value="Emerald Banquet Hall">Emerald Banquet Hall</option>
                <option value="Sapphire Lawn">Sapphire Lawn</option>
              </select>
            </div>

            <div className="form-group">
              <label>Layout Setup Style</label>
              <select className="form-control" value={selectedBEO.setupType} onChange={e => setSelectedBEO({...selectedBEO, setupType: e.target.value})}>
                <option value="Cluster Style">Cluster Style (Round tables of 8)</option>
                <option value="Theatre Style">Theatre Style (Row seating)</option>
                <option value="U-Shape Style">U-Shape Board Room Setup</option>
                <option value="Outdoor Banquet Reception">Outdoor Banquet Reception Layout</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div className="form-group">
              <label>Expected headcount (Guests)</label>
              <input 
                type="number" className="form-control" value={selectedBEO.capacity} 
                onChange={e => setSelectedBEO({...selectedBEO, capacity: Number(e.target.value) || 0})}
              />
            </div>
            <div className="form-group">
              <label>Buffet Menu Package Category</label>
              <select className="form-control" value={selectedBEO.menuType} onChange={e => setSelectedBEO({...selectedBEO, menuType: e.target.value})}>
                <option value="Premium Indo-Mughlai Buffet">Premium Indo-Mughlai Buffet (₹3,500/pax)</option>
                <option value="Traditional South Indian Banquet">Traditional South Indian Satvik (On leaf - ₹1,800/pax)</option>
                <option value="Continental & Italian Cocktail Dinner">Continental & Italian Gourmet (₹4,200/pax)</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Live Counters & Add-on Appetizers</label>
            <input 
              type="text" className="form-control" value={selectedBEO.liveCounters} 
              onChange={e => setSelectedBEO({...selectedBEO, liveCounters: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>Special Instructions for Catering & Banquet Captain</label>
            <textarea 
              className="form-control" rows="3" value={selectedBEO.specialInstructions}
              onChange={e => setSelectedBEO({...selectedBEO, specialInstructions: e.target.value})}
            ></textarea>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.25rem', marginTop: '1.5rem' }}>
            <button className="btn btn-secondary" onClick={() => alert("BEO brief sent to F&B kitchen captain!")}>
              Email Kitchen Staff
            </button>
            <button className="btn btn-primary" onClick={() => alert("BEO locked and attached to active event brief!")}>
              Lock & Issue BEO
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
