import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Users, 
  Calculator, 
  BedDouble, 
  CalendarDays, 
  Bus, 
  Utensils, 
  Map, 
  IndianRupee, 
  Layers,
  ChevronRight,
  MessageSquare,
  ShieldCheck,
  Zap,
  Globe2,
  Check,
  Star,
  LayoutDashboard,
  Building2,
  Briefcase,
  FileText,
  BookOpen,
  ListFilter,
  TrendingUp
} from 'lucide-react';

export default function FrontendWebsite({ setViewMode, addLead }) {
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    eventDate: '',
    budget: '',
    headcount: '',
    venue: '',
    notes: ''
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [pricingPeriod, setPricingPeriod] = useState('monthly'); // 'monthly' or 'yearly'
  const [activeFeatureCategory, setActiveFeatureCategory] = useState('crm'); // 'crm' or 'quotes'
  const [activeFeatureTab, setActiveFeatureTab] = useState('dashboard');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.eventDate) {
      alert('Please fill out name, email, and event date.');
      return;
    }

    // Map form data to lead format in mockData.js
    const newLead = {
      lead_id: Date.now(),
      contact_name: formData.name,
      email: formData.email,
      phone: formData.phone || '+91 99999 88888',
      source: 'Frontend Website Form',
      event_type: formData.eventType,
      event_date: formData.eventDate,
      budget: Number(formData.budget) || 500000,
      headcount: Number(formData.headcount) || 100,
      stage: 'New',
      venue_preference: formData.venue || 'TBD Resort',
      owner: 'Karan Singh',
      notes: formData.notes || 'Inquiry created via public website demo form.'
    };

    // Add lead to React state
    addLead(newLead);
    setFormSubmitted(true);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: 'Wedding',
      eventDate: '',
      budget: '',
      headcount: '',
      venue: '',
      notes: ''
    });
    setFormSubmitted(false);
  };

  const featureTabs = [
    // CRM & Operations Category
    {
      id: 'dashboard',
      category: 'crm',
      label: 'Executive Dashboard',
      icon: LayoutDashboard,
      title: 'Executive Hub for Hospitality Management',
      desc: 'Get an overview of your complete hospitality operations. Track pipeline value, qualified event deals, pending negotiations, and real-time conversion rates across all properties.',
      image: '/images/dashboard.jpg',
      bullet1: 'Real-time pipeline value forecasting',
      bullet2: 'Comprehensive team performance indicators',
      bullet3: 'Integrates with sales leads, bookings, and billing'
    },
    {
      id: 'pipeline',
      category: 'crm',
      label: 'CRM Pipeline',
      icon: Users,
      title: 'Visual Pipeline Funnel for Event Planners',
      desc: 'Manage event leads across the sales funnel from discovery to closing. Drag-and-drop cards to shift leads through stages like New, Contacted, and Qualified. Easily track client headcount and budgets.',
      image: '/images/pipeline.jpg',
      bullet1: 'Visually rich pipelines matching sales stages',
      bullet2: 'Real-time budget and date attribution indicators',
      bullet3: 'One-click lead conversion into booking orders'
    },
    {
      id: 'communications',
      category: 'crm',
      label: 'Communication Center',
      icon: MessageSquare,
      title: 'Omnichannel Guest & Client Communications',
      desc: 'Centralize email, WhatsApp, and SMS interactions inside a single feed. Send instant booking confirmations, follow-up messages, and F&B menus to guests without tab-switching.',
      image: '/images/communications.jpg',
      bullet1: 'Aggregated thread history (Email, WhatsApp, SMS)',
      bullet2: 'Inline template insertion for files (guest lists, brochures)',
      bullet3: 'Immediate responder notifications for sales staff'
    },
    {
      id: 'lead-scoring',
      category: 'crm',
      label: 'AI Lead Scoring',
      icon: Sparkles,
      title: 'Predictive Analytics & Intent Scoring',
      desc: 'Leverage predictive AI model matrices to score inbound opportunities. Analyze wait times, engagement factors, and budget alignment to prioritize high-value bookings.',
      image: '/images/lead-scoring.jpg',
      bullet1: 'Real-time AI insights engine conversion predictions',
      bullet2: 'Dynamic Lead Quality Matrix (radar chart indicators)',
      bullet3: 'Real-time budget alignment filters (Premium vs Mid-tier)'
    },
    {
      id: 'analytics',
      category: 'crm',
      label: 'Analytics & Insights',
      icon: Layers,
      title: 'Predictive Hospitality Forecasting & ROI Insights',
      desc: 'Access deep metrics on total revenue forecast, average lead aging times, direct vs organic lead source distributions, and individual sales owner close rates.',
      image: '/images/analytics.jpg',
      bullet1: 'Revenue forecasting and comparison charts',
      bullet2: 'Lead aging breakdowns (fresh, warm, stale, cold)',
      bullet3: 'Real-time organic, search, and referral attribution'
    },
    {
      id: 'accounts',
      category: 'crm',
      label: 'Enterprise Accounts',
      icon: Building2,
      title: 'Corporate Accounts & Relationship Manager',
      desc: 'Maintain a direct directory of all corporate partnerships, regional agencies, and group reservation clients. View historical Life-Time Value (LTV), active pipelines, and accounts health.',
      image: '/images/accounts.jpg',
      bullet1: 'Direct group accounts directory and filter engine',
      bullet2: 'Real-time LTV metrics and average account sizing',
      bullet3: 'Dedicated account owners tracking active leads'
    },
    {
      id: 'lead-detail',
      category: 'crm',
      label: 'Lead 360 Profile',
      icon: Briefcase,
      title: 'Unified 360° Lead Profiles and Interaction Timelines',
      desc: 'Access the complete historical profile of event organizers. Track event vision, custom budgets split, next steps action checklists, document attachments, and historical email/WhatsApp chats.',
      image: '/images/lead-detail.jpg',
      bullet1: 'Detailed Event Vision specs (guest count, menu, date)',
      bullet2: 'Consolidated interaction timeline (Call, Email, WhatsApp)',
      bullet3: 'Shared files (Quotations, PDFs, spreadsheets) and notes'
    },
    {
      id: 'booking-command',
      category: 'crm',
      label: 'Command Center',
      icon: Sparkles,
      title: 'Booking 360° Command Center',
      desc: 'Access a unified event operational control panel. Monitor connected CRM lead records, final quotation versions, active Banquet Event Orders (BEOs), financial ledgers, and assigned staff.',
      image: '/images/media__1784342252730.jpg',
      bullet1: 'Connected CRM Lead and Signed Proposal Ecosystem',
      bullet2: 'Active Banquet Event Order (BEO) fulfillment indicators',
      bullet3: 'Real-time client sentiment tone analysis tracker'
    },
    {
      id: 'booking-mgmt',
      category: 'crm',
      label: 'Booking Registry',
      icon: Layers,
      title: 'Global Bookings Registry',
      desc: 'Oversee and coordinate your active inventory of event dates, guests count, and luxury venue holdings. Toggle between visual grids and structured tables with custom pagination.',
      image: '/images/media__1784342248341.jpg',
      bullet1: 'Switchable list table and Kanban progress boards',
      bullet2: 'Clear BEO drafting, inquiry, and confirmed status labels',
      bullet3: 'Multi-day duration tracking and total contract values'
    },
    {
      id: 'booking-filters',
      category: 'crm',
      label: 'Advanced Filters',
      icon: ListFilter,
      title: 'Advanced Dates & Venues Query Filters',
      desc: 'Instantly query high volumes of reservation entries. Filter by custom date ranges, venue properties, event types, client names, and minimum revenue brackets.',
      image: '/images/media__1784342282063.jpg',
      bullet1: 'Instant dropdown selector controls (dates, venues, types)',
      bullet2: 'Expandable advanced criteria drawer panel',
      bullet3: 'Integrated data reset commands for rapid querying'
    },
    {
      id: 'booking-financials',
      category: 'crm',
      label: 'Financial Register',
      icon: IndianRupee,
      title: 'Booking Financial Register & Milestones',
      desc: 'Track deposit collections and outstanding receivables. View collection efficiency percentages, 30-day forecast models, portfolio credit health rings, and enable auto-pay rules.',
      image: '/images/media__1784342270516.jpg',
      bullet1: 'Milestone payment schedules (deposit, installment, final)',
      bullet2: 'Portfolio Credit Health percentage rings visualization',
      bullet3: 'Smart Collections pro concierge forecasting models'
    },
    {
      id: 'booking-analytics',
      category: 'crm',
      label: 'Booking Analytics',
      icon: TrendingUp,
      title: 'Booking Performance & Resource Contention',
      desc: 'Analyze pipeline conversion funnels and predict operational bottlenecks. Track weekly gross revenue sparklines, conversion rates, and spot resource overlaps on specific event dates.',
      image: '/images/media__1784342275337.jpg',
      bullet1: 'Leads to Confirmed bookings funnel analytics',
      bullet2: 'Resource Contention capacity heatmaps visualization',
      bullet3: 'Critical load calendar warning notifications'
    },

    // Quotations & Proposals Category
    {
      id: 'quote-builder',
      category: 'quotes',
      label: 'Quote Builder',
      icon: Calculator,
      title: 'Interactive Itemized Quotation Builder',
      desc: 'Build complex client quotes by dragging and dropping catalog items (venues, catering, floral decoration, sound). Adjust quantities, apply unit discounts, and calculate taxes in real-time.',
      image: '/images/quote-builder.jpg',
      bullet1: 'Itemized sections for Venue, Floral, Catering, and Sound',
      bullet2: 'Real-time net profit margin indicators during calculation',
      bullet3: 'Automatic tax rates calculation and live drafts auto-save'
    },
    {
      id: 'quote-dashboard',
      category: 'quotes',
      label: 'Quotation Dashboard',
      icon: LayoutDashboard,
      title: 'Quotations Pipeline Forecasts & Conversion Funnels',
      desc: 'Get a birds-eye view of your proposal pipeline. Track total value of all drafts, monthly trends, status breakdowns (Accepted, Sent, Drafts, Expired), and conversion rates.',
      image: '/images/quote-dashboard.jpg',
      bullet1: 'Total Quotations vs Revenue Pipeline status boards',
      bullet2: 'Visual conversion funnel tracking contracts signed',
      bullet3: 'Queue registry for pending approvals and escalations'
    },
    {
      id: 'quote-list',
      category: 'quotes',
      label: 'Active Quotes',
      icon: Layers,
      title: 'Global Active Quotations Registry',
      desc: 'Monitor all client proposal states. Group proposals by corporate client, tracking event type, date, margin details, and status updates (Accepted, Sent, Draft, Expired).',
      image: '/images/quote-list.jpg',
      bullet1: 'Fully searchable and filterable database list',
      bullet2: 'Side-by-side margin percentage tracking per quote',
      bullet3: 'Color-coded status pills for immediate action'
    },
    {
      id: 'proposal-doc',
      category: 'quotes',
      label: 'Client Proposals',
      icon: FileText,
      title: 'Beautiful Interactive Proposals for Clients',
      desc: 'Export and email proposals directly to clients. The custom proposal template includes cover pages, event welcome message, custom moodboards, and a clear guest summary details.',
      image: '/images/proposal-doc.jpg',
      bullet1: 'Dynamic Document Map index table sidebar',
      bullet2: 'Sleek welcome message with event summary details',
      bullet3: 'Send directly to client portal via one-click triggers'
    },
    {
      id: 'price-book',
      category: 'quotes',
      label: 'Global Price Book',
      icon: BookOpen,
      title: 'Global Price Book & Venues Inventory Rate Cards',
      desc: 'Centralize venue rentals, service rates, and catering markups. Toggle seasonal pricing rules and customize base rates per property hall, sky terrace, or estate lawns.',
      image: '/images/price-book.jpg',
      bullet1: 'Visually rich rate cards with pricing details',
      bullet2: 'Toggle for seasonal pricing adjustments',
      bullet3: 'Direct upload triggers for adding new rates'
    },
    {
      id: 'quote-templates',
      category: 'quotes',
      label: 'Template Library',
      icon: BookOpen,
      title: 'Proposal Templates Library',
      desc: 'Access pre-curated template layouts (Luxury Weddings, Corporate Galas, Hotel Partnerships) with rating stats and historical usage counts to build high-conversion proposals.',
      image: '/images/media__1784341061576.jpg',
      bullet1: 'Dynamic categories (Wedding, Corporate, Partnerships)',
      bullet2: 'Star ratings and historical usage count indicators',
      bullet3: 'One-click proposal instantiation from library assets'
    },
    {
      id: 'quote-approvals',
      category: 'quotes',
      label: 'Approvals Workbench',
      icon: ShieldCheck,
      title: 'Approvals Workbench & Review Chat',
      desc: 'Enforce multi-level approval guardrails. Review manager/finance queues, track SLA turnaround time constraints, and engage in reviewer discussion thread notes.',
      image: '/images/media__1784341056641.jpg',
      bullet1: 'Multi-level workflow breadcrumbs progress indicators',
      bullet2: 'Expected SLA turnaround time bar graphs tracker',
      bullet3: 'Internal comments thread for reviewers collaboration'
    },
    {
      id: 'quote-comparison',
      category: 'quotes',
      label: 'Version Comparison',
      icon: Layers,
      title: 'Proposal Versioning & History Comparison',
      desc: 'Monitor quote versions side-by-side. Track price adjustments, profit margins variance (+13.4% / +4%), line items revisions, and deposit conditions shifts in real-time.',
      image: '/images/media__1784342257326.png',
      bullet1: 'Archived vs Current Active comparison columns',
      bullet2: 'Removed items strikethroughs and highlighted edits',
      bullet3: 'Margin gains and deposit terms relaxation analysis'
    },
    {
      id: 'quote-milestone',
      category: 'quotes',
      label: 'Milestone Confetti',
      icon: Sparkles,
      title: 'Client Signature Acceptance & Confetti Milestones',
      desc: 'Celebrate closed bookings with a dedicated Milestone Reached dashboard showing deposit confirmation, active coordinate countdown, allocated suppliers, and workflow activation buttons.',
      image: '/images/media__1784342243921.png',
      bullet1: 'Interactive confetti party canvas animations',
      bullet2: 'Allocated vendor costs overview list (catering, lights)',
      bullet3: 'One-click operational event workflow instantiation'
    },
    {
      id: 'quote-comms',
      category: 'quotes',
      label: 'Dispatch Center',
      icon: MessageSquare,
      title: 'Omnichannel Proposal Dispatch & Readiness Checks',
      desc: 'Draft email, WhatsApp, and SMS proposals directly from the dashboard. Insert message templates, append proposal PDFs, and review Burgundy Send Readiness criteria before sending.',
      image: '/images/media__1784339390781.jpg',
      bullet1: 'Email, WhatsApp, and SMS composer tab integration',
      bullet2: 'Send Readiness checks ensuring locked PDF attachments',
      bullet3: 'Draft templates queue with one-click selector cards'
    }
  ];

  const activeCategoryTabs = featureTabs.filter(tab => tab.category === activeFeatureCategory);

  return (
    <div className="website-root">
      {/* Decorative Glow Elements */}
      <div className="glow-blob glow-blob-1"></div>
      <div className="glow-blob glow-blob-2"></div>
      <div className="glow-blob glow-blob-3"></div>

      {/* Navigation Header */}
      <nav className="web-nav">
        <div className="web-nav-container">
          <div className="web-logo">
            <Sparkles className="web-logo-icon" size={24} />
            <span>EventHub 360</span>
          </div>
          
          <div className="web-nav-links">
            <a href="#features">Features</a>
            <a href="#demo">Sandbox</a>
            <a href="#pricing">Pricing</a>
            <a href="#testimonials">Testimonials</a>
            <a href="#book">Inquiry</a>
          </div>

          <div className="web-nav-actions">
            <button className="btn btn-secondary web-nav-btn-hide" onClick={() => setViewMode('admin')}>
              Sign In
            </button>
            <button className="btn btn-primary btn-glow" onClick={() => setViewMode('admin')}>
              Launch App Demo <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="web-hero">
        <div className="web-hero-container">
          <div className="web-hero-badge">
            <Zap size={14} style={{ color: 'var(--color-accent)' }} /> <span>Unified CRM, PMS, and Event Operations OS</span>
          </div>
          
          <h1 className="web-hero-title">
            The OS for Modern <br />
            <span className="gradient-text">Events & Hospitality</span>
          </h1>
          
          <p className="web-hero-subtitle">
            One multi-tenant platform to run your hotel PMS, venue banquets, client pipelines, quotations, guest logistics, and vendor rosters. Boost team productivity and increase sales margins.
          </p>

          <div className="web-hero-actions">
            <button className="btn btn-primary btn-lg btn-glow" onClick={() => {
              const el = document.getElementById('book');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}>
              Request a Demo
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => setViewMode('admin')}>
              Try Workspace Demo
            </button>
          </div>

          {/* Hero Dashboard Graphic Mockup using real screenshot */}
          <div className="web-hero-mockup-wrapper">
            <div className="web-hero-mockup-frame">
              <div className="mockup-header">
                <div className="mockup-dots">
                  <span className="dot dot-r"></span>
                  <span className="dot dot-y"></span>
                  <span className="dot dot-g"></span>
                </div>
                <div className="mockup-search">https://workspace.eventhub360.com/grandplaza/dashboard</div>
              </div>
              <div className="mockup-body-image">
                <img 
                  src="/images/dashboard.jpg" 
                  alt="EventHub 360 CRM & Hospitality Dashboard" 
                  className="hero-dashboard-img" 
                />
              </div>
            </div>
            <div className="mockup-reflection"></div>
          </div>
        </div>
      </header>

      {/* Core Features Overview */}
      <section id="features" className="web-features">
        <div className="section-header">
          <span className="section-badge">Platform Modules</span>
          <h2>Engineered for High-Stake Logistics</h2>
          <p>Ditch the chaos of offline spreadsheets and fragmented chat threads. Access custom modules engineered specifically for hospitality groups and premium planners.</p>
        </div>

        <div className="web-features-tab-container">
          {/* Category Selector Tabs */}
          <div className="category-selector-nav">
            <button 
              className={`category-nav-btn ${activeFeatureCategory === 'crm' ? 'active' : ''}`}
              onClick={() => { setActiveFeatureCategory('crm'); setActiveFeatureTab('dashboard'); }}
            >
              CRM & Operations
            </button>
            <button 
              className={`category-nav-btn ${activeFeatureCategory === 'quotes' ? 'active' : ''}`}
              onClick={() => { setActiveFeatureCategory('quotes'); setActiveFeatureTab('quote-builder'); }}
            >
              Quotations & Proposals
            </button>
          </div>

          {/* Specific Sub Tabs */}
          <div className="features-tabs-nav">
            {activeCategoryTabs.map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={`feature-tab-btn ${activeFeatureTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveFeatureTab(tab.id)}
                >
                  <TabIcon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="feature-tab-content-panel">
            {activeCategoryTabs.map((tab) => {
              if (tab.id !== activeFeatureTab) return null;
              const TabIcon = tab.icon;
              return (
                <div key={tab.id} className="tab-pane active-pane">
                  <div className="tab-pane-info">
                    <div className="tab-pane-icon-badge">
                      <TabIcon size={24} />
                    </div>
                    <h3>{tab.title}</h3>
                    <p>{tab.desc}</p>
                    
                    <ul className="tab-bullets">
                      <li>
                        <CheckCircle2 size={16} className="bullet-check" />
                        <span>{tab.bullet1}</span>
                      </li>
                      <li>
                        <CheckCircle2 size={16} className="bullet-check" />
                        <span>{tab.bullet2}</span>
                      </li>
                      <li>
                        <CheckCircle2 size={16} className="bullet-check" />
                        <span>{tab.bullet3}</span>
                      </li>
                    </ul>

                    <button className="btn btn-secondary" style={{ marginTop: '1.5rem' }} onClick={() => setViewMode('admin')}>
                      Explore Module Sandbox <ChevronRight size={16} />
                    </button>
                  </div>

                  <div className="tab-pane-graphic">
                    <div className="feature-screenshot-frame">
                      <img 
                        src={tab.image} 
                        alt={tab.title} 
                        className="feature-screenshot-img" 
                      />
                      <div className="screenshot-reflection"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CRM Simulator Lead Capture Section */}
      <section id="book" className="web-booking-capture">
        <div className="booking-grid">
          <div className="booking-info">
            <span className="section-badge">Live CRM Demo</span>
            <h2>Experience Real-time Integration</h2>
            <p>
              Fill out the reservation inquiry form on the right. When you submit, our website API logs the submission as a new prospect in the CRM leads database.
            </p>
            <p>
              Once submitted, click <strong>"Go to CRM Workspace"</strong>. You will see your inquiry populated right at the top of the Leads Board, ready for proposal calculation!
            </p>

            <div className="sim-features">
              <div className="sim-feat">
                <Globe2 className="sim-icon" />
                <div>
                  <h4>Zero API Latency</h4>
                  <p>Inquiries appear instantly on vendor pipelines.</p>
                </div>
              </div>
              <div className="sim-feat">
                <ShieldCheck className="sim-icon" />
                <div>
                  <h4>Automated Audit Engine</h4>
                  <p>Security validation and RBAC limits simulated.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="booking-form-container">
            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="premium-form">
                <h3 className="form-title">Request Venue & Event Demo Quote</h3>
                
                <div className="form-group-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input 
                      type="text" 
                      name="name" 
                      placeholder="e.g. Aarav Sharma" 
                      value={formData.name} 
                      onChange={handleInputChange} 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input 
                      type="email" 
                      name="email" 
                      placeholder="e.g. aarav@gmail.com" 
                      value={formData.email} 
                      onChange={handleInputChange} 
                      required 
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input 
                      type="text" 
                      name="phone" 
                      placeholder="+91 99999 00000" 
                      value={formData.phone} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <div className="form-group">
                    <label>Event Type</label>
                    <select name="eventType" value={formData.eventType} onChange={handleInputChange}>
                      <option value="Wedding">Wedding Ceremony</option>
                      <option value="Corporate">Corporate Conference / AGM</option>
                      <option value="Tour">Tourism Package Group</option>
                      <option value="Banquet">Private Banquet Dinner</option>
                    </select>
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label>Expected Event Date *</label>
                    <input 
                      type="date" 
                      name="eventDate" 
                      value={formData.eventDate} 
                      onChange={handleInputChange} 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Budget Estimate (INR)</label>
                    <input 
                      type="number" 
                      name="budget" 
                      placeholder="e.g. 1500000" 
                      value={formData.budget} 
                      onChange={handleInputChange} 
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="form-group">
                    <label>Expected Headcount</label>
                    <input 
                      type="number" 
                      name="headcount" 
                      placeholder="e.g. 200" 
                      value={formData.headcount} 
                      onChange={handleInputChange} 
                    />
                  </div>
                  <div className="form-group">
                    <label>Venue Preference</label>
                    <input 
                      type="text" 
                      name="venue" 
                      placeholder="e.g. Sapphire Lawn" 
                      value={formData.venue} 
                      onChange={handleInputChange} 
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Special Notes & Requests</label>
                  <textarea 
                    name="notes" 
                    rows="3" 
                    placeholder="Describe specific catering, decor, or AV needs..." 
                    value={formData.notes} 
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-block btn-glow">
                  Submit Reservation Request <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <div className="form-success-pane animate-fade-in">
                <Check className="success-check-icon" size={64} />
                <h3>Lead Logged Successfully!</h3>
                <p className="success-desc">
                  Your inquiry has been successfully captured in the shared memory database as a <strong>new lead</strong>.
                </p>
                <div className="success-data-summary">
                  <div><strong>Lead Name:</strong> {formData.name}</div>
                  <div><strong>Event Category:</strong> {formData.eventType}</div>
                  <div><strong>Date Registered:</strong> {formData.eventDate}</div>
                  <div><strong>Estimated Budget:</strong> ₹{Number(formData.budget).toLocaleString()}</div>
                </div>
                
                <div className="success-action-buttons">
                  <button className="btn btn-primary btn-block btn-glow" onClick={() => setViewMode('admin')}>
                    Go to Workspace CRM & Check Lead <ArrowRight size={16} />
                  </button>
                  <button className="btn btn-secondary btn-block" onClick={resetForm}>
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pricing Tables */}
      <section id="pricing" className="web-pricing">
        <div className="section-header">
          <span className="section-badge">Affordable Plans</span>
          <h2>A Plan For Every Business Size</h2>
          <p>Get started with basic single-property tracking or expand to global multi-tenant hospitality groups.</p>
          
          <div className="pricing-toggler-container">
            <span className={pricingPeriod === 'monthly' ? 'active-period' : ''}>Monthly Billing</span>
            <button 
              className={`pricing-toggle-switch ${pricingPeriod === 'yearly' ? 'switched' : ''}`}
              onClick={() => setPricingPeriod(pricingPeriod === 'monthly' ? 'yearly' : 'monthly')}
            >
              <span className="switch-knob"></span>
            </button>
            <span className={pricingPeriod === 'yearly' ? 'active-period' : ''}>
              Yearly (Save 20%) <span className="discount-badge">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="pricing-grid">
          {/* Starter Plan */}
          <div className="pricing-card">
            <div className="plan-name">Starter Package</div>
            <div className="plan-target">For local planners & DMCs</div>
            <div className="plan-price">
              <span className="currency">₹</span>
              <span className="price-val">{pricingPeriod === 'monthly' ? '9,999' : '7,999'}</span>
              <span className="period">/ month</span>
            </div>
            <div className="plan-features-list">
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Single property tenant</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Basic CRM pipelines</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Simple Invoice generator</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Up to 10 active bookings</span></div>
              <div className="plan-feat-item muted"><Check size={16} className="feat-check" /> <span>No Hotel PMS Map support</span></div>
              <div className="plan-feat-item muted"><Check size={16} className="feat-check" /> <span>No AI assistant access</span></div>
            </div>
            <button className="btn btn-secondary btn-block" onClick={() => setViewMode('admin')}>
              Start Starter Sandbox
            </button>
          </div>

          {/* Professional Plan */}
          <div className="pricing-card featured-plan">
            <div className="plan-badge">Most Popular</div>
            <div className="plan-name">Professional Package</div>
            <div className="plan-target">For independent resorts & wedding planners</div>
            <div className="plan-price">
              <span className="currency">₹</span>
              <span className="price-val">{pricingPeriod === 'monthly' ? '24,999' : '19,999'}</span>
              <span className="period">/ month</span>
            </div>
            <div className="plan-features-list">
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Up to 3 distinct properties</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Standard CRM & Hotel PMS Map</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Auto-reconciliation for payments</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Up to 100 active bookings</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Guest logistics & driver rostering</span></div>
              <div className="plan-feat-item muted"><Check size={16} className="feat-check" /> <span>No advanced AI assistant tools</span></div>
            </div>
            <button className="btn btn-primary btn-block btn-glow" onClick={() => setViewMode('admin')}>
              Try Professional Sandbox
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="pricing-card">
            <div className="plan-name">Enterprise Suite</div>
            <div className="plan-target">For global hotel chains & luxury groups</div>
            <div className="plan-price">
              <span className="currency">₹</span>
              <span className="price-val">{pricingPeriod === 'monthly' ? '59,999' : '47,999'}</span>
              <span className="period">/ month</span>
            </div>
            <div className="plan-features-list">
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Unlimited property domains</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Full CRM, PMS, and Banquet suites</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Multi-currency & custom tax settings</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Unlimited active bookings & catalogs</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>Advanced AI operations assistant</span></div>
              <div className="plan-feat-item"><Check size={16} className="feat-check" /> <span>24/7 dedicated account manager</span></div>
            </div>
            <button className="btn btn-secondary btn-block" onClick={() => setViewMode('admin')}>
              Deploy Enterprise Demo
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="web-testimonials">
        <div className="section-header">
          <span className="section-badge">Client Reviews</span>
          <h2>Loved By Top Hospitality Groups</h2>
          <p>See how leaders in wedding management, destination events, and luxury tours streamline operations.</p>
        </div>

        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
            </div>
            <p className="testi-text">
              "EventHub 360 replaced three separate tools we were using for Room bookings, CRM follow-ups, and Quotations. The speed of creating complex proposals with exact margins is incredible!"
            </p>
            <div className="client-info">
              <div className="client-avatar">GP</div>
              <div>
                <h4 className="client-name">Grand Plaza & Resorts Group</h4>
                <p className="client-meta">Enterprise Tenant since 2024</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
            </div>
            <p className="testi-text">
              "Destination weddings are logistical nightmares, especially managing guest arrivals, room blocks, and fleet pickups. Having fleet rosters, driver numbers, and PMS states in one app is a lifesaver."
            </p>
            <div className="client-info">
              <div className="client-avatar">SW</div>
              <div>
                <h4 className="client-name">Star Wedding & Elite Events</h4>
                <p className="client-meta">Professional Tenant since 2025</p>
              </div>
            </div>
          </div>

          <div className="testimonial-card">
            <div className="stars">
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
              <Star size={16} fill="var(--color-warning)" stroke="none" />
            </div>
            <p className="testi-text">
              "Coordination with drivers in remote Himalayan sectors was extremely difficult to monitor. EventHub's itineraries and real-time passenger transport boards kept everyone completely aligned."
            </p>
            <div className="client-info">
              <div className="client-avatar">HW</div>
              <div>
                <h4 className="client-name">Himalayan Wanderers & DMCs</h4>
                <p className="client-meta">Starter Tenant since 2025</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="web-footer">
        <div className="footer-container">
          <div className="footer-brand">
            <div className="web-logo">
              <Sparkles className="web-logo-icon" size={20} />
              <span>EventHub 360</span>
            </div>
            <p>The operating system for modern venues, hospitality resorts, and enterprise DMCs.</p>
          </div>
          <div className="footer-links-group">
            <div className="footer-col">
              <h4>Product</h4>
              <a href="#features">Features</a>
              <a href="#demo">Demo Sandbox</a>
              <a href="#pricing">Pricing Plans</a>
            </div>
            <div className="footer-col">
              <h4>Resources</h4>
              <a href="#testimonials">Testimonials</a>
              <a href="#book">Quote Simulator</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setViewMode('admin'); }}>Admin Login</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 EventHub 360 Systems Inc. All rights reserved.</span>
          <span>Security Certified | ISO 27001</span>
        </div>
      </footer>
    </div>
  );
}
