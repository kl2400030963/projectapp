export const USERS = [
  { id: 1, username: 'admin', password: 'admin123', role: 'admin', name: 'City Administrator' },
  { id: 2, username: 'user',  password: 'user123',  role: 'user',  name: 'John Citizen' },
];

export const SERVICES_DATA = [
  { id:1, name:'Water Supply',       category:'Utilities',  status:'Operational',      description:'24/7 clean water supply to all zones',      coverage:'98%',       contact:'1800-WATER'  },
  { id:2, name:'Electricity Grid',   category:'Utilities',  status:'Operational',      description:'Smart grid with solar integration',         coverage:'100%',      contact:'1800-POWER'  },
  { id:3, name:'Public Bus Network', category:'Transport',  status:'Partial',          description:'42 routes covering major city areas',       coverage:'85%',       contact:'1800-BUS'    },
  { id:4, name:'Metro Rail',         category:'Transport',  status:'Operational',      description:'3 lines, 28 stations across the city',      coverage:'70%',       contact:'1800-METRO'  },
  { id:5, name:'Waste Management',   category:'Sanitation', status:'Operational',      description:'Daily collection with recycling centres',   coverage:'95%',       contact:'1800-WASTE'  },
  { id:6, name:'City Hospital',      category:'Healthcare', status:'Operational',      description:'450-bed multi-specialty hospital',          coverage:'City-wide', contact:'1800-HEALTH' },
  { id:7, name:'Fire Department',    category:'Emergency',  status:'Operational',      description:'12 stations strategically located',        coverage:'100%',      contact:'101'         },
  { id:8, name:'Police Department',  category:'Safety',     status:'Operational',      description:'Smart surveillance & community policing',   coverage:'100%',      contact:'100'         },
];

export const INFRA_DATA = [
  { id:1, name:'City Center Bridge',            type:'Bridge',  status:'Good',              lastInspected:'2025-11-01', notes:'Structural integrity excellent'         },
  { id:2, name:'North Highway Stretch',         type:'Road',    status:'Under Maintenance', lastInspected:'2026-01-15', notes:'Resurfacing – completion Mar 2026'       },
  { id:3, name:'Central Water Treatment Plant', type:'Utility', status:'Good',              lastInspected:'2025-12-20', notes:'Capacity upgraded by 30%'               },
  { id:4, name:'Main Power Substation',         type:'Utility', status:'Good',              lastInspected:'2026-02-01', notes:'Solar panels added – 15% renewable'     },
  { id:5, name:'Sports Complex',                type:'Amenity', status:'Good',              lastInspected:'2025-10-10', notes:'New swimming pool inaugurated'           },
  { id:6, name:'Old Market Parking',            type:'Parking', status:'Needs Attention',   lastInspected:'2025-09-05', notes:'Lighting system requires upgrade'        },
];

export const AMENITIES_DATA = [
  { id:1, name:'Central Park',         type:'Park',    location:'Downtown',          rating:4.7, timings:'6 AM – 10 PM'        },
  { id:2, name:'City Library',         type:'Library', location:'Sector 3',          rating:4.5, timings:'9 AM – 8 PM'         },
  { id:3, name:'Community Sports Hub', type:'Sports',  location:'Westside',          rating:4.3, timings:'5 AM – 11 PM'        },
  { id:4, name:'City Museum',          type:'Culture', location:'Heritage District', rating:4.8, timings:'10 AM – 6 PM'        },
  { id:5, name:'Public Swimming Pool', type:'Sports',  location:'North Zone',        rating:4.2, timings:'6 AM – 9 PM'         },
  { id:6, name:'Farmers Market',       type:'Market',  location:'Eastside',          rating:4.6, timings:'Sat–Sun 7 AM – 2 PM' },
];

export const ISSUES_DATA = [
  { id:1, title:'Pothole on Ring Road', service:'Roads',           reportedBy:'John Citizen', date:'2026-02-20', status:'In Progress', description:'Large pothole near Junction 5' },
  { id:2, title:'Street Light Outage',  service:'Electricity Grid',reportedBy:'Jane Doe',     date:'2026-02-25', status:'Pending',     description:'3 lights not working on Oak St' },
];

export const FEEDBACK_DATA = [
  { id:1, amenity:'Central Park', user:'John Citizen', rating:5, comment:'Beautiful and well-maintained!',           date:'2026-02-15' },
  { id:2, amenity:'City Library', user:'Jane Doe',     rating:4, comment:'Great collection, need more study rooms.', date:'2026-02-18' },
];

export const STATUS_COLORS = {
  'Operational':        { bg:'#d1fae5', color:'#065f46', dot:'#10b981' },
  'Partial':            { bg:'#fef3c7', color:'#92400e', dot:'#f59e0b' },
  'Under Maintenance':  { bg:'#fee2e2', color:'#991b1b', dot:'#ef4444' },
  'Good':               { bg:'#d1fae5', color:'#065f46', dot:'#10b981' },
  'Needs Attention':    { bg:'#fef3c7', color:'#92400e', dot:'#f59e0b' },
  'Pending':            { bg:'#e0e7ff', color:'#3730a3', dot:'#6366f1' },
  'In Progress':        { bg:'#fef3c7', color:'#92400e', dot:'#f59e0b' },
  'Resolved':           { bg:'#d1fae5', color:'#065f46', dot:'#10b981' },
};

export const ADMIN_NAV = [
  { id:'dashboard',      label:'Dashboard',       icon:'🏙️' },
  { id:'services',       label:'Public Services',  icon:'🔧' },
  { id:'infrastructure', label:'Infrastructure',   icon:'🏗️' },
  { id:'amenities',      label:'Amenities',        icon:'🌳' },
  { id:'issues',         label:'Reported Issues',  icon:'⚠️' },
  { id:'feedback',       label:'Feedback',         icon:'💬' },
];

export const USER_NAV = [
  { id:'dashboard', label:'Dashboard',      icon:'🏙️' },
  { id:'services',  label:'Public Services', icon:'🔧' },
  { id:'amenities', label:'Amenities',       icon:'🌳' },
  { id:'issues',    label:'Report Issue',    icon:'⚠️' },
  { id:'feedback',  label:'My Feedback',     icon:'💬' },
];
