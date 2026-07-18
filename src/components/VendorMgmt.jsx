import React, { useState } from 'react';
import { initialVendors } from '../mockData';
import { ShieldCheck, UserCheck, Plus, Search, AlertCircle } from 'lucide-react';

export default function VendorMgmt({ vendors, setVendors, userRole }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newVendor, setNewVendor] = useState({
    company_name: '',
    category: 'Decor & Floral',
    contact: '',
    pan: '',
    gstin: ''
  });

  const handleAddVendor = (e) => {
    e.preventDefault();
    if (!newVendor.company_name) return;

    setVendors([
      ...vendors,
      {
        vendor_id: Date.now(),
        company_name: newVendor.company_name,
        category: newVendor.category,
        rating: 5.0,
        status: 'Active',
        contact: newVendor.contact,
        pan: newVendor.pan,
        gstin: newVendor.gstin
      }
    ]);

    setShowAddModal(false);
    setNewVendor({
      company_name: '',
      category: 'Decor & Floral',
      contact: '',
      pan: '',
      gstin: ''
    });
  };

  const filteredVendors = vendors.filter(v => 
    v.company_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const canEdit = userRole !== 'client_guest';

  return (
    <div className="vendor-mgmt-view">
      <div className="view-header">
        <div>
          <h2>Vendor Network Directory</h2>
          <p className="view-description">Onboard verified suppliers, monitor ratings, and audit statutory GST compliance documents</p>
        </div>
        {canEdit && (
          <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus size={16} /> Onboard Vendor
          </button>
        )}
      </div>

      <div className="glass-card" style={{ marginBottom: '1.5rem', padding: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Search size={16} color="var(--text-secondary)" />
          <input 
            type="text" className="form-control" placeholder="Search vendors by name or category..." 
            value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="glass-card">
        <div className="table-container">
          <table className="custom-table" style={{ fontSize: '0.85rem' }}>
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Category</th>
                <th>Performance Rating</th>
                <th>KYC Documents</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map(vendor => (
                <tr key={vendor.vendor_id}>
                  <td style={{ fontWeight: '600' }}>
                    {vendor.company_name}
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>{vendor.contact}</div>
                  </td>
                  <td>{vendor.category}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <span style={{ color: 'var(--color-warning)' }}>★</span>
                      <span>{vendor.rating} / 5.0</span>
                    </div>
                  </td>
                  <td>
                    {vendor.pan && vendor.gstin ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-success)' }}>
                        <ShieldCheck size={14} /> Verified (GST & PAN)
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--color-warning)' }}>
                        <AlertCircle size={14} /> Pending compliance
                      </div>
                    )}
                  </td>
                  <td>
                    <span style={{
                      padding: '0.15rem 0.4rem',
                      fontSize: '0.725rem',
                      borderRadius: '4px',
                      background: vendor.status === 'Active' ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
                      color: vendor.status === 'Active' ? 'var(--color-success)' : 'var(--color-danger)'
                    }}>
                      {vendor.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Onboard Vendor Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <form className="modal-content" onClick={e => e.stopPropagation()} onSubmit={handleAddVendor}>
            <div className="modal-header">
              <h3>Onboard New Supplier</h3>
              <button className="icon-button" type="button" onClick={() => setShowAddModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label>Company Legal Name</label>
                <input 
                  type="text" className="form-control" placeholder="Royal Palace Caterers" required
                  value={newVendor.company_name} onChange={e => setNewVendor({...newVendor, company_name: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label>Vendor Service Category</label>
                <select 
                  className="form-control"
                  value={newVendor.category} onChange={e => setNewVendor({...newVendor, category: e.target.value})}
                >
                  <option value="Decor & Floral">Decor & Floral</option>
                  <option value="Catering & F&B">Catering & F&B</option>
                  <option value="AV & DJ Lights">AV & DJ Lights</option>
                  <option value="Photography & Video">Photography & Video</option>
                  <option value="Entertainment">Live Entertainment / Bands</option>
                </select>
              </div>

              <div className="form-group">
                <label>Contact Details (Rep Name & Phone)</label>
                <input 
                  type="text" className="form-control" placeholder="Chef Raj (+91 99999 88888)"
                  value={newVendor.contact} onChange={e => setNewVendor({...newVendor, contact: e.target.value})}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>PAN Identifier</label>
                  <input 
                    type="text" className="form-control" placeholder="ABCDE1234F"
                    value={newVendor.pan} onChange={e => setNewVendor({...newVendor, pan: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>GSTIN Register No</label>
                  <input 
                    type="text" className="form-control" placeholder="27ABCDE1234F1Z1"
                    value={newVendor.gstin} onChange={e => setNewVendor({...newVendor, gstin: e.target.value})}
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" type="button" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="btn btn-primary" type="submit">Verify & Register</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
