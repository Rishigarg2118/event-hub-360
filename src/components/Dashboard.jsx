import React from 'react';
import { DollarSign, Calendar, BedDouble, ShieldCheck, TrendingUp, TrendingDown, Clock, UserPlus } from 'lucide-react';

export default function Dashboard({ bookings, leads, rooms, setView }) {
  // Compute basic stats
  const totalRevenue = bookings.reduce((sum, b) => sum + b.total_amount, 0);
  const totalPaid = bookings.reduce((sum, b) => sum + b.paid_amount, 0);
  const confirmedCount = bookings.filter(b => b.status === 'Confirmed').length;
  const occupiedCount = rooms.filter(r => r.status === 'Occupied').length;
  const occupancyRate = Math.round((occupiedCount / rooms.length) * 100);

  // Recent leads
  const recentLeads = leads.slice(0, 3);
  
  return (
    <div className="dashboard-view">
      <div className="view-header">
        <div>
          <h2>Executive Command Center</h2>
          <p className="view-description">Unified operations and financial metrics across all active branches</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary" onClick={() => setView('crm')}>
            <UserPlus size={16} /> Manage Leads
          </button>
          <button className="btn btn-primary" onClick={() => setView('quotation')}>
            <Clock size={16} /> Create Proposal
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="kpi-grid">
        <div className="glass-card kpi-card glow">
          <div className="kpi-info">
            <h4>Total Revenue Booking</h4>
            <p>₹{(totalRevenue / 100000).toFixed(1)}L</p>
            <div className="kpi-trend positive">
              <TrendingUp size={14} /> +12.4% vs last month
            </div>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8' }}>
            <DollarSign size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card glow">
          <div className="kpi-info">
            <h4>Active Bookings</h4>
            <p>{bookings.length}</p>
            <div className="kpi-trend positive">
              <TrendingUp size={14} /> {confirmedCount} Confirmed, {bookings.length - confirmedCount} Tentative
            </div>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(217, 70, 239, 0.1)', color: '#ec4899' }}>
            <Calendar size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card glow">
          <div className="kpi-info">
            <h4>Resort Room Occupancy</h4>
            <p>{occupancyRate}%</p>
            <div className="kpi-trend" style={{ color: '#06b6d4' }}>
              <BedDouble size={14} /> {occupiedCount} of {rooms.length} Rooms Filled
            </div>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4' }}>
            <BedDouble size={24} />
          </div>
        </div>

        <div className="glass-card kpi-card glow">
          <div className="kpi-info">
            <h4>Payment Auto-Reconciliation</h4>
            <p>{((totalPaid / totalRevenue) * 100).toFixed(0)}%</p>
            <div className="kpi-trend positive">
              <ShieldCheck size={14} /> ₹{(totalPaid / 100000).toFixed(1)}L Collected
            </div>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#10b981' }}>
            <ShieldCheck size={24} />
          </div>
        </div>
      </div>

      {/* Charts section */}
      <div className="charts-grid">
        {/* Sales performance line chart */}
        <div className="glass-card">
          <div className="chart-header">
            <h3>Sales Pipeline & Target Trends</h3>
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>FY 2026 Monthly Breakdown (INR Lakhs)</span>
          </div>
          <div className="chart-body">
            <svg viewBox="0 0 600 220" width="100%" height="100%">
              {/* Grid Lines */}
              <line x1="40" y1="20" x2="580" y2="20" stroke="rgba(255,255,255,0.05)" />
              <line x1="40" y1="70" x2="580" y2="70" stroke="rgba(255,255,255,0.05)" />
              <line x1="40" y1="120" x2="580" y2="120" stroke="rgba(255,255,255,0.05)" />
              <line x1="40" y1="170" x2="580" y2="170" stroke="rgba(255,255,255,0.05)" />
              <line x1="40" y1="200" x2="580" y2="200" stroke="rgba(255,255,255,0.1)" />

              {/* Y Axis Labels */}
              <text x="15" y="25" fill="var(--text-muted)" fontSize="10">40L</text>
              <text x="15" y="75" fill="var(--text-muted)" fontSize="10">25L</text>
              <text x="15" y="125" fill="var(--text-muted)" fontSize="10">15L</text>
              <text x="15" y="175" fill="var(--text-muted)" fontSize="10">5L</text>
              
              {/* Chart Line Gradient */}
              <defs>
                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Data points path */}
              <path
                d="M 60 170 Q 150 90, 240 140 T 420 50 T 560 30"
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="3.5"
                className="chart-line"
              />
              
              <path
                d="M 60 170 Q 150 90, 240 140 T 420 50 T 560 30 L 560 200 L 60 200 Z"
                fill="url(#chartGradient)"
              />

              {/* Points */}
              <circle cx="60" cy="170" r="4.5" fill="var(--color-primary)" stroke="#fff" strokeWidth="1" />
              <circle cx="150" cy="100" r="4.5" fill="var(--color-primary)" stroke="#fff" strokeWidth="1" />
              <circle cx="240" cy="138" r="4.5" fill="var(--color-primary)" stroke="#fff" strokeWidth="1" />
              <circle cx="330" cy="90" r="4.5" fill="var(--color-primary)" stroke="#fff" strokeWidth="1" />
              <circle cx="420" cy="50" r="4.5" fill="var(--color-primary)" stroke="#fff" strokeWidth="1" />
              <circle cx="560" cy="30" r="4.5" fill="var(--color-accent)" stroke="#fff" strokeWidth="1" />

              {/* X Axis Labels */}
              <text x="50" y="215" fill="var(--text-muted)" fontSize="10">Apr</text>
              <text x="140" y="215" fill="var(--text-muted)" fontSize="10">May</text>
              <text x="230" y="215" fill="var(--text-muted)" fontSize="10">Jun</text>
              <text x="320" y="215" fill="var(--text-muted)" fontSize="10">Jul</text>
              <text x="410" y="215" fill="var(--text-muted)" fontSize="10">Aug</text>
              <text x="545" y="215" fill="var(--text-muted)" fontSize="10">Sep</text>
            </svg>
          </div>
        </div>

        {/* Lead Conversion rates */}
        <div className="glass-card">
          <h3>Lead Acquisition</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>By Event Classification</p>
          <div className="chart-body" style={{ flexDirection: 'column', justifyContent: 'space-around', alignItems: 'stretch', height: '220px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                <span>Wedding Planners</span>
                <span style={{ fontWeight: 'bold' }}>55%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div className="chart-bar" style={{ width: '55%', height: '100%', background: 'linear-gradient(90deg, #ec4899, #d946ef)', borderRadius: '4px' }}></div>
              </div>
            </div>
            
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                <span>Corporate Events</span>
                <span style={{ fontWeight: 'bold' }}>28%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div className="chart-bar" style={{ width: '28%', height: '100%', background: 'linear-gradient(90deg, #6366f1, #818cf8)', borderRadius: '4px' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                <span>Banquet Hall Bookings</span>
                <span style={{ fontWeight: 'bold' }}>12%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div className="chart-bar" style={{ width: '12%', height: '100%', background: 'linear-gradient(90deg, #f59e0b, #fbbf24)', borderRadius: '4px' }}></div>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                <span>Tourism & Packages</span>
                <span style={{ fontWeight: 'bold' }}>5%</span>
              </div>
              <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div className="chart-bar" style={{ width: '5%', height: '100%', background: 'linear-gradient(90deg, #14b8a6, #0d9488)', borderRadius: '4px' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main operational rows */}
      <div className="charts-grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        {/* Recent Hot Leads */}
        <div className="glass-card">
          <div className="chart-header">
            <h3>Recent Sales Enquiries</h3>
            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setView('crm')}>View CRM Pipeline</button>
          </div>
          <div className="table-container">
            <table className="custom-table" style={{ fontSize: '0.85rem' }}>
              <thead>
                <tr>
                  <th>Enquiry Contact</th>
                  <th>Type</th>
                  <th>Budget</th>
                  <th>Stage</th>
                </tr>
              </thead>
              <tbody>
                {recentLeads.map(l => (
                  <tr key={l.lead_id} style={{ cursor: 'pointer' }} onClick={() => setView('crm')}>
                    <td style={{ fontWeight: '600' }}>
                      {l.contact_name}
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', fontWeight: 'normal' }}>{l.venue_preference}</div>
                    </td>
                    <td>
                      <span className={`lead-card-type type-${l.event_type.toLowerCase().split(' ')[0]}`} style={{ margin: 0 }}>
                        {l.event_type}
                      </span>
                    </td>
                    <td>₹{(l.budget / 100000).toFixed(1)}L</td>
                    <td>
                      <span style={{
                        padding: '0.15rem 0.4rem',
                        background: l.stage === 'Proposal' ? 'var(--color-primary-glow)' : 'var(--bg-tertiary)',
                        border: '1px solid var(--glass-border)',
                        borderRadius: '4px',
                        color: l.stage === 'Proposal' ? 'var(--color-primary)' : 'var(--text-secondary)',
                        fontSize: '0.75rem'
                      }}>
                        {l.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Live Reservation Operations */}
        <div className="glass-card">
          <div className="chart-header">
            <h3>Hotel PMS Room Status Overview</h3>
            <button className="btn btn-secondary" style={{ padding: '0.3rem 0.75rem', fontSize: '0.75rem' }} onClick={() => setView('pms')}>Open Room Map</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '0.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Clean & Inspected</span>
              <strong style={{ fontSize: '1.75rem', color: 'var(--color-success)', fontFamily: 'var(--font-title)' }}>
                {rooms.filter(r => r.status === 'Clean').length}
              </strong>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Ready for check-ins</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Pending Housekeeping</span>
              <strong style={{ fontSize: '1.75rem', color: 'var(--color-danger)', fontFamily: 'var(--font-title)' }}>
                {rooms.filter(r => r.status === 'Dirty').length}
              </strong>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Assigned to cleaning crew</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Occupied Rooms</span>
              <strong style={{ fontSize: '1.75rem', color: 'var(--color-primary)', fontFamily: 'var(--font-title)' }}>
                {rooms.filter(r => r.status === 'Occupied').length}
              </strong>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Active guest folios</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Out of Order (OOO)</span>
              <strong style={{ fontSize: '1.75rem', color: 'var(--text-muted)', fontFamily: 'var(--font-title)' }}>
                {rooms.filter(r => r.status === 'OOO').length}
              </strong>
              <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Under maintenance</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
