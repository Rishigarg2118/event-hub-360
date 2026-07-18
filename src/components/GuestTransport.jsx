import React, { useState } from 'react';
import { initialGuests, initialFleet } from '../mockData';
import { UserCheck, ShieldAlert, Bus, HelpCircle, Edit2, Check, X, Plane, Car } from 'lucide-react';

export default function GuestTransport({ userRole }) {
  const [guests, setGuests] = useState(initialGuests);
  const [fleet, setFleet] = useState(initialFleet);
  const [selectedGuest, setSelectedGuest] = useState(null);
  const [selectedVehicleId, setSelectedVehicleId] = useState('');

  // Transport details assigner
  const handleAssignTransport = (e) => {
    e.preventDefault();
    if (!selectedGuest) return;

    const matchedVeh = fleet.find(v => v.vehicle_id === Number(selectedVehicleId));
    const transportVal = matchedVeh ? `${matchedVeh.driver_name} (${matchedVeh.type} - ${matchedVeh.reg_no})` : 'Self Arranged / Private Cab';

    setGuests(guests.map(g => 
      g.guest_id === selectedGuest.guest_id ? { ...g, transport_assigned: transportVal } : g
    ));

    // Update fleet status
    if (matchedVeh) {
      setFleet(fleet.map(v => 
        v.vehicle_id === matchedVeh.vehicle_id ? { ...v, status: 'On Trip' } : v
      ));
    }

    setSelectedGuest(null);
    setSelectedVehicleId('');
  };

  const totalsRSVP = guests.reduce((sum, g) => {
    if (g.rsvp === 'Attending') sum.attending += g.headcount;
    if (g.rsvp === 'Pending') sum.pending += g.headcount;
    if (g.rsvp === 'Declined') sum.declined += 1;
    return sum;
  }, { attending: 0, pending: 0, declined: 0 });

  const canEdit = userRole !== 'client_guest';

  return (
    <div className="guest-transport-view">
      <div className="view-header">
        <div>
          <h2>Guest & Transport Logistics</h2>
          <p className="view-description">RSVP headcount registers, room block liasons, and airport fleet rosters</p>
        </div>
      </div>

      {/* RSVP Stats Row */}
      <div className="kpi-grid" style={{ marginBottom: '1.5rem' }}>
        <div className="glass-card kpi-card glow" style={{ padding: '1rem 1.25rem' }}>
          <div className="kpi-info">
            <h4>Attending Guests</h4>
            <p style={{ color: 'var(--color-success)', fontSize: '1.5rem' }}>{totalsRSVP.attending} Headcount</p>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(16,185,129,0.1)', color: 'var(--color-success)' }}>
            <UserCheck size={20} />
          </div>
        </div>

        <div className="glass-card kpi-card glow" style={{ padding: '1rem 1.25rem' }}>
          <div className="kpi-info">
            <h4>Pending RSVPs</h4>
            <p style={{ color: 'var(--color-warning)', fontSize: '1.5rem' }}>{totalsRSVP.pending} Headcount</p>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(245,158,11,0.1)', color: 'var(--color-warning)' }}>
            <HelpCircle size={20} />
          </div>
        </div>

        <div className="glass-card kpi-card glow" style={{ padding: '1rem 1.25rem' }}>
          <div className="kpi-info">
            <h4>Declined Invites</h4>
            <p style={{ color: 'var(--color-danger)', fontSize: '1.5rem' }}>{totalsRSVP.declined} Guests</p>
          </div>
          <div className="kpi-icon-box" style={{ background: 'rgba(239,68,68,0.1)', color: 'var(--color-danger)' }}>
            <X size={20} />
          </div>
        </div>
      </div>

      <div className="charts-grid" style={{ gridTemplateColumns: '2fr 1.1fr' }}>
        {/* Guest Roster Table */}
        <div className="glass-card">
          <h3>Guest List & Transport Manifest</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>Airport pickups and hotel room mappings</p>
          
          <div className="table-container">
            <table className="custom-table" style={{ fontSize: '0.825rem' }}>
              <thead>
                <tr>
                  <th>Guest Name</th>
                  <th>Category</th>
                  <th>RSVP</th>
                  <th>PMS Room</th>
                  <th>Flight / Arrival</th>
                  <th>Assigned Cab</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {guests.map(guest => (
                  <tr key={guest.guest_id}>
                    <td style={{ fontWeight: '600' }}>
                      {guest.name}
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>
                        {guest.headcount > 0 ? `${guest.headcount} Pax in party` : 'No pax'}
                      </div>
                    </td>
                    <td>{guest.category}</td>
                    <td>
                      <span style={{
                        padding: '0.15rem 0.4rem',
                        fontSize: '0.725rem',
                        borderRadius: '4px',
                        background: guest.rsvp === 'Attending' ? 'rgba(16,185,129,0.12)' : guest.rsvp === 'Pending' ? 'rgba(245,158,11,0.12)' : 'rgba(239,68,68,0.12)',
                        color: guest.rsvp === 'Attending' ? 'var(--color-success)' : guest.rsvp === 'Pending' ? 'var(--color-warning)' : 'var(--color-danger)'
                      }}>
                        {guest.rsvp}
                      </span>
                    </td>
                    <td>
                      {guest.room_id ? (
                        <span style={{ color: 'var(--color-primary)', fontWeight: '600' }}>Room #{guest.room_id}</span>
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>Unassigned</span>
                      )}
                    </td>
                    <td>
                      {guest.flight_info ? (
                        <span style={{ fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <Plane size={10} color="var(--color-info)" /> {guest.flight_info}
                        </span>
                      ) : (
                        <span style={{ color: 'var(--text-muted)' }}>—</span>
                      )}
                    </td>
                    <td>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                        <Car size={10} /> {guest.transport_assigned || 'None'}
                      </span>
                    </td>
                    <td>
                      {canEdit && guest.rsvp === 'Attending' && (
                        <button className="icon-button" title="Assign Airport Cab" onClick={() => setSelectedGuest(guest)}>
                           <Edit2 size={12} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Fleet Logs Register */}
        <div className="glass-card">
          <h3>Fleet Registry Logs</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Vehicles & Driver rosters status</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {fleet.map(veh => (
              <div key={veh.vehicle_id} style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', padding: '0.875rem 1rem', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}>
                <div>
                  <h4 style={{ fontSize: '0.95rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <Bus size={14} color="var(--color-primary)" /> {veh.reg_no}
                  </h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    {veh.type} · Capacity {veh.capacity} Pax
                  </span>
                  <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Driver: {veh.driver_name} ({veh.phone})
                  </div>
                </div>
                <div>
                  <span style={{
                    padding: '0.15rem 0.4rem',
                    fontSize: '0.675rem',
                    fontWeight: '700',
                    borderRadius: '4px',
                    textTransform: 'uppercase',
                    background: veh.status === 'Available' ? 'rgba(16,185,129,0.15)' : 'var(--color-primary-glow)',
                    color: veh.status === 'Available' ? 'var(--color-success)' : 'var(--color-primary)'
                  }}>
                    {veh.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Assign Transport Modal */}
      {selectedGuest && (
        <div className="modal-overlay" onClick={() => setSelectedGuest(null)}>
          <form className="modal-content" onClick={e => e.stopPropagation()} onSubmit={handleAssignTransport}>
            <div className="modal-header">
              <h3>Schedule Transport: {selectedGuest.name}</h3>
              <button className="icon-button" type="button" onClick={() => setSelectedGuest(null)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ background: 'rgba(255,255,255,0.01)', padding: '1rem', border: '1px solid var(--glass-border)', borderRadius: '8px', marginBottom: '1.25rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>GUEST ARIVAL FLIGHT LOG</span>
                <p style={{ fontWeight: '600', marginTop: '0.25rem', fontSize: '0.925rem' }}>
                  {selectedGuest.flight_info || "No Flight Info logged. Assumed local pickup."}
                </p>
                <span style={{ fontSize: '0.725rem', color: 'var(--text-muted)', display: 'block', marginTop: '0.25rem' }}>
                  Total party: {selectedGuest.headcount} Pax
                </span>
              </div>

              <div className="form-group">
                <label>Select Fleet Cab / Driver</label>
                <select className="form-control" value={selectedVehicleId} onChange={e => setSelectedVehicleId(e.target.value)} required>
                  <option value="">Choose Driver and Cab...</option>
                  {fleet.filter(v => v.status === 'Available').map(v => (
                    <option key={v.vehicle_id} value={v.vehicle_id}>
                      {v.driver_name} - {v.type} ({v.capacity} seats remaining)
                    </option>
                  ))}
                  <option value="other">Self-Arranged Private Transport / Outside vendor</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" type="button" onClick={() => setSelectedGuest(null)}>Cancel</button>
              <button className="btn btn-primary" type="submit">Deploy Fleet Duty</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
