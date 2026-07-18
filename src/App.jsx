import React, { useState } from 'react';
import { 
  initialTenants, 
  initialRoles, 
  initialLeads, 
  initialBookings, 
  initialRooms, 
  initialVendors 
} from './mockData';

// Component Imports
import Dashboard from './components/Dashboard';
import CRM from './components/CRM';
import Quotation from './components/Quotation';
import HotelPMS from './components/HotelPMS';
import EventPlanning from './components/EventPlanning';
import GuestTransport from './components/GuestTransport';
import BanquetMgmt from './components/BanquetMgmt';
import TourismMgmt from './components/TourismMgmt';
import Finance from './components/Finance';
import VendorMgmt from './components/VendorMgmt';
import AIAssistant from './components/AIAssistant';
import FrontendWebsite from './components/FrontendWebsite';

// Icon Imports
import { 
  LayoutDashboard, 
  Users, 
  Calculator, 
  BedDouble, 
  CalendarDays, 
  Bus, 
  Utensils, 
  Map, 
  IndianRupee, 
  Layers, 
  Sparkles, 
  Bell, 
  UserSquare2,
  Building2,
  AlertTriangle,
  Globe,
  Heart,
  Mail,
  ShieldCheck,
  BookOpen,
  TrendingUp,
  FileText
} from 'lucide-react';

export default function App() {
  // Global States
  const [tenants] = useState(initialTenants);
  const [selectedTenantId, setSelectedTenantId] = useState(1);
  const [userRole, setUserRole] = useState('super_admin');
  const [activeView, setActiveView] = useState('dashboard');
  const [viewMode, setViewMode] = useState('website'); // 'website' or 'admin'
  
  // Simulated Database states (shared across modules)
  const [leads, setLeads] = useState(initialLeads);
  const [bookings, setBookings] = useState(initialBookings);
  const [rooms, setRooms] = useState(initialRooms);
  const [vendors, setVendors] = useState(initialVendors);

  const addLead = (newLead) => {
    setLeads(prevLeads => [newLead, ...prevLeads]);
  };
  
  // Notification menu toggle
  const [showNotifMenu, setShowNotifMenu] = useState(false);

  const activeTenant = tenants.find(t => t.tenant_id === Number(selectedTenantId)) || tenants[0];

  // Static alerts list simulating the cross-module notification engine (FR-NOT-005)
  const simulatedAlerts = [
    { id: 1, type: 'warning', text: 'Sapphire Lawn: Potential conflict on Oct 24 bookings.', time: '10m ago' },
    { id: 2, type: 'info', text: 'New lead "Elena Rostova" attributed from Marketplace.', time: '1h ago' },
    { id: 3, type: 'success', text: 'Invoice #104 auto-reconciled with UPI payment.', time: '3h ago' }
  ];

  // RBAC Permission check utility (matches standard requirements)
  const isViewPermitted = (view) => {
    if (userRole === 'super_admin' || userRole === 'company_owner') return true;
    
    switch(view) {
      case 'dashboard': return true;
      case 'crm':
      case 'leads_scoring': return ['sales_mgr', 'event_mgr'].includes(userRole);
      case 'quotation':
      case 'proposals':
      case 'templates':
      case 'approvals':
      case 'comms_center': return ['sales_mgr', 'finance_mgr'].includes(userRole);
      case 'pms':
      case 'room_inventory': return ['hotel_mgr', 'event_mgr'].includes(userRole);
      case 'planning':
      case 'booking-command':
      case 'analytics_insights': return ['event_mgr'].includes(userRole);
      case 'guest_fleet':
      case 'transport': return ['event_mgr', 'hotel_mgr'].includes(userRole);
      case 'banquet': return ['event_mgr', 'hotel_mgr'].includes(userRole);
      case 'tourism': return ['sales_mgr', 'event_mgr'].includes(userRole);
      case 'finance':
      case 'billing': return ['finance_mgr'].includes(userRole);
      case 'vendors': return ['event_mgr', 'finance_mgr', 'sales_mgr'].includes(userRole);
      case 'ai_hub': return true;
      case 'notifications': return true;
      default: return false;
    }
  };

  const renderActiveView = () => {
    if (!isViewPermitted(activeView)) {
      return (
        <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
          <AlertTriangle size={48} color="var(--color-danger)" style={{ marginBottom: '1.5rem', justifySelf: 'center' }} />
          <h3>Access Denied (RBAC Enforced)</h3>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.5rem', maxWidth: '400px', margin: '0.5rem auto' }}>
            Your current role <strong>"{initialRoles.find(r => r.code === userRole)?.name}"</strong> does not hold credentials to view the requested directory scope.
          </p>
          <button className="btn btn-primary" style={{ marginTop: '1.5rem' }} onClick={() => setActiveView('dashboard')}>
            Return to Dashboard
          </button>
        </div>
      );
    }

    switch (activeView) {
      case 'dashboard':
        return <Dashboard bookings={bookings} leads={leads} rooms={rooms} setView={setActiveView} />;
      case 'crm':
      case 'leads_scoring':
        return <CRM leads={leads} setLeads={setLeads} userRole={userRole} />;
      case 'quotation':
      case 'proposals':
        return <Quotation leads={leads} bookings={bookings} setBookings={setBookings} setLeads={setLeads} userRole={userRole} initialSubTab="all_quotes" />;
      case 'templates':
        return <Quotation leads={leads} bookings={bookings} setBookings={setBookings} setLeads={setLeads} userRole={userRole} initialSubTab="templates" />;
      case 'approvals':
        return <Quotation leads={leads} bookings={bookings} setBookings={setBookings} setLeads={setLeads} userRole={userRole} initialSubTab="pending_approval" />;
      case 'comms_center':
        return <Quotation leads={leads} bookings={bookings} setBookings={setBookings} setLeads={setLeads} userRole={userRole} initialSubTab="comms_center" />;
      case 'pms':
      case 'room_inventory':
        return <HotelPMS rooms={rooms} setRooms={setRooms} bookings={bookings} userRole={userRole} />;
      case 'planning':
        return <EventPlanning userRole={userRole} initialSubTab="registry" />;
      case 'booking-command':
        return <EventPlanning userRole={userRole} initialSubTab="booking-command" />;
      case 'analytics_insights':
        return <EventPlanning userRole={userRole} initialSubTab="analytics_insights" />;
      case 'guest_fleet':
        return <GuestTransport userRole={userRole} />;
      case 'transport':
        return <GuestTransport userRole={userRole} />;
      case 'banquet':
        return <BanquetMgmt userRole={userRole} />;
      case 'tourism':
        return <TourismMgmt userRole={userRole} />;
      case 'finance':
        return <Finance bookings={bookings} userRole={userRole} initialSubTab="invoices" />;
      case 'billing':
        return <Finance bookings={bookings} userRole={userRole} initialSubTab="billing" />;
      case 'vendors':
        return <VendorMgmt vendors={vendors} setVendors={setVendors} userRole={userRole} />;
      case 'ai_hub':
        return <AIAssistant rooms={rooms} bookings={bookings} leads={leads} vendors={vendors} />;
      case 'notifications':
        return <Quotation leads={leads} bookings={bookings} setBookings={setBookings} setLeads={setLeads} userRole={userRole} initialSubTab="comms_center" />;
      default:
        return <Dashboard bookings={bookings} leads={leads} rooms={rooms} setView={setActiveView} />;
    }
  };

  // Nav menu item component
  const NavItem = ({ viewCode, icon: Icon, label }) => {
    const active = activeView === viewCode;
    const permitted = isViewPermitted(viewCode);
    
    if (!permitted) return null; // Hide completely in UI if not authorized

    return (
      <div 
        className={`sidebar-item ${active ? 'active' : ''}`} 
        onClick={() => setActiveView(viewCode)}
      >
        <Icon size={18} />
        <span>{label}</span>
      </div>
    );
  };

  if (viewMode === 'website') {
    return <FrontendWebsite setViewMode={setViewMode} addLead={addLead} />;
  }

  return (
    <div className="app-shell" style={{ '--color-primary': activeTenant.primaryColor, '--color-accent': activeTenant.accentColor }}>
      {/* Sidebar navigation panel */}
      <div className="sidebar">
        <div className="sidebar-header" style={{ padding: '1.25rem 1.5rem' }}>
          <div className="sidebar-logo" onClick={() => setViewMode('website')} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '0.15rem' }}>
            <span style={{ fontSize: '1.35rem', fontWeight: '800', color: 'var(--color-primary)', letterSpacing: '-0.01em', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Sparkles size={18} style={{ color: 'var(--color-accent)' }} /> EventHub360
            </span>
            <span style={{ fontSize: '0.625rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', paddingLeft: '1.5rem' }}>ENTERPRISE CONCIERGE</span>
          </div>
        </div>

        <div className="sidebar-menu">
          <div 
            className="sidebar-item" 
            style={{ marginBottom: '1rem', background: 'var(--color-primary-glow)', color: 'var(--color-primary)', border: '1px solid var(--glass-border)' }}
            onClick={() => setViewMode('website')}
          >
            <Globe size={18} style={{ color: 'var(--color-primary)' }} />
            <span>Exit Demo (Web)</span>
          </div>
          
          <div className="sidebar-section-title">Core Operations</div>
          <NavItem viewCode="dashboard" icon={LayoutDashboard} label="Dashboard Hub" />
          <NavItem viewCode="crm" icon={Users} label="CRM & Leads" />
          <NavItem viewCode="leads_scoring" icon={Sparkles} label="AI Lead Scoring" />
          
          <div className="sidebar-section-title">Quotation & Contracts</div>
          <NavItem viewCode="quotation" icon={Calculator} label="Quotation Builder" />
          <NavItem viewCode="proposals" icon={FileText} label="Client Proposals" />
          <NavItem viewCode="templates" icon={BookOpen} label="Template Library" />
          <NavItem viewCode="approvals" icon={ShieldCheck} label="Approvals Workbench" />
          <NavItem viewCode="comms_center" icon={Mail} label="Comms Dispatcher" />
          
          <div className="sidebar-section-title">Lodging & Rooms</div>
          <NavItem viewCode="pms" icon={BedDouble} label="Hotel PMS Map" />
          <NavItem viewCode="room_inventory" icon={CalendarDays} label="Rooms & Blocks" />
          
          <div className="sidebar-section-title">Events Logistics</div>
          <NavItem viewCode="planning" icon={Heart} label="Wedding Workspace" />
          <NavItem viewCode="booking-command" icon={Layers} label="Command Center" />
          <NavItem viewCode="analytics_insights" icon={TrendingUp} label="Performance Analytics" />
          <NavItem viewCode="guest_fleet" icon={Users} label="Guests List" />
          <NavItem viewCode="transport" icon={Bus} label="Transport & Fleet" />
          <NavItem viewCode="banquet" icon={Utensils} label="Banquet Operations" />
          <NavItem viewCode="tourism" icon={Map} label="Itineraries & Tours" />
          
          <div className="sidebar-section-title">Finance & Network</div>
          <NavItem viewCode="finance" icon={IndianRupee} label="Finance & Invoicing" />
          <NavItem viewCode="billing" icon={Layers} label="Financial Register" />
          <NavItem viewCode="vendors" icon={Building2} label="Vendor Directory" />
          <NavItem viewCode="notifications" icon={Bell} label="Notification Dispatch" />
          <NavItem viewCode="ai_hub" icon={Sparkles} label="AI Concierge Hub" />
        </div>

        {/* Tenant branding badge */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--glass-border)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <div>License Plan: <strong>{activeTenant.plan}</strong></div>
          <div>Tenant Host: <code>{activeTenant.subdomain}.eh360.com</code></div>
        </div>
      </div>

      {/* Main content body */}
      <div className="main-content">
        {/* Header bar */}
        <div className="header-bar">
          <div className="header-left">
            {/* Multi-tenant Selector */}
            <div className="tenant-select-container">
              <Building2 size={16} color="var(--text-secondary)" />
              <select 
                className="custom-select" 
                value={selectedTenantId} 
                onChange={e => setSelectedTenantId(Number(e.target.value))}
              >
                {tenants.map(t => (
                  <option key={t.tenant_id} value={t.tenant_id}>{t.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="header-right" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            {/* Exit Demo Button */}
            <button 
              className="btn btn-secondary" 
              style={{ padding: '0.4rem 0.85rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.35rem', height: '34px', border: '1px solid var(--glass-border)', cursor: 'pointer' }} 
              onClick={() => setViewMode('website')}
            >
              <Globe size={14} style={{ color: 'var(--color-primary)' }} />
              <span>Exit Demo</span>
            </button>

            {/* RBAC Role Switcher */}
            <div className="role-switcher">
              <UserSquare2 size={14} color="var(--color-primary)" style={{ marginRight: '4px' }} />
              <span>Role:</span>
              <select 
                className="custom-select" 
                style={{ background: 'transparent', border: 'none', padding: '0 0.5rem', fontSize: '0.8rem', fontWeight: 'bold', color: 'var(--color-primary)' }}
                value={userRole} 
                onChange={e => setUserRole(e.target.value)}
              >
                {initialRoles.map(role => (
                  <option key={role.code} value={role.code}>{role.name}</option>
                ))}
              </select>
            </div>

            {/* Notification engine bell indicator */}
            <div style={{ position: 'relative' }}>
              <button className="icon-button" onClick={() => setShowNotifMenu(!showNotifMenu)}>
                <Bell size={18} />
                <span className="notification-badge"></span>
              </button>
              
              {showNotifMenu && (
                <div style={{
                  position: 'absolute',
                  top: '40px',
                  right: 0,
                  width: '320px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: '8px',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                  padding: '1rem',
                  zIndex: 99
                }}>
                  <h4 style={{ fontSize: '0.85rem', marginBottom: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                    System Alerts & Escalations
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {simulatedAlerts.map(alert => (
                      <div key={alert.id} style={{ fontSize: '0.8rem', display: 'flex', gap: '0.5rem' }}>
                        <span style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          background: alert.type === 'warning' ? 'var(--color-danger)' : alert.type === 'success' ? 'var(--color-success)' : 'var(--color-info)',
                          marginTop: '5px',
                          flexShrink: 0
                        }}></span>
                        <div>
                          <div>{alert.text}</div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{alert.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Workspace views rendered reactively */}
        <div className="workspace-view">
          {renderActiveView()}
        </div>
      </div>

      {/* Floating AI Chat Assistant */}
      <AIAssistant rooms={rooms} bookings={bookings} leads={leads} vendors={vendors} />
    </div>
  );
}
