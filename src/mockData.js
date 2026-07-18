export const initialTenants = [
  { tenant_id: 1, name: "Grand Plaza & Resorts Group", subdomain: "grandplaza", plan: "Enterprise", is_active: true, primaryColor: "#8b1d3d", accentColor: "#e04f36" },
  { tenant_id: 2, name: "Star Wedding & Elite Events", subdomain: "starelite", plan: "Professional", is_active: true, primaryColor: "#8b1d3d", accentColor: "#e04f36" },
  { tenant_id: 3, name: "Himalayan Wanderers & DMCs", subdomain: "himalayan", plan: "Starter", is_active: true, primaryColor: "#8b1d3d", accentColor: "#e04f36" }
];

export const initialRoles = [
  { code: "super_admin", name: "Super Admin", description: "All-powerful platform control & billing settings." },
  { code: "company_owner", name: "Company Owner / Admin", description: "Full operational access within the current company." },
  { code: "sales_mgr", name: "Sales Manager", description: "Access to CRM leads, pipeline, quotations, and margins." },
  { code: "hotel_mgr", name: "Hotel Manager", description: "Access to Hotel PMS room grid, housekeeping, check-ins, and folios." },
  { code: "event_mgr", name: "Event Manager / Wedding Planner", description: "Access to planning workspaces, timelines, tasks, and budgets." },
  { code: "finance_mgr", name: "Finance Manager", description: "Access to invoicing, payments, bills, expenses, and P&L statements." },
  { code: "client_guest", name: "Client / Guest View", description: "Portal view of proposals, RSVPs, itineraries, and requests." }
];

export const initialLeads = [
  {
    lead_id: 101,
    contact_name: "Amit Sharma & Priya Patel",
    email: "priya.patel@example.com",
    phone: "+91 98765 43210",
    source: "Website Form",
    event_type: "Wedding",
    event_date: "2026-11-15",
    budget: 2500000,
    headcount: 250,
    stage: "Proposal",
    venue_preference: "Udaipur Lake Palace Resort",
    owner: "Karan Singh",
    notes: "Requires destination planning, room blocks for 60 guests, Sangeet, and traditional ceremony."
  },
  {
    lead_id: 102,
    contact_name: "Rajesh Kumar (TechCorp Inc.)",
    email: "r.kumar@techcorp.com",
    phone: "+91 99887 76655",
    source: "LinkedIn Ad",
    event_type: "Corporate",
    event_date: "2026-09-10",
    budget: 1200000,
    headcount: 150,
    stage: "Contacted",
    venue_preference: "Grand Ballroom, Delhi City Hotel",
    owner: "Neha Sen",
    notes: "Annual general meeting followed by gala cocktail dinner. High AV setup required."
  },
  {
    lead_id: 103,
    contact_name: "Elena Rostova (EuroTravel Group)",
    email: "elena@eurotravel.de",
    phone: "+49 170 123456",
    source: "Marketplace Direct",
    event_type: "Tour",
    event_date: "2026-10-05",
    budget: 4500000,
    headcount: 35,
    stage: "New",
    venue_preference: "Himalayan Golden Triangle",
    owner: "Karan Singh",
    notes: "10-day luxury spiritual tour. Includes flight booking coordination, local guides, and SUV fleet."
  },
  {
    lead_id: 104,
    contact_name: "Dr. Sandeep Kapoor",
    email: "skapoor@kapoorclinic.org",
    phone: "+91 91234 56789",
    source: "Referral",
    event_type: "Banquet Banquet",
    event_date: "2026-08-20",
    budget: 350000,
    headcount: 120,
    stage: "Qualified",
    venue_preference: "Amber banquet hall, branch 1",
    owner: "Neha Sen",
    notes: "Silver wedding anniversary. High priority on customized Mughlai buffet menu."
  }
];

export const initialBookings = [
  {
    booking_id: 201,
    booking_ref: "EH-BKG-2026-0001",
    client_name: "Aarav Mehta & Riya Sen",
    event_type: "Wedding",
    event_date: "2026-10-24",
    venue_name: "Royal Pavilion & Gardens",
    total_amount: 3200000,
    paid_amount: 1200000,
    status: "Confirmed",
    lead_id: 101,
    hold_expires_at: null
  },
  {
    booking_id: 202,
    booking_ref: "EH-BKG-2026-0002",
    client_name: "Global Innovators Forum",
    event_type: "Corporate",
    event_date: "2026-08-14",
    venue_name: "Exhibition Hall A & Banquet Suite",
    total_amount: 1850000,
    paid_amount: 500000,
    status: "Tentative",
    lead_id: 102,
    hold_expires_at: "2026-07-25T18:00:00Z"
  }
];

export const initialEvents = [
  {
    event_id: 301,
    booking_id: 201,
    title: "Aarav & Riya Destination Wedding",
    headcount: 220,
    status: "Planning",
    start_dt: "2026-10-23T14:00:00Z",
    end_dt: "2026-10-25T23:00:00Z",
    timeline: [
      { id: 1, day: "Day 1 (Oct 23)", time: "16:00", activity: "Guest Check-in & Welcome Drinks at Poolside", vendor: "Resort Hospitality" },
      { id: 2, day: "Day 1 (Oct 23)", time: "19:00", activity: "Sangeet & Cocktail Night in Central Lawn", vendor: "Bollywood Beats AV & DJ" },
      { id: 3, day: "Day 2 (Oct 24)", time: "11:00", activity: "Haldi & Mehndi Fun in Courtyard", vendor: "Floral Creations Decor" },
      { id: 4, day: "Day 2 (Oct 24)", time: "17:00", activity: "Traditional Ceremony & Vows at Mandap", vendor: "Shastri Vedics & Royal Caterers" },
      { id: 5, day: "Day 3 (Oct 25)", time: "12:00", activity: "Farewell Brunch & Check-out", vendor: "Resort F&B Team" }
    ],
    tasks: [
      { task_id: 1, title: "Confirm catering menu splits (Veg/Non-Veg)", owner: "Event Manager", due: "2026-08-30", status: "completed" },
      { task_id: 2, title: "Finalize mandate for AV setup with LED walls", owner: "AV Coordinator", due: "2026-09-15", status: "in-progress" },
      { task_id: 3, title: "Onboard makeup artists and transport coordinator", owner: "Wedding Planner", due: "2026-09-20", status: "pending" },
      { task_id: 4, title: "Assign guest room blocks in PMS", owner: "Hotel Liaison", due: "2026-10-01", status: "pending" }
    ],
    budget: {
      venue_rental: { budget: 800000, actual: 800000 },
      decor_floral: { budget: 700000, actual: 750000 },
      catering_fnb: { budget: 1000000, actual: 980000 },
      av_dj_prod: { budget: 500000, actual: 520000 },
      logistics_travel: { budget: 200000, actual: 180000 }
    }
  }
];

export const initialRooms = [
  // Wing A - Deluxe
  { room_id: 101, type: "Deluxe Room", number: "101", status: "Occupied", housekeeper: "Ramu", guest_name: "Amit Sharma & Bride Group", booking_id: 201 },
  { room_id: 102, type: "Deluxe Room", number: "102", status: "Occupied", housekeeper: "Ramu", guest_name: "Priya Patel & Family", booking_id: 201 },
  { room_id: 103, type: "Deluxe Room", number: "103", status: "Clean", housekeeper: "Shyam", guest_name: null, booking_id: null },
  { room_id: 104, type: "Deluxe Room", number: "104", status: "Dirty", housekeeper: "Shyam", guest_name: null, booking_id: null },
  { room_id: 105, type: "Deluxe Room", number: "105", status: "Clean", housekeeper: "Ramu", guest_name: null, booking_id: null },
  // Wing B - Luxury Suites
  { room_id: 201, type: "Royal Suite", number: "201", status: "Occupied", housekeeper: "Lakshmi", guest_name: "Aarav Mehta (Groom)", booking_id: 201 },
  { room_id: 202, type: "Royal Suite", number: "202", status: "Clean", housekeeper: "Lakshmi", guest_name: null, booking_id: null },
  { room_id: 203, type: "Royal Suite", number: "203", status: "Dirty", housekeeper: "Lakshmi", guest_name: null, booking_id: null },
  { room_id: 204, type: "Royal Suite", number: "204", status: "OOO", housekeeper: "None", guest_name: null, booking_id: null } // Out of order
];

export const initialGuests = [
  { guest_id: 1, name: "Devendra Patel", category: "VIP Family", rsvp: "Attending", headcount: 4, room_id: 102, flight_info: "AI-402, Nov 23 @ 10:15 AM", transport_assigned: "Devendra Patel SUV Roster" },
  { guest_id: 2, name: "Kunal Shah", category: "Corporate Client", rsvp: "Attending", headcount: 2, room_id: 101, flight_info: "6E-5324, Oct 23 @ 01:45 PM", transport_assigned: "Kunal Shah Premium Sedan" },
  { guest_id: 3, name: "Sunita Deshmukh", category: "VIP Guest", rsvp: "Pending", headcount: 1, room_id: null, flight_info: "Train Rajdhani, Oct 23 @ 08:30 AM", transport_assigned: "Pending driver call" },
  { guest_id: 4, name: "Vikram Malhotra", category: "Friend Group", rsvp: "Declined", headcount: 0, room_id: null, flight_info: null, transport_assigned: "Cancelled" }
];

export const initialFleet = [
  { vehicle_id: 1, reg_no: "MH-12-PQ-8984", type: "Innova Crysta (SUV)", capacity: 7, owner: "Owned", driver_name: "Suresh Patil", phone: "+91 90000 11111", status: "Available" },
  { vehicle_id: 2, reg_no: "MH-12-XY-1002", type: "Toyota Camry (Premium)", capacity: 4, owner: "Vendor-Shared", driver_name: "Satish Kumar", phone: "+91 90000 22222", status: "On Trip" },
  { vehicle_id: 3, reg_no: "MH-12-ZT-7765", type: "Tempo Traveller (Minibus)", capacity: 15, owner: "Vendor-Shared", driver_name: "Mohan Lal", phone: "+91 90000 33333", status: "Available" }
];

export const initialVendors = [
  { vendor_id: 1, company_name: "Floral Creations Decorators", category: "Decor & Floral", rating: 4.8, status: "Active", contact: "Manoj Sen (+91 98888 77777)", pan: "ABCDE1234F", gstin: "27ABCDE1234F1Z1" },
  { vendor_id: 2, company_name: "Royal Palace Caterers", category: "Catering & F&B", rating: 4.9, status: "Active", contact: "Chef Malhotra (+91 97777 66666)", pan: "FGHIJ5678K", gstin: "27FGHIJ5678K2Z2" },
  { vendor_id: 3, company_name: "Bollywood Beats Production", category: "AV & DJ Lights", rating: 4.6, status: "Active", contact: "Vicky DJ (+91 96666 55555)", pan: "LMNOP9012Q", gstin: "27LMNOP9012Q3Z3" },
  { vendor_id: 4, company_name: "Udaipur Lens Photography", category: "Photography & Video", rating: 4.7, status: "Under Review", contact: "Rajesh Lens (+91 95555 44444)", pan: "RSTUV3456W", gstin: "27RSTUV3456W4Z4" }
];

export const initialInvoices = [
  {
    invoice_id: 501,
    invoice_no: "EH-INV-2026-104",
    booking_ref: "EH-BKG-2026-0001",
    client_name: "Aarav Mehta & Riya Sen",
    issue_date: "2026-07-15",
    due_date: "2026-08-15",
    subtotal: 2711864.41,
    cgst: 244067.79, // 9%
    sgst: 244067.80, // 9%
    total_amount: 3200000.00,
    paid_amount: 1200000.00,
    status: "Partially Paid"
  }
];

export const catalogItems = [
  { id: "cat-1", name: "Premium Resort Venue Rental (Per Day)", category: "Venue", rate: 400000, cost: 250000, unit: "Day" },
  { id: "cat-2", name: "Floral Mandap & Light Arch Set", category: "Decor", rate: 250000, cost: 180000, unit: "Event" },
  { id: "cat-3", name: "Grand Royal Wedding Menu (Per Pax)", category: "Catering", rate: 3500, cost: 2200, unit: "Pax" },
  { id: "cat-4", name: "AV Trussing, Line Arrays, Sound Rig & LED walls", category: "AV", rate: 300000, cost: 210000, unit: "Event" },
  { id: "cat-5", name: "Traditional Welcome Dhol & Shehnai Group", category: "Entertainment", rate: 80000, cost: 50000, unit: "Event" },
  { id: "cat-6", name: "Airport Shuttle Group Transfer (Tempo Traveller)", category: "Transport", rate: 12000, cost: 8000, unit: "Trip" }
];

export const initialMarketplace = [
  { id: 1, name: "Jaipur Palace Band", service: "Entertainment", rating: 4.8, startingRate: "₹75,000", location: "Jaipur", certified: true },
  { id: 2, name: "Kashmiri Kahwa Caterers", service: "Catering", rating: 4.9, startingRate: "₹1,800/pax", location: "Srinagar", certified: true },
  { id: 3, name: "Heli-Wedding Logistics", service: "Special Logistics", rating: 5.0, startingRate: "₹3,50,000", location: "Dehradun", certified: false },
  { id: 4, name: "Elite Security Crew (Escorts & Bouncers)", service: "Security", rating: 4.5, startingRate: "₹15,000/day", location: "Mumbai", certified: true }
];
