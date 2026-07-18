import React, { useState } from 'react';
import { initialInvoices, initialEvents } from '../mockData';
import { 
  FileText, 
  Award, 
  IndianRupee, 
  ShieldAlert, 
  Sparkles, 
  Printer, 
  CheckSquare, 
  Clock, 
  ArrowUpRight, 
  ShieldCheck, 
  HelpCircle, 
  TrendingUp, 
  Filter, 
  Download, 
  ArrowRight,
  ShieldAlert as AlertIcon
} from 'lucide-react';

export default function Finance({ bookings, userRole, initialSubTab }) {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [selectedEventPL, setSelectedEventPL] = useState(initialEvents[0]);

  // Tab selector: 'invoices' (original) | 'register' (Image 3)
  const [financeActiveTab, setFinanceActiveTab] = useState(
    initialSubTab === 'billing' ? 'register' : 
    initialSubTab || 'invoices'
  );

  // Calculations for event P&L
  const budget = selectedEventPL.budget;
  const categories = Object.keys(budget);
  
  const totalRevenue = bookings.find(b => b.booking_id === selectedEventPL.booking_id)?.total_amount || 3200000;
  const totalDirectCost = categories.reduce((sum, cat) => sum + budget[cat].actual, 0);
  const grossProfit = totalRevenue - totalDirectCost;
  const grossProfitMargin = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;

  // Mock Data for "Booking Financial Register" (Image 3)
  const financialRegisterList = [
    { client: 'Alex Mercer', event: 'Winter Gala 2024', val: 124500, paid: 30000, nextMilestone: 'Nov 12, 2024', desc: 'Second Installment', status: 'Paid', margin: '32.4%', avatar: 'AM' },
    { client: 'Sarah Kinsley', event: 'Yacht Reception', val: 82000, paid: 15000, nextMilestone: 'Oct 15, 2024', desc: 'Final Payment', status: 'Overdue', margin: '28.9%', avatar: 'SK' },
    { client: 'Julian Lowe', event: 'Tech Summit Dinner', val: 45000, paid: 45000, nextMilestone: 'Nov 01, 2024', desc: 'Balance Due', status: 'Due', margin: '41.2%', avatar: 'JL' },
    { client: 'Blair Palmer', event: 'Corporate Retreat', val: 210000, paid: 105000, nextMilestone: 'Dec 05, 2024', desc: 'Midway Milestone', status: 'Paid', margin: '36.8%', avatar: 'BP' }
  ];

  const getFinancialStatusStyle = (status) => {
    switch (status.toUpperCase()) {
      case 'PAID':
        return { background: 'rgba(16, 185, 129, 0.12)', color: 'var(--color-success)', fontWeight: '700' };
      case 'DUE':
        return { background: 'rgba(245, 158, 11, 0.12)', color: 'var(--color-warning)', fontWeight: '700' };
      case 'OVERDUE':
        return { background: 'rgba(239, 68, 68, 0.12)', color: 'var(--color-danger)', fontWeight: '700' };
      default:
        return { background: '#eaeaea', color: 'var(--text-secondary)' };
    }
  };

  return (
    <div className="finance-view" style={{ animation: 'fadeIn 0.3s ease-out' }}>
      
      {/* Finance Tab Selectors */}
      <div style={{ display: 'flex', gap: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '0.85rem', marginBottom: '2rem' }}>
        <button
          onClick={() => setFinanceActiveTab('invoices')}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: financeActiveTab === 'invoices' ? '3px solid var(--color-primary)' : '3px solid transparent',
            color: financeActiveTab === 'invoices' ? 'var(--color-primary)' : 'var(--text-secondary)',
            fontWeight: financeActiveTab === 'invoices' ? '700' : '500',
            paddingBottom: '0.85rem',
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'var(--transition-fast)'
          }}
        >
          Statutory Invoicing
        </button>
        <button
          onClick={() => setFinanceActiveTab('register')}
          style={{
            background: 'none',
            border: 'none',
            borderBottom: financeActiveTab === 'register' ? '3px solid var(--color-primary)' : '3px solid transparent',
            color: financeActiveTab === 'register' ? 'var(--color-primary)' : 'var(--text-secondary)',
            fontWeight: financeActiveTab === 'register' ? '700' : '500',
            paddingBottom: '0.85rem',
            cursor: 'pointer',
            fontSize: '0.9rem',
            transition: 'var(--transition-fast)'
          }}
        >
          Booking Financial Register
        </button>
      </div>

      {/* ------------------ VIEW 1: STATUTORY TAX INVOICES (Original) ------------------ */}
      {financeActiveTab === 'invoices' && (
        <div style={{ animation: 'fadeIn 0.25s' }}>
          <div className="view-header" style={{ padding: 0, border: 'none' }}>
            <div>
              <h2>Finance & Invoicing Analytics</h2>
              <p className="view-description">GST tax-compliant billing proformas, collection ledgers, and contract margin reports</p>
            </div>
          </div>

          <div className="charts-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
            {/* Invoices List */}
            <div className="glass-card">
              <h3>Statutory Tax Invoices</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>Receivables tracking and collection progress</p>
              
              <div className="table-container">
                <table className="custom-table" style={{ fontSize: '0.825rem' }}>
                  <thead>
                    <tr>
                      <th>Invoice No</th>
                      <th>Client</th>
                      <th>Total Due</th>
                      <th>Collected</th>
                      <th>Status</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map(inv => (
                      <tr key={inv.invoice_id}>
                        <td style={{ fontWeight: '600' }}>{inv.invoice_no}</td>
                        <td>
                          {inv.client_name}
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ref: {inv.booking_ref}</div>
                        </td>
                        <td>₹{inv.total_amount.toLocaleString('en-IN')}</td>
                        <td style={{ color: 'var(--color-success)', fontWeight: '600' }}>₹{inv.paid_amount.toLocaleString('en-IN')}</td>
                        <td>
                          <span style={{
                            padding: '0.15rem 0.4rem',
                            fontSize: '0.7rem',
                            borderRadius: '4px',
                            background: 'rgba(245,158,11,0.15)',
                            color: 'var(--color-warning)'
                          }}>
                            {inv.status}
                          </span>
                        </td>
                        <td>
                          <button className="icon-button" onClick={() => setSelectedInvoice(inv)}>
                            <FileText size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Per-Event Profit & Loss Sheet */}
            <div className="glass-card glow">
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <h3>Per-Event Profit & Loss</h3>
                <span style={{
                  padding: '0.15rem 0.4rem',
                  fontSize: '0.7rem',
                  borderRadius: '4px',
                  background: 'rgba(16,185,129,0.15)',
                  color: 'var(--color-success)',
                  fontWeight: '700'
                }}>
                  Gross Margin: {grossProfitMargin.toFixed(1)}%
                </span>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1.25rem' }}>Event ID: #{selectedEventPL.event_id} · Direct cost vs Contract revenue</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Contracted Revenue (Total Sell):</span>
                  <strong style={{ color: 'var(--color-info)' }}>₹{totalRevenue.toLocaleString('en-IN')}</strong>
                </div>

                {categories.map(cat => (
                  <div key={cat} style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '0.825rem', paddingLeft: '0.5rem' }}>
                    <span style={{ color: 'var(--text-secondary)', textTransform: 'capitalize' }}>— {cat.replace('_', ' ')} Cost:</span>
                    <span>₹{budget[cat].actual.toLocaleString('en-IN')}</span>
                  </div>
                ))}

                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', borderTop: '1px dotted rgba(255,255,255,0.1)', borderBottom: '1px dotted rgba(255,255,255,0.1)', padding: '0.5rem 0', margin: '0.25rem 0' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>Total Direct Operating Cost:</span>
                  <span>₹{totalDirectCost.toLocaleString('en-IN')}</span>
                </div>

                <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: '700' }}>
                  <span>Gross Profit (Margin):</span>
                  <span style={{ color: 'var(--color-success)' }}>₹{grossProfit.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ------------------ VIEW 2: BOOKING FINANCIAL REGISTER (Image 3) ------------------ */}
      {financeActiveTab === 'register' && (
        <div style={{ animation: 'fadeIn 0.25s ease-out' }}>
          
          {/* Header KPI cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
            {[
              { title: 'Total Outstanding', val: '$1,482,900', pct: '+12% vs last month', isGrowth: true },
              { title: 'Collection Efficiency', val: '94.2%', pct: 'Target: 95.0%', isGrowth: false },
              { title: '30-Day Forecast', val: '$325,400', pct: 'Scheduled for collection', isGrowth: false }
            ].map((kpi, idx) => (
              <div className="glass-card" key={idx} style={{ padding: '1.5rem', background: '#ffffff', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '700' }}>{kpi.title}</span>
                  <div style={{ fontSize: '1.85rem', fontWeight: '800', color: 'var(--text-primary)', marginTop: '0.5rem', fontFamily: 'var(--font-title)' }}>{kpi.val}</div>
                  <span style={{ fontSize: '0.725rem', color: kpi.isGrowth ? 'var(--color-success)' : 'var(--text-muted)', fontWeight: '600' }}>{kpi.pct}</span>
                </div>
                <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary)' }}>
                  {idx === 0 ? <IndianRupee size={18} /> : idx === 1 ? <ShieldCheck size={18} /> : <Clock size={18} />}
                </div>
              </div>
            ))}
          </div>

          {/* Table register wrapper */}
          <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem', marginBottom: '2rem' }}>
            <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: '800', margin: 0 }}>Booking Financial Register</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.825rem', margin: '0.15rem 0 0 0' }}>Real-time tracking of milestones and receivables.</p>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Filter size={14} /> Filter
                </button>
                <button className="btn btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Download size={14} /> Export
                </button>
              </div>
            </div>

            <div className="table-container">
              <table className="custom-table" style={{ fontSize: '0.85rem' }}>
                <thead>
                  <tr>
                    <th>Client & Event</th>
                    <th>Total Value</th>
                    <th>Deposit Paid</th>
                    <th>Next Milestone</th>
                    <th>Status</th>
                    <th>Margin %</th>
                    <th style={{ textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {financialRegisterList.map((row, idx) => (
                    <tr key={idx}>
                      <td>
                        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '700', color: 'var(--color-primary)', fontSize: '0.75rem' }}>
                            {row.avatar}
                          </div>
                          <div>
                            <strong style={{ fontSize: '0.875rem', display: 'block', color: 'var(--text-primary)' }}>{row.client}</strong>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{row.event}</span>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontWeight: '700' }}>${row.val.toLocaleString()}</td>
                      <td>${row.paid.toLocaleString()}</td>
                      <td>
                        <strong>{row.nextMilestone}</strong>
                        <div style={{ fontSize: '0.725rem', color: 'var(--text-secondary)' }}>{row.desc}</div>
                      </td>
                      <td>
                        <span style={{ 
                          padding: '0.15rem 0.5rem', 
                          borderRadius: '4px', 
                          fontSize: '0.725rem',
                          ...getFinancialStatusStyle(row.status)
                        }}>{row.status}</span>
                      </td>
                      <td style={{ fontWeight: '600' }}>{row.margin}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button className="icon-button" style={{ color: 'var(--text-muted)' }}><FileText size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer grid panels */}
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '2rem' }}>
            
            {/* Portfolio Credit Health card */}
            <div className="glass-card" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem', display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '120px', height: '120px', flexShrink: 0 }}>
                {/* Simulated circle SVG */}
                <svg viewBox="0 0 36 36" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="#eaeaea" strokeWidth="3" />
                  <path d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="var(--color-primary)" strokeDasharray="90, 100" strokeWidth="3" />
                </svg>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <strong style={{ fontSize: '1.2rem', color: 'var(--text-primary)', display: 'block' }}>90%</strong>
                  <span style={{ fontSize: '0.625rem', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: 'bold' }}>Health</span>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>Portfolio Credit Health</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: '1.4', margin: '0 0 1rem 0' }}>
                  Your overall financial risk is currently <strong>Low</strong>. Only 4% of active bookings have payments overdue by more than 7 days. We recommend automated reminders for Q4 yacht series.
                </p>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button className="btn btn-secondary" onClick={() => alert('Opening detailed Risk report...')} style={{ fontSize: '0.75rem', padding: '0.45rem 1rem' }}>View Risk Report</button>
                  <button className="btn btn-primary" onClick={() => alert('Auto-Pay billing enabled!')} style={{ background: 'var(--color-primary)', border: 'none', fontSize: '0.75rem', padding: '0.45rem 1rem' }}>Enable Auto-Pay</button>
                </div>
              </div>
            </div>

            {/* Smart Collections AI concierge widget */}
            <div className="glass-card glow" style={{ background: '#ffffff', borderRadius: '16px', border: '1px solid var(--glass-border)', padding: '1.75rem', display: 'flex', flexDirection: 'column', justifySelf: 'space-between', justifyContent: 'space-between', position: 'relative' }}>
              <span style={{ position: 'absolute', right: '1.5rem', top: '1.5rem', fontSize: '0.65rem', padding: '0.15rem 0.5rem', background: 'var(--bg-tertiary)', color: 'var(--text-primary)', fontWeight: '700', borderRadius: '4px' }}>PRO FEATURE</span>
              
              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0 0 0.75rem 0', color: 'var(--color-primary)' }}>
                  <Sparkles size={16} /> Smart Collections
                </h4>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', lineHeight: '1.5', margin: 0 }}>
                  Our AI concierge can now predict which clients are likely to miss a milestone based on past behaviors and industry indicators.
                </p>
              </div>

              <button className="btn btn-secondary" onClick={() => alert('Accessing AI forecasting models...')} style={{ border: 'none', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', gap: '0.35rem', padding: 0, cursor: 'pointer', fontWeight: '700', fontSize: '0.8rem', marginTop: '1rem' }}>
                Learn about AI Forecasting <ArrowRight size={14} />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Invoice Viewer Modal */}
      {selectedInvoice && (
        <div className="modal-overlay" onClick={() => setSelectedInvoice(null)}>
          <div className="modal-content" style={{ maxWidth: '750px', background: '#0b0f19' }} onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Proforma Tax Invoice</h3>
              <button className="icon-button" onClick={() => setSelectedInvoice(null)}>×</button>
            </div>
            <div className="modal-body" style={{ color: '#fff', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', justifySelf: 'space-between', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: '#818cf8', fontFamily: 'var(--font-title)' }}>TAX INVOICE</h3>
                  <span>Invoice Serial No: {selectedInvoice.invoice_no}</span>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Date: {selectedInvoice.issue_date}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <strong>GRAND PLAZA HOTELS & RESORTS LTD.</strong>
                  <div>GSTIN: 27AABCG1204M1Z5</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>PAN: AABCG1204M</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>BILL TO CLIENT</span>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem', color: 'var(--color-primary)', marginTop: '0.25rem' }}>{selectedInvoice.client_name}</div>
                  <div>Booking reference: {selectedInvoice.booking_ref}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>TAX PLACE OF SUPPLY</span>
                  <div>Rajasthan, State Code: 08</div>
                  <div>CGST + SGST statutory supply</div>
                </div>
              </div>

              <div style={{ border: '1px solid var(--glass-border)', borderRadius: '6px', overflow: 'hidden', marginBottom: '1.5rem' }}>
                <table className="custom-table" style={{ fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ background: 'rgba(255,255,255,0.02)' }}>
                      <th>Taxable Inclusions</th>
                      <th style={{ textAlign: 'right' }}>Taxable Value</th>
                      <th style={{ textAlign: 'right' }}>CGST (9%)</th>
                      <th style={{ textAlign: 'right' }}>SGST (9%)</th>
                      <th style={{ textAlign: 'right' }}>Net Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontWeight: '600' }}>
                        Banquet venue rental package splits
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'normal' }}>SAC Code: 996311</div>
                      </td>
                      <td style={{ textAlign: 'right' }}>₹{selectedInvoice.subtotal.toLocaleString('en-IN')}</td>
                      <td style={{ textAlign: 'right' }}>₹{selectedInvoice.cgst.toLocaleString('en-IN')}</td>
                      <td style={{ textAlign: 'right' }}>₹{selectedInvoice.sgst.toLocaleString('en-IN')}</td>
                      <td style={{ textAlign: 'right', fontWeight: '600' }}>₹{selectedInvoice.total_amount.toLocaleString('en-IN')}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', width: '280px', justifySelf: 'space-between', justifyContent: 'space-between' }}>
                  <span>Gross Invoice Total:</span>
                  <strong>₹{selectedInvoice.total_amount.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', width: '280px', justifySelf: 'space-between', justifyContent: 'space-between', color: 'var(--color-success)' }}>
                  <span>Total Payments Received:</span>
                  <strong>-₹{selectedInvoice.paid_amount.toLocaleString('en-IN')}</strong>
                </div>
                <div style={{ display: 'flex', width: '280px', justifySelf: 'space-between', justifyContent: 'space-between', fontSize: '1.1rem', color: 'var(--color-danger)', borderTop: '1px dotted rgba(255,255,255,0.1)', paddingTop: '0.25rem' }}>
                  <span>Net Outstanding Balance:</span>
                  <strong>₹{(selectedInvoice.total_amount - selectedInvoice.paid_amount).toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem', fontStyle: 'italic', textAlign: 'center' }}>
                * This is a computer generated proforma tax document issued by EventHub 360 platform, requiring no physical signatures.
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setSelectedInvoice(null)}><Printer size={14} /> Print PDF</button>
              <button className="btn btn-primary" onClick={() => setSelectedInvoice(null)}>Close Invoice</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
