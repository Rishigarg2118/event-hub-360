import React, { useState } from 'react';
import { BedDouble, ShieldAlert, Sparkles, LogOut, CheckSquare, Settings } from 'lucide-react';

export default function HotelPMS({ rooms, setRooms, bookings, userRole }) {
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [checkInName, setCheckInName] = useState('');
  const [selectedBookingId, setSelectedBookingId] = useState('');

  // Filtering logic
  const roomTypes = ['All', 'Deluxe Room', 'Royal Suite'];
  const roomStatuses = ['All', 'Clean', 'Dirty', 'Occupied', 'OOO'];

  const filteredRooms = rooms.filter(room => {
    const matchType = filterType === 'All' || room.type === filterType;
    const matchStatus = filterStatus === 'All' || room.status === filterStatus;
    return matchType && matchStatus;
  });

  // Housekeeping update
  const markHousekeeping = (roomId, newStatus) => {
    setRooms(rooms.map(r => 
      r.room_id === roomId ? { ...r, status: newStatus, guest_name: newStatus === 'Clean' ? null : r.guest_name } : r
    ));
    if (selectedRoom && selectedRoom.room_id === roomId) {
      setSelectedRoom({ ...selectedRoom, status: newStatus, guest_name: newStatus === 'Clean' ? null : selectedRoom.guest_name });
    }
  };

  // Check-in guest
  const handleCheckIn = (e) => {
    e.preventDefault();
    if (!checkInName.trim()) return;

    setRooms(rooms.map(r => {
      if (r.room_id === selectedRoom.room_id) {
        return {
          ...r,
          status: 'Occupied',
          guest_name: checkInName,
          booking_id: Number(selectedBookingId) || null
        };
      }
      return r;
    }));

    setSelectedRoom(null);
    setCheckInName('');
    setSelectedBookingId('');
  };

  // Check-out guest
  const handleCheckOut = (roomId) => {
    setRooms(rooms.map(r => {
      if (r.room_id === roomId) {
        return {
          ...r,
          status: 'Dirty',
          guest_name: null,
          booking_id: null
        };
      }
      return r;
    }));
    setSelectedRoom(null);
  };

  const isClient = userRole === 'client_guest';

  return (
    <div className="pms-view">
      <div className="view-header">
        <div>
          <h2>Property Management System (PMS)</h2>
          <p className="view-description">Live resort room occupancy maps, housekeeping logs, and reception desks</p>
        </div>
        
        {/* Filters */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select className="custom-select" value={filterType} onChange={e => setFilterType(e.target.value)}>
            {roomTypes.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select className="custom-select" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            {roomStatuses.map(s => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
          </select>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.01)', padding: '0.75rem 1.25rem', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '10px', height: '100%', aspectRatio: '1', background: 'var(--color-success)', borderRadius: '2px' }}></span> Clean
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '10px', height: '100%', aspectRatio: '1', background: 'var(--color-danger)', borderRadius: '2px' }}></span> Dirty
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '10px', height: '100%', aspectRatio: '1', background: 'var(--color-primary)', borderRadius: '2px' }}></span> Occupied
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <span style={{ width: '10px', height: '100%', aspectRatio: '1', background: 'var(--text-muted)', borderRadius: '2px' }}></span> Maintenance (OOO)
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="room-grid">
        {filteredRooms.map(room => (
          <div 
            key={room.room_id} 
            className={`room-card status-${room.status.toLowerCase()}`}
            onClick={() => setSelectedRoom(room)}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <span className="room-number">{room.number}</span>
              <span className={`room-status-badge status-badge-${room.status.toLowerCase()}`}>
                {room.status}
              </span>
            </div>
            
            <div className="room-type">{room.type}</div>
            
            {room.guest_name && (
              <div className="room-guest">
                <BedDouble size={10} style={{ display: 'inline', marginRight: '3px' }} />
                {room.guest_name}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Check-in / Details Modal */}
      {selectedRoom && (
        <div className="modal-overlay" onClick={() => setSelectedRoom(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Room {selectedRoom.number} Details</h3>
              <button className="icon-button" onClick={() => setSelectedRoom(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Property Wing Tier:</span>
                  <strong>{selectedRoom.type}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>Occupancy Status:</span>
                  <span className={`room-status-badge status-badge-${selectedRoom.status.toLowerCase()}`}>
                    {selectedRoom.status}
                  </span>
                </div>
                
                {selectedRoom.guest_name && (
                  <div style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.02)', padding: '0.75rem 1rem', borderRadius: '6px', border: '1px solid var(--glass-border)', marginTop: '0.5rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Checked-In Guest</span>
                    <strong style={{ fontSize: '1.1rem', color: 'var(--color-primary)' }}>{selectedRoom.guest_name}</strong>
                    {selectedRoom.booking_id && (
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                        Linked to Booking Ref: #{selectedRoom.booking_id}
                      </span>
                    )}
                  </div>
                )}

                {/* Operations controls */}
                {!isClient && (
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem', marginTop: '0.5rem' }}>
                    <h4 style={{ fontSize: '0.9rem', marginBottom: '0.75rem' }}>Reception Desk Controls</h4>

                    {selectedRoom.status === 'Clean' && (
                      <form onSubmit={handleCheckIn}>
                        <div className="form-group">
                          <label>Guest Full Name</label>
                          <input 
                            type="text" className="form-control" placeholder="Jane Doe" required
                            value={checkInName} onChange={e => setCheckInName(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label>Link Event Booking Room-Block</label>
                          <select className="form-control" value={selectedBookingId} onChange={e => setSelectedBookingId(e.target.value)}>
                            <option value="">No Reservation link</option>
                            {bookings.map(b => (
                              <option key={b.booking_id} value={b.booking_id}>{b.client_name} ({b.booking_ref})</option>
                            ))}
                          </select>
                        </div>
                        <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
                          Process Check-In
                        </button>
                      </form>
                    )}

                    {selectedRoom.status === 'Occupied' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-secondary" style={{ flex: 1, justifyContent: 'center' }} onClick={() => markHousekeeping(selectedRoom.room_id, 'Dirty')}>
                          <Settings size={14} /> Send to Housecleaning
                        </button>
                        <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center', background: 'var(--color-danger)' }} onClick={() => handleCheckOut(selectedRoom.room_id)}>
                          <LogOut size={14} /> Check Out Guest
                        </button>
                      </div>
                    )}

                    {selectedRoom.status === 'Dirty' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => markHousekeeping(selectedRoom.room_id, 'Clean')}>
                          <Sparkles size={14} /> Mark Housekeeping Complete
                        </button>
                      </div>
                    )}

                    {selectedRoom.status === 'OOO' && (
                      <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => markHousekeeping(selectedRoom.room_id, 'Clean')}>
                        <CheckSquare size={14} /> Return to Room Inventory
                      </button>
                    )}

                    {selectedRoom.status !== 'OOO' && selectedRoom.status !== 'Occupied' && (
                      <button className="btn btn-secondary" style={{ width: '100%', justifyContent: 'center', color: 'var(--color-danger)', borderColor: 'rgba(239,68,68,0.2)', marginTop: '0.5rem' }} onClick={() => markHousekeeping(selectedRoom.room_id, 'OOO')}>
                        <ShieldAlert size={14} /> Mark Out of Order (OOO)
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
