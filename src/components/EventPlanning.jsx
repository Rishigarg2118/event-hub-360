import React, { useState } from 'react';
import { initialEvents } from '../mockData';
import { 
  Calendar, 
  CheckSquare, 
  Plus, 
  DollarSign, 
  Award, 
  Clock, 
  ListFilter, 
  ChevronRight, 
  Printer, 
  Share2, 
  Users, 
  ArrowUpRight, 
  FileText, 
  TrendingUp, 
  Layers, 
  Sparkles,
  HelpCircle,
  MessageSquare,
  MoreVertical,
  CheckCircle2,
  CalendarDays,
  Utensils,
  Map,
  Filter,
  Grid,
  Heart,
  TrendingDown
} from 'lucide-react';

export default function EventPlanning({ userRole, initialSubTab }) {
  const [events, setEvents] = useState(initialEvents);
  const [activeEventIdx, setActiveEventIdx] = useState(0);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  
  // Tabs: 'registry' (Image 2/5) | 'command_center' (Image 1) | 'checklist' (original) | 'analytics' (Image 4)
  const [activeTab, setActiveTab] = useState(
    initialSubTab === 'analytics_insights' ? 'analytics' : 
    initialSubTab === 'booking-command' ? 'command_center' :
    initialSubTab || 'registry'
  );
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'kanban'
  const [selectedBookingId, setSelectedBookingId] = useState('BK-2023-002');
  
  // Filter states
  const [filterDate, setFilterDate] = useState('Oct 12 - Oct 19, 2023');
  const [filterVenue, setFilterVenue] = useState('All Venues');
  const [filterType, setFilterType] = useState('All Event Types');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // Mock bookings database matching Image 2 & 5
  const [bookingsList, setBookingsList] = useState([
    { id: '#GH-8829', name: 'Crystal Anniversary Gala', client: 'Eleanor Dupré', date: 'Oct 24, 2023', venue: 'Grand Ballroom', status: 'CONFIRMED', revenue: 42500, duration: '2 Days', shortId: 'BK-2023-001' },
    { id: '#GH-8835', name: 'Vanguard Tech Summit', client: 'Alistair Kane', date: 'Oct 28, 2023', venue: 'Rooftop Terrace', status: 'IN PROGRESS', revenue: 128000, duration: '3 Days', shortId: 'BK-2023-002' },
    { id: '#GH-8901', name: 'Starlight Charity Auction', client: 'Sarah Miller', date: 'Nov 02, 2023', venue: 'Crystal Lounge', status: 'DRAFT', revenue: 18200, duration: '1 Day', shortId: 'BK-2023-003' },
    { id: '#GH-8912', name: 'Global Partners Dinner', client: 'Baron Wentworth', date: 'Nov 05, 2023', venue: 'Private Vault', status: 'CONFIRMED', revenue: 65000, duration: '4 Days', shortId: 'BK-2023-004' },
    { id: '#GH-8940', name: 'Summer Bridal Showcase', client: 'Luna Valentine', date: 'Nov 12, 2023', venue: 'Grand Ballroom', status: 'IN PROGRESS', revenue: 92000, duration: '2 Days', shortId: 'BK-2023-005' },
    { id: '#GH-8955', name: 'Product Launch: Zephyr', client: 'Aerospace Ltd', date: 'Jan 14, 2024', venue: 'Sky Lawn', status: 'DRAFT', revenue: 35500, duration: '1 Day', shortId: 'BK-2023-006' },
    { id: '#GH-8968', name: 'Charity Auction Night', client: 'Hand-in-Hand Org', date: 'Nov 02, 2023', venue: 'Terrace Garden', status: 'CONFIRMED', revenue: 22000, duration: '1 Day', shortId: 'BK-2023-007' },
    { id: '#GH-8980', name: 'Quarterly Board Meeting', client: 'BlueChip Fin', date: 'Oct 29, 2023', venue: 'Executive Boardroom', status: 'COMPLETED', revenue: 12400, duration: '1 Day', shortId: 'BK-2023-008' }
  ]);

  const activeEvent = events[activeEventIdx];

  // Helper status styling
  const getStatusStyle = (status) => {
    switch (status.toUpperCase()) {
      case 'CONFIRMED':
        return { background: 'rgba(16, 185, 129, 0.12)', color: 'var(--color-success)', fontWeight: '700' };
      case 'IN PROGRESS':
      case 'BEO DRAFTING':
        return { background: 'rgba(99, 102, 241, 0.12)', color: 'var(--color-accent)', fontWeight: '700' };
      case 'DRAFT':
      case 'IN INQUIRY':
        return { background: 'rgba(245, 158, 11, 0.12)', color: 'var(--color-warning)', fontWeight: '700' };
      case 'COMPLETED':
        return { background: '#f1f5f9', color: '#475569', fontWeight: '700' };
      default:
        return { background: '#e2e8f0', color: 'var(--text-secondary)' };
    }
  };

  return (
    <div className="bookings-operations-view" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      
      {/* Sub-Navigation Tab Bar */}
      <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.85rem', marginBottom: '2rem' }}>
        {[
          { id: 'registry', label: 'Booking Registry' },
          { id: 'command_center', label: 'Booking 360° Command Center' },
          { id: 'checklist', label: 'Wedding Operational Checklist' },
          { id: 'analytics', label: 'Performance Analytics' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              background: 'none',
              border: 'none',
              borderBottom: activeTab === tab.id ? '3px solid var(--color-primary)' : '3px solid transparent',
              color: activeTab === tab.id ? 'var(--color-primary)' : 'var(--text-secondary)',
              fontWeight: activeTab === tab.id ? '700' : '500',
              paddingBottom: '0.85rem',
              cursor: 'pointer',
              fontSize: '0.9rem',
              transition: 'var(--transition-fast)'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ------------------ TAB 1: BOOKING REGISTRY (Image 2 & 5) ------------------ */}
      {activeTab === 'registry' && (
        <div style={{ animation: 'fadeIn 0.25s ease-out' }}>
          
          <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <h3 style={{ fontSize: '1.45rem', fontWeight: '800', margin: 0 }}>Booking Management</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', margin: '0.15rem 0 0 0' }}>
                Efficiently manage luxury reservations, update Banquet Event Orders, and oversee client communications.
              </p>
            </div>
            
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', background: 'var(--bg-tertiary)', borderRadius: '8px', padding: '0.2rem', border: '1px solid var(--glass-border)' }}>
                <button 
                  onClick={() => setViewMode('table')} 
                  style={{ padding: '0.35rem 0.75rem', border: 'none', borderRadius: '6px', background: viewMode === 'table' ? '#ffffff' : 'transparent', color: viewMode === 'table' ? 'var(--color-primary)' : 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <ListFilter size={12} /> Table
                </button>
                <button 
                  onClick={() => setViewMode('kanban')} 
                  style={{ padding: '0.35rem 0.75rem', border: 'none', borderRadius: '6px', background: viewMode === 'kanban' ? '#ffffff' : 'transparent', color: viewMode === 'kanban' ? 'var(--color-primary)' : 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.3rem' }}
                >
                  <Grid size={12} /> Kanban
                </button>
              </div>

              <button className="btn btn-primary" onClick={() => alert('New Event Creation Dialog')} style={{ background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-primary) 100%)', border: 'none' }}>
                + New Event
              </button>
            </div>
          </div>

          {/* Advanced Filter Toolbar Block (Image 5) */}
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)', padding: '1rem 1.25rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)', padding: '0.4rem 0.85rem', borderRadius: '8px', background: '#f8fafc', fontSize: '0.825rem' }}>
                <Calendar size={14} color="var(--text-muted)" />
                <select value={filterDate} onChange={e => setFilterDate(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', fontWeight: '600', cursor: 'pointer' }}>
                  <option value="Oct 12 - Oct 19, 2023">Oct 12 - Oct 19, 2023</option>
                  <option value="All Dates">All Dates</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)', padding: '0.4rem 0.85rem', borderRadius: '8px', background: '#f8fafc', fontSize: '0.825rem' }}>
                <Map size={14} color="var(--text-muted)" />
                <select value={filterVenue} onChange={e => setFilterVenue(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', fontWeight: '600', cursor: 'pointer' }}>
                  <option value="All Venues">All Venues</option>
                  <option value="Grand Ballroom">Grand Ballroom</option>
                  <option value="Rooftop Terrace">Rooftop Terrace</option>
                  <option value="Crystal Lounge">Crystal Lounge</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', border: '1px solid var(--glass-border)', padding: '0.4rem 0.85rem', borderRadius: '8px', background: '#f8fafc', fontSize: '0.825rem' }}>
                <Utensils size={14} color="var(--text-muted)" />
                <select value={filterType} onChange={e => setFilterType(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', fontWeight: '600', cursor: 'pointer' }}>
                  <option value="All Event Types">All Event Types</option>
                  <option value="Gala Dinner">Gala Dinner</option>
                  <option value="Tech Summit">Tech Summit</option>
                  <option value="Charity Auction">Charity Auction</option>
                </select>
              </div>

              <button 
                onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
                style={{ 
                  background: 'none', 
                  border: '1px solid var(--color-primary-glow)', 
                  color: 'var(--color-primary)', 
                  padding: '0.45rem 1rem', 
                  borderRadius: '8px', 
                  fontWeight: '600', 
                  fontSize: '0.8rem', 
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <Filter size={12} /> {showAdvancedFilters ? 'Hide Advanced' : 'Advanced Filters'}
              </button>
            </div>

            {showAdvancedFilters && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginTop: '1rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                <input type="text" className="form-control" placeholder="Search client name..." style={{ fontSize: '0.8rem' }} />
                <select className="form-control" style={{ fontSize: '0.8rem' }}>
                  <option>Status: All Statuses</option>
                  <option>Confirmed</option>
                  <option>In Progress</option>
                  <option>Draft</option>
                </select>
                <input type="number" className="form-control" placeholder="Min Revenue Value" style={{ fontSize: '0.8rem' }} />
                <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>Reset Filters</button>
              </div>
            )}
          </div>

          {/* Table Layout */}
          {viewMode === 'table' ? (
            <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.5rem' }}>
              <div className="table-container">
                <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                  <thead>
                    <tr>
                      <th style={{ width: '40px' }}><input type="checkbox" /></th>
                      <th>Booking ID</th>
                      <th>Event Name</th>
                      <th>Client</th>
                      <th>Date</th>
                      <th>Venue</th>
                      <th>Status</th>
                      <th>Revenue</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookingsList.map(b => (
                      <tr 
                        key={b.id} 
                        style={{ transition: 'var(--transition-fast)', cursor: 'pointer' }}
                        onClick={() => { setSelectedBookingId(b.shortId); setActiveTab('command_center'); }}
                      >
                        <td onClick={e => e.stopPropagation()}><input type="checkbox" /></td>
                        <td style={{ fontWeight: '700', color: 'var(--color-primary)' }}>{b.id}</td>
                        <td style={{ fontWeight: '700' }}>{b.name}</td>
                        <td>{b.client}</td>
                        <td>{b.date}</td>
                        <td>{b.venue}</td>
                        <td>
                          <span style={{ 
                            padding: '0.15rem 0.5rem', 
                            borderRadius: '4px', 
                            fontSize: '0.725rem',
                            ...getStatusStyle(b.status)
                          }}>
                            {b.status}
                          </span>
                        </td>
                        <td style={{ fontWeight: '800' }}>${b.revenue.toLocaleString()}</td>
                        <td style={{ textAlign: 'right' }} onClick={e => e.stopPropagation()}>
                          <button className="icon-button" style={{ color: 'var(--text-muted)' }}><MoreVertical size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Footer Pagination */}
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '1.25rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Showing 1-8 of 42 bookings</span>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>Previous</button>
                  <button className="btn btn-primary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', background: 'var(--color-primary)', border: 'none' }}>1</button>
                  <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>2</button>
                  <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>3</button>
                  <button className="btn btn-secondary" style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem' }}>Next</button>
                </div>
              </div>
            </div>
          ) : (
            /* Kanban Layout */
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              {['DRAFT', 'BEO DRAFTING', 'CONFIRMED', 'COMPLETED'].map(colStatus => (
                <div key={colStatus} className="glass-card" style={{ background: '#f8fafc', padding: '1rem', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '0.75rem', minHeight: '400px' }}>
                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.5rem' }}>
                    <strong style={{ fontSize: '0.825rem', color: 'var(--text-primary)' }}>{colStatus}</strong>
                    <span style={{ fontSize: '0.75rem', padding: '0.05rem 0.35rem', background: 'var(--bg-tertiary)', borderRadius: '20px', fontWeight: 'bold' }}>
                      {bookingsList.filter(b => b.status === colStatus || (colStatus === 'BEO DRAFTING' && b.status === 'IN PROGRESS')).length}
                    </span>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflowY: 'auto' }}>
                    {bookingsList
                      .filter(b => b.status === colStatus || (colStatus === 'BEO DRAFTING' && b.status === 'IN PROGRESS'))
                      .map(b => (
                        <div 
                          key={b.id} 
                          onClick={() => { setSelectedBookingId(b.shortId); setActiveTab('command_center'); }}
                          style={{ background: '#ffffff', border: '1px solid var(--glass-border)', padding: '0.85rem', borderRadius: '8px', cursor: 'pointer', transition: 'var(--transition-fast)' }}
                        >
                          <span style={{ fontSize: '0.675rem', color: 'var(--color-primary)', fontWeight: '700' }}>{b.id}</span>
                          <h4 style={{ fontSize: '0.85rem', fontWeight: '700', margin: '0.15rem 0 0.4rem 0', color: 'var(--text-primary)' }}>{b.name}</h4>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Client: {b.client}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Date: {b.date}</div>
                          
                          <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', borderTop: '1px dashed #eaeaea', paddingTop: '0.5rem' }}>
                            <strong style={{ fontSize: '0.8rem', color: 'var(--color-primary)' }}>${b.revenue.toLocaleString()}</strong>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{b.duration}</span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ------------------ TAB 2: BOOKING 360° COMMAND CENTER (Image 1) ------------------ */}
      {activeTab === 'command_center' && (
        <div style={{ animation: 'fadeIn 0.25s ease-out' }}>
          
          {/* Breadcrumbs path */}
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem', display: 'flex', gap: '0.35rem' }}>
            <span>Events</span> &gt; <span>International Gala</span> &gt; <strong style={{ color: 'var(--color-primary)' }}>Booking #8842-X</strong>
          </div>

          <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.65rem', fontWeight: '800', margin: 0 }}>Booking 360° Command Center</h3>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <span style={{ padding: '0.15rem 0.5rem', borderRadius: '4px', background: 'rgba(16, 185, 129, 0.12)', color: 'var(--color-success)', fontWeight: '700' }}>Confirmed</span>
                <span>October 24-27, 2024</span>
                <span>·</span>
                <span>The Grand Conservatory, NY</span>
              </div>
            </div>

            {/* Total Revenue Header Card */}
            <div className="glass-card" style={{ padding: '1rem 1.5rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', gap: '1.5rem', alignItems: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
              <div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700' }}>Total Revenue Value</span>
                <div style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-title)' }}>$142,850.00</div>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>75% of projected invoice paid</span>
              </div>
              <div style={{ color: 'var(--color-success)', background: 'rgba(16,185,129,0.1)', padding: '0.5rem', borderRadius: '50%' }}>
                <TrendingUp size={20} />
              </div>
            </div>
          </div>

          {/* Grid layout */}
          <div style={{ display: 'grid', gridTemplateColumns: '7.2fr 3.8fr', gap: '2rem' }}>
            
            {/* Left Content column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Connected Record Ecosystem block */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.25rem' }}>
                  <Layers size={14} /> Connected Record Ecosystem
                </h4>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  {/* Lead Card */}
                  <div style={{ border: '1px solid var(--glass-border)', padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                    <ArrowUpRight size={14} style={{ position: 'absolute', right: '12px', top: '12px', color: 'var(--text-muted)' }} />
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>CRM Lead</span>
                    <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Global Tech Partners</strong>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      Primary Contact: <strong style={{ color: 'var(--text-primary)' }}>Sarah Richardson</strong>
                    </div>
                  </div>

                  {/* Quotation Card */}
                  <div style={{ border: '1px solid var(--glass-border)', padding: '1.25rem', borderRadius: '12px', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                    <span style={{ position: 'absolute', right: '12px', top: '12px', fontSize: '0.7rem', padding: '0.1rem 0.4rem', background: 'var(--color-primary-glow)', color: 'var(--color-primary)', fontWeight: '700', borderRadius: '4px' }}>HISTORY</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Quotation V3</span>
                    <strong style={{ fontSize: '0.95rem', color: 'var(--text-primary)' }}>Final Revision</strong>
                    
                    <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.2rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Last Modified: <strong>2h ago by Admin</strong></span>
                      <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', background: 'rgba(16,185,129,0.1)', color: 'var(--color-success)', fontWeight: '700', borderRadius: '4px' }}>✓ Signed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active BEO card */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Banquet Event Order</span>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: '800', margin: '0.15rem 0 0 0' }}>ACTIVE BEO #772</h4>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="icon-button" style={{ border: '1px solid var(--glass-border)', padding: '0.4rem', borderRadius: '50%' }}><Printer size={14} /></button>
                    <button className="icon-button" style={{ border: '1px solid var(--glass-border)', padding: '0.4rem', borderRadius: '50%' }}><Share2 size={14} /></button>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem' }}>
                  {[
                    { label: 'Kitchen Status', status: 'Ready', color: 'var(--color-success)', bg: 'rgba(16,185,129,0.1)' },
                    { label: 'AV Setup', status: 'In Progress', color: 'var(--color-warning)', bg: 'rgba(245,158,11,0.1)' },
                    { label: 'Floral', status: 'Ordered', color: 'var(--color-success)', bg: 'rgba(16,185,129,0.1)' },
                    { label: 'Staffing', status: 'Pending (12)', color: 'var(--color-danger)', bg: 'rgba(239,68,68,0.1)' }
                  ].map((stat, idx) => (
                    <div key={idx} style={{ padding: '0.85rem 1rem', background: '#f8fafc', border: '1px solid var(--glass-border)', borderRadius: '10px' }}>
                      <span style={{ fontSize: '0.725rem', color: 'var(--text-secondary)', display: 'block' }}>{stat.label}</span>
                      <strong style={{ fontSize: '0.85rem', color: stat.color, display: 'block', marginTop: '0.25rem' }}>{stat.status}</strong>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial Ledger & Assigned Team Row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {/* Financial Ledger Card */}
                <div className="glass-card" style={{ background: '#0f172a', color: '#ffffff', borderRadius: '16px', padding: '1.75rem', border: 'none', boxShadow: '0 8px 25px rgba(15,23,42,0.15)' }}>
                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', fontWeight: '700' }}>Financial Ledger</span>
                    <button className="icon-button" style={{ color: '#ffffff' }}><MoreVertical size={14} /></button>
                  </div>

                  <div style={{ margin: '1.5rem 0 1rem 0' }}>
                    <span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.6)' }}>Net Balance</span>
                    <div style={{ fontSize: '1.85rem', fontWeight: '800', color: '#ffffff', fontFamily: 'var(--font-title)' }}>$35,200.00</div>
                  </div>

                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}>
                    <span>Upcoming Installment</span>
                    <strong style={{ color: 'var(--color-accent)' }}>Oct 15, 2024</strong>
                  </div>
                  
                  <button className="btn" style={{ width: '100%', background: '#ffffff', color: '#0f172a', justifyContent: 'center', marginTop: '1rem', fontWeight: '700', fontSize: '0.8rem' }} onClick={() => alert('Opening Financial statements...')}>
                    View Full Ledger
                  </button>
                </div>

                {/* Assigned Team Card */}
                <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1.25rem' }}>
                      <Users size={14} /> Assigned Team
                    </h4>
                    
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                      {['JD', 'MA', 'SC', 'FL'].map((initials, idx) => (
                        <div key={idx} style={{ 
                          width: '34px', 
                          height: '34px', 
                          borderRadius: '50%', 
                          background: 'var(--bg-tertiary)', 
                          border: '2px solid #ffffff', 
                          color: 'var(--color-primary)', 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'center', 
                          fontSize: '0.75rem', 
                          fontWeight: '700', 
                          marginLeft: idx > 0 ? '-10px' : '0' 
                        }}>{initials}</div>
                      ))}
                      <div style={{ 
                        width: '34px', 
                        height: '34px', 
                        borderRadius: '50%', 
                        background: 'rgba(239,68,68,0.1)', 
                        color: 'var(--color-primary)', 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontSize: '0.75rem', 
                        fontWeight: '700', 
                        marginLeft: '-10px' 
                      }}>+4</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', fontSize: '0.825rem' }}>
                    <span>Operational Lead: <strong>Marcus V.</strong></span>
                    <button className="icon-button" style={{ color: 'var(--color-primary)', background: 'var(--color-primary-glow)', padding: '0.4rem', borderRadius: '50%' }}><MessageSquare size={14} /></button>
                  </div>
                </div>
              </div>

              {/* Fulfillment Timeline */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Fulfillment Timeline</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', paddingLeft: '0.5rem' }}>
                  {[
                    { title: 'Venue Deposit Confirmed', desc: 'Cleared on Sep 12 by Accounting', date: 'Sept 12', done: true },
                    { title: 'Vendor Contracts Finalized', desc: 'Catering & Decor contracts signed via DocuSign', date: 'Sept 28', done: true },
                    { title: 'Guest RSVPs Open', desc: 'Current count: 342/500 confirmed', date: 'In Progress', done: false, active: true },
                    { title: 'Load-in & Execution', desc: 'Scheduled for Oct 24, 08:00 AM', date: 'Oct 24', done: false }
                  ].map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', position: 'relative', paddingLeft: '1.75rem' }}>
                      {idx < 3 && <div style={{ position: 'absolute', left: '7px', top: '15px', bottom: '-25px', width: '2px', background: step.done ? 'var(--color-success)' : '#e2e8f0' }}></div>}
                      
                      <div style={{ 
                        position: 'absolute', 
                        left: '0', 
                        top: '2px', 
                        width: '16px', 
                        height: '16px', 
                        borderRadius: '50%', 
                        background: step.done ? 'var(--color-success)' : step.active ? 'rgba(239,68,68,0.1)' : '#ffffff', 
                        border: '2px solid',
                        borderColor: step.done ? 'var(--color-success)' : step.active ? 'var(--color-primary)' : '#cbd5e1',
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        fontSize: '0.65rem',
                        color: '#ffffff'
                      }}>
                        {step.done && '✓'}
                      </div>
                      
                      <div>
                        <h5 style={{ fontSize: '0.875rem', fontWeight: '700', margin: 0, color: step.done ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{step.title}</h5>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{step.desc}</span>
                      </div>

                      <span style={{ fontSize: '0.75rem', fontWeight: '700', color: step.active ? 'var(--color-primary)' : 'var(--text-muted)' }}>{step.date}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right column sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              
              {/* Resourcing Progress Card */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.5rem' }}>
                <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>Resourcing Progress</h4>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { label: 'Staffing Requirements', pct: 82, color: 'var(--color-primary)' },
                    { label: 'Inventory Allocation', pct: 95, color: '#34a853' },
                    { label: 'Vendor Confirmations', pct: 64, color: 'var(--color-accent)' }
                  ].map((res, idx) => (
                    <div key={idx}>
                      <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                        <span style={{ color: 'var(--text-secondary)' }}>{res.label}</span>
                        <strong style={{ color: 'var(--text-primary)' }}>{res.pct}%</strong>
                      </div>
                      <div style={{ height: '6px', background: '#eaeaea', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ width: `${res.pct}%`, height: '100%', background: res.color }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client Sentiment */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', margin: 0 }}>
                     Client Sentiment
                  </h4>
                  <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', background: 'var(--color-primary-glow)', color: 'var(--color-primary)', fontWeight: '700', borderRadius: '4px' }}>AI ANALYZED</span>
                </div>

                <h3 style={{ fontSize: '1.45rem', fontWeight: '800', color: 'var(--color-primary)', margin: '0.5rem 0' }}>Excited</h3>
                
                <p style={{ fontSize: '0.8rem', fontStyle: 'italic', color: 'var(--text-secondary)', lineHeight: '1.5', margin: '0 0 1.25rem 0' }}>
                  "The client is highly responsive to design updates and has expressed great satisfaction with the premium lounge concepts. Minor concern noted regarding the lighting rig schedule."
                </p>

                <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>Tone Distribution</span>
                  <div style={{ height: '8px', borderRadius: '4px', overflow: 'hidden', display: 'flex' }}>
                    <div style={{ width: '70%', background: '#34a853' }} title="Positive: 70%"></div>
                    <div style={{ width: '20%', background: '#fbbc05' }} title="Neutral: 20%"></div>
                    <div style={{ width: '10%', background: '#ea4335' }} title="Critical: 10%"></div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.85rem', fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '0.4rem', fontWeight: '600' }}>
                    <span style={{ color: '#34a853' }}>● POSITIVE</span>
                    <span style={{ color: '#fbbc05' }}>● NEUTRAL</span>
                    <span style={{ color: '#ea4335' }}>● CRITICAL</span>
                  </div>
                </div>
              </div>

              {/* Conceptual Preview */}
              <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '0.6rem', overflow: 'hidden' }}>
                <div style={{ 
                  height: '180px', 
                  backgroundImage: 'url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=500&q=80)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  borderRadius: '10px',
                  position: 'relative',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  padding: '1.25rem'
                }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 80%)', borderRadius: '10px' }}></div>
                  <div style={{ position: 'relative', color: '#ffffff' }}>
                    <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', fontWeight: '700' }}>Conceptual Preview</span>
                    <h5 style={{ fontSize: '0.85rem', fontWeight: '700', margin: '0.15rem 0 0.75rem 0' }}>The Grand Conservatory: Final Vision</h5>
                    <button className="btn" style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: '#ffffff', border: '1px solid rgba(255,255,255,0.3)', width: '100%', justifyContent: 'center', fontSize: '0.75rem', padding: '0.45rem' }}>
                      Open Visual Deck
                    </button>
                  </div>
                </div>
              </div>

              {/* Secondary Actions Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                {[
                  { label: 'Adjust Scope', action: 'adjust' },
                  { label: 'Issue Invoice', action: 'invoice' },
                  { label: 'Email Client', action: 'email' },
                  { label: 'Sign-off Kit', action: 'signoff' }
                ].map(act => (
                  <button 
                    key={act.action}
                    onClick={() => alert(`Action: ${act.label}`)}
                    style={{ 
                      background: 'rgba(139,29,61,0.03)', 
                      border: '1px solid var(--color-primary-glow)', 
                      color: 'var(--color-primary)', 
                      padding: '0.75rem', 
                      borderRadius: '8px', 
                      fontSize: '0.8rem', 
                      fontWeight: '700', 
                      cursor: 'pointer',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    {act.label}
                  </button>
                ))}
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ------------------ TAB 3: WEDDING OPERATIONAL CHECKLIST (Original view) ------------------ */}
      {activeTab === 'checklist' && (
        <div style={{ animation: 'fadeIn 0.25s' }}>
          <div className="view-header" style={{ padding: 0, border: 'none' }}>
            <div>
              <h3>Day-of-Event Run of Show</h3>
              <p className="view-description">Check milestones, F&B services, and live coordinates with planners</p>
            </div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}><Clock size={12} style={{ display: 'inline', marginRight: '2px' }} /> Schedule Locked</span>
          </div>

          <div className="charts-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
            {/* Run of show list */}
            <div className="glass-card">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {activeEvent.timeline.map(item => (
                  <div key={item.id} style={{ display: 'flex', gap: '1rem', position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid rgba(139,29,61,0.2)' }}>
                    <div style={{
                      position: 'absolute',
                      left: '-6px',
                      top: '4px',
                      width: '10px',
                      height: '10px',
                      borderRadius: '50%',
                      background: 'var(--color-primary)',
                      boxShadow: '0 0 8px var(--color-primary)'
                    }}></div>

                    <div style={{ minWidth: '80px', fontSize: '0.825rem', fontWeight: '700', color: 'var(--color-primary)' }}>
                      {item.time}
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>{item.day.split(' ')[0]}</div>
                    </div>

                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '600' }}>{item.activity}</h4>
                      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.2rem' }}>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Vendor: {item.vendor}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Checklist tasks */}
            <div className="glass-card">
              <h3>Operational Checklist</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Verify milestones with event coordinators</p>
              
              <form onSubmit={(e) => {
                e.preventDefault();
                if (!newTaskTitle.trim()) return;
                const newTask = {
                  task_id: Date.now(),
                  title: newTaskTitle,
                  owner: userRole === 'event_mgr' ? 'Wedding Planner' : 'Event Manager',
                  due: new Date(Date.now() + 7*24*60*60*1000).toISOString().split('T')[0],
                  status: 'pending'
                };
                setEvents(events.map((evt, idx) => idx === activeEventIdx ? { ...evt, tasks: [...evt.tasks, newTask] } : evt));
                setNewTaskTitle('');
              }} style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
                <input 
                  type="text" className="form-control" placeholder="Add task (e.g. Call decorator)" required
                  value={newTaskTitle} onChange={e => setNewTaskTitle(e.target.value)}
                  style={{ fontSize: '0.85rem' }}
                />
                <button className="btn btn-primary" type="submit" style={{ padding: '0.5rem 1rem' }}><Plus size={16} /></button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {activeEvent.tasks.map(task => (
                  <div 
                    key={task.task_id} 
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      padding: '0.75rem 1rem',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: '8px',
                      fontSize: '0.85rem'
                    }}
                  >
                    <input 
                      type="checkbox" 
                      checked={task.status === 'completed'} 
                      onChange={() => {
                        setEvents(events.map((evt, idx) => {
                          if (idx === activeEventIdx) {
                            return {
                              ...evt,
                              tasks: evt.tasks.map(t => t.task_id === task.task_id ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' } : t)
                            };
                          }
                          return evt;
                        }));
                      }}
                    />
                    <span style={{ 
                      flex: 1, 
                      textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                      color: task.status === 'completed' ? 'var(--text-muted)' : 'var(--text-primary)'
                    }}>
                      {task.title}
                    </span>
                    <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.35rem', background: 'var(--bg-tertiary)', borderRadius: '4px' }}>
                      {task.owner}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------ TAB 4: PERFORMANCE ANALYTICS (Image 4) ------------------ */}
      {activeTab === 'analytics' && (
        <div style={{ animation: 'fadeIn 0.25s ease-out' }}>
          
          <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.65rem', fontWeight: '800', margin: 0 }}>Booking Performance</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: '0.2rem 0 0 0' }}>Real-time occupancy metrics and revenue forecasting.</p>
            </div>
            
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Filter size={14} /> Add Filter
              </button>
              <button className="btn btn-primary" style={{ background: 'var(--color-primary)', border: 'none' }} onClick={() => alert('Exporting analytical reports...')}>
                Export Data
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '7.2fr 3.8fr', gap: '2rem', marginBottom: '2rem' }}>
            
            {/* Funnel Analysis Card */}
            <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', margin: 0, textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Funnel Analysis</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Last 30 Days</span>
              </div>

              {/* Conversion Funnel Graphics */}
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', padding: '2rem 1.5rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                {[
                  { label: 'Leads', val: '1,240', bg: 'rgba(15,23,42,0.08)' },
                  { label: 'Inquiry', val: '842', bg: 'rgba(139,29,61,0.08)' },
                  { label: 'Proposed', val: '512', bg: 'rgba(99,102,241,0.08)' },
                  { label: 'Confirmed', val: '328', bg: 'rgba(52,168,83,0.08)' }
                ].map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', flex: 1 }}>
                      <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: step.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', fontWeight: '800', color: 'var(--text-primary)', border: '1px solid var(--glass-border)' }}>
                        {step.val}
                      </div>
                      <span style={{ fontSize: '0.8rem', fontWeight: '700', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>{step.label}</span>
                    </div>
                    {idx < 3 && <ChevronRight size={20} style={{ color: 'var(--text-muted)', margin: '0 0.5rem' }} />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Resource Contention block */}
            <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '1rem' }}>
                  Resource Contention <AlertTriangle size={12} color="var(--color-primary)" />
                </h4>
                
                {/* 5x8 Grid blocks */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '0.35rem', marginBottom: '1rem' }}>
                  {Array.from({ length: 40 }).map((_, i) => {
                    const status = i % 7 === 0 ? 'high' : i % 5 === 0 ? 'med' : i % 11 === 0 ? 'critical' : 'ok';
                    const colors = {
                      critical: 'var(--color-primary)', // Burgundy
                      high: '#e05e36', // Coral
                      med: '#fbbc05', // Yellow
                      ok: '#e2e8f0' // Grey
                    };
                    return (
                      <div key={i} style={{ 
                        height: '20px', 
                        borderRadius: '3px', 
                        background: colors[status], 
                        border: '1px solid rgba(0,0,0,0.02)' 
                      }} title={`Status: ${status}`} />
                    );
                  })}
                </div>
              </div>

              <div style={{ background: 'rgba(139,29,61,0.05)', border: '1px solid rgba(139,29,61,0.15)', borderRadius: '8px', padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.775rem', color: 'var(--color-primary)' }}>
                <Clock size={14} />
                <span>Critical load predicted: <strong>Oct 24th</strong></span>
              </div>
            </div>

          </div>

          {/* Three small metric cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
            {[
              { label: 'Weekly Gross Revenue', val: '$142,500', trend: 'up' },
              { label: 'Direct Conversions', val: '24.8%', trend: 'up' },
              { label: 'Average Event Value', val: '$12,400', trend: 'down' }
            ].map((metric, idx) => (
              <div className="glass-card" key={idx} style={{ padding: '1.5rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700' }}>{metric.label}</span>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'baseline', marginTop: '0.5rem' }}>
                  <div style={{ fontSize: '1.75rem', fontWeight: '800', color: 'var(--text-primary)', fontFamily: 'var(--font-title)' }}>{metric.val}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem', fontWeight: '700', color: metric.trend === 'up' ? '#34a853' : '#ea4335' }}>
                    {metric.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {metric.trend === 'up' ? '+8.4%' : '-2.1%'}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Booking Register list table */}
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '800', marginBottom: '1.25rem' }}>Booking Register</h3>
            
            <div className="table-container">
              <table className="custom-table" style={{ fontSize: '0.825rem' }}>
                <thead>
                  <tr>
                    <th>Client Name</th>
                    <th>Status</th>
                    <th>Value</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { client: 'Astra Solutions', desc: 'Annual Tech Summit', status: 'Confirmed', val: '$45,200', date: 'Nov 12, 2024', statusColor: 'rgba(16,185,129,0.12)', txtColor: 'var(--color-success)' },
                    { client: 'Luminara Wealth', desc: 'Q4 Partner Retreat', status: 'High Risk', val: '$28,900', date: 'Oct 24, 2024', statusColor: 'rgba(239,68,68,0.12)', txtColor: 'var(--color-danger)', warn: 'RESOURCING OVERLAP' },
                    { client: 'Blue Ridge Partners', desc: 'Client Appreciation Gala', status: 'Pending', val: '$62,100', date: 'Dec 05, 2024', statusColor: 'rgba(245,158,11,0.12)', txtColor: 'var(--color-warning)' }
                  ].map((row, idx) => (
                    <tr key={idx}>
                      <td>
                        <strong>{row.client}</strong>
                        <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{row.desc}</div>
                      </td>
                      <td>
                        <span style={{ padding: '0.15rem 0.45rem', borderRadius: '4px', fontSize: '0.7rem', fontWeight: '700', background: row.statusColor, color: row.txtColor }}>
                          {row.status}
                        </span>
                      </td>
                      <td style={{ fontWeight: '700' }}>{row.val}</td>
                      <td>
                        {row.date}
                        {row.warn && (
                          <div style={{ fontSize: '0.65rem', color: 'var(--color-danger)', fontWeight: '700', marginTop: '0.15rem' }}>
                            {row.warn}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
