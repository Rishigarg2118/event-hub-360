import React, { useState } from 'react';
import { Plane, MapPin, Plus, Trash2, Calendar, Award } from 'lucide-react';

export default function TourismMgmt({ userRole }) {
  const [packages, setPackages] = useState([
    { id: 1, title: 'Spiritual Luxury Himalayan Tour', duration: '9 Nights / 10 Days', route: 'Rishikesh → Kedarnath → Badrinath', pricePerPax: 85000, departures: 'Oct 05, Oct 20' },
    { id: 2, title: 'Royal Rajasthan Heritage Cruise', duration: '6 Nights / 7 Days', route: 'Jaipur → Jodhpur → Udaipur', pricePerPax: 65000, departures: 'Nov 12, Dec 01' }
  ]);
  const [selectedPkgIdx, setSelectedPkgIdx] = useState(0);
  const [customDays, setCustomDays] = useState([
    { day: 1, title: 'Arrival & Evening Ganga Aarti', desc: 'Private transfer from Dehradun airport to resort. Attend spiritual ritual at Triveni Ghat.' },
    { day: 2, title: 'Yoga Rhythms & Local Trails', desc: 'Morning meditation session. Guided tour of Lakshman Jhula and Beatles Ashram.' }
  ]);
  const [newDayTitle, setNewDayTitle] = useState('');
  const [newDayDesc, setNewDayDesc] = useState('');

  const activePkg = packages[selectedPkgIdx];

  const handleAddDay = (e) => {
    e.preventDefault();
    if (!newDayTitle.trim()) return;

    setCustomDays([
      ...customDays,
      {
        day: customDays.length + 1,
        title: newDayTitle,
        desc: newDayDesc
      }
    ]);

    setNewDayTitle('');
    setNewDayDesc('');
  };

  const canEdit = userRole !== 'client_guest';

  return (
    <div className="tourism-view">
      <div className="view-header">
        <div>
          <h2>Tourism, Packages & Itinerary Builder</h2>
          <p className="view-description">Build custom multi-day travel packages, coordinate suppliers, and schedule departures</p>
        </div>
      </div>

      <div className="charts-grid" style={{ gridTemplateColumns: '1fr 1.2fr' }}>
        {/* Left Panel: Packages & Departures */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card">
            <h3>Active Tour Packages</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Fixed and customizable luxury routes</p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {packages.map((pkg, idx) => (
                <div 
                  key={pkg.id} 
                  onClick={() => setSelectedPkgIdx(idx)}
                  className={`catalog-item ${selectedPkgIdx === idx ? 'active' : ''}`}
                  style={{
                    cursor: 'pointer',
                    background: selectedPkgIdx === idx ? 'var(--color-primary-glow)' : 'rgba(255,255,255,0.01)',
                    borderColor: selectedPkgIdx === idx ? 'var(--color-primary)' : 'var(--glass-border)'
                  }}
                >
                  <div className="catalog-item-info">
                    <h4>{pkg.title}</h4>
                    <span>{pkg.duration} · Route: {pkg.route}</span>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-success)', marginTop: '0.25rem', fontWeight: 'bold' }}>
                      Starts from ₹{pkg.pricePerPax.toLocaleString('en-IN')}/pax
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Group departures slots */}
          <div className="glass-card">
            <h3>Upcoming Departures Manifest</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', borderRadius: '6px', fontSize: '0.85rem' }}>
                <div>
                  <strong>Oct 05 Departure</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Himalayan spiritual tour</div>
                </div>
                <div style={{ textSelf: 'flex-end', textAlign: 'right' }}>
                  <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>32 Confirmed</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>3 slots remaining</div>
                </div>
              </div>

              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', padding: '0.75rem 1rem', background: 'rgba(255,255,255,0.01)', border: '1px solid var(--glass-border)', borderRadius: '6px', fontSize: '0.85rem' }}>
                <div>
                  <strong>Nov 12 Departure</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Heritage Rajasthan Heritage Cruise</div>
                </div>
                <div style={{ textSelf: 'flex-end', textAlign: 'right' }}>
                  <span style={{ color: 'var(--color-success)', fontWeight: 'bold' }}>18 Confirmed</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>12 slots remaining</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Itinerary Day Builder */}
        <div className="glass-card glow">
          <div style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>DAY-WISE ITINERARY CREATOR</span>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--color-primary)', marginTop: '0.2rem' }}>{activePkg.title}</h3>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Estimated travel time: {activePkg.duration}</span>
          </div>

          {/* Render Days */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
            {customDays.map(item => (
              <div key={item.day} style={{ display: 'flex', gap: '1rem' }}>
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  background: 'var(--bg-tertiary)',
                  border: '1px solid var(--color-primary)',
                  color: 'var(--color-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.85rem',
                  fontWeight: '700',
                  flexShrink: 0
                }}>
                  D{item.day}
                </div>
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: '1.4' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Add Day Form */}
          {canEdit && (
            <form onSubmit={handleAddDay} style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.25rem' }}>
              <h4 style={{ fontSize: '0.9rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>Append Itinerary Activity</h4>
              <div className="form-group">
                <label>Day Activity Title</label>
                <input 
                  type="text" className="form-control" placeholder="Trekking to Temple Peak..." required
                  value={newDayTitle} onChange={e => setNewDayTitle(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Detailed description of logistics / hotels / meals</label>
                <textarea 
                  className="form-control" rows="2" placeholder="Include lunch hampers at base camp, VIP darshan passes..."
                  value={newDayDesc} onChange={e => setNewDayDesc(e.target.value)}
                ></textarea>
              </div>
              <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
                Append Day Activity
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
