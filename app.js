// ─────────────────────────────────────────────
//  NOVA ERP  ·  Global JavaScript
// ─────────────────────────────────────────────

// ── Sidebar ──────────────────────────────────
function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  const isMobile = window.innerWidth < 1024;

  if (isMobile) {
    sidebar.classList.toggle('mobile-open');
    if (overlay) overlay.classList.toggle('hidden');
  } else {
    const main = document.getElementById('main-content');
    sidebar.classList.toggle('collapsed');
    main.style.marginLeft = sidebar.classList.contains('collapsed') ? '0' : '256px';
  }
}

function closeSidebarOverlay() {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebar-overlay');
  sidebar.classList.remove('mobile-open');
  if (overlay) overlay.classList.add('hidden');
}

// ── Modals ────────────────────────────────────
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove('open'); document.body.style.overflow = ''; }
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
    document.body.style.overflow = '';
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => {
      m.classList.remove('open'); document.body.style.overflow = '';
    });
    document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
  }
});

// ── Dropdowns ─────────────────────────────────
function toggleDropdown(id) {
  const menu = document.getElementById(id);
  if (!menu) return;
  const wasOpen = menu.classList.contains('open');
  document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
  if (!wasOpen) menu.classList.add('open');
}
document.addEventListener('click', (e) => {
  if (!e.target.closest('.dropdown')) {
    document.querySelectorAll('.dropdown-menu.open').forEach(m => m.classList.remove('open'));
  }
});

// ── Toast ─────────────────────────────────────
function showToast(message, type = 'success') {
  const cfg = {
    success: { bg: '#16a34a', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' },
    error:   { bg: '#dc2626', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' },
    warning: { bg: '#d97706', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>' },
    info:    { bg: '#2563eb', icon: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>' },
  };
  const c = cfg[type] || cfg.success;
  const t = document.createElement('div');
  t.className = 'toast';
  t.style.background = c.bg;
  t.innerHTML = c.icon + message;
  document.body.appendChild(t);
  setTimeout(() => { t.style.transition = 'all .3s'; t.style.opacity = '0'; t.style.transform = 'translateY(12px)'; setTimeout(() => t.remove(), 320); }, 3000);
}

// ── Search / filter ───────────────────────────
function liveSearch(inputEl, tableId) {
  const table = document.getElementById(tableId);
  if (!table) return;
  inputEl.addEventListener('input', () => {
    const q = inputEl.value.toLowerCase();
    table.querySelectorAll('tbody tr').forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

// ── Utilities ─────────────────────────────────
function fmtCurrency(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 0 });
}
function fmtDate(s) {
  return new Date(s).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
}
const AVATAR_COLORS = ['#6366F1','#8B5CF6','#EC4899','#F59E0B','#10B981','#3B82F6','#EF4444','#14B8A6'];
function avatarColor(name) { return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length]; }

// ── Dummy data ─────────────────────────────────
const DB = {
  users: [
    { id:1, name:'Alex Johnson',   email:'alex@nova.com',    role:'Admin',   dept:'Management', status:'Active',   joined:'2023-01-15', phone:'+1 555-0101' },
    { id:2, name:'Sarah Williams', email:'sarah@nova.com',   role:'Manager', dept:'Sales',       status:'Active',   joined:'2023-03-20', phone:'+1 555-0102' },
    { id:3, name:'Michael Chen',   email:'michael@nova.com', role:'Staff',   dept:'Engineering', status:'Active',   joined:'2023-05-10', phone:'+1 555-0103' },
    { id:4, name:'Emma Davis',     email:'emma@nova.com',    role:'Manager', dept:'HR',          status:'Inactive', joined:'2022-11-05', phone:'+1 555-0104' },
    { id:5, name:'James Wilson',   email:'james@nova.com',   role:'Staff',   dept:'Finance',     status:'Active',   joined:'2024-01-22', phone:'+1 555-0105' },
    { id:6, name:'Olivia Martinez',email:'olivia@nova.com',  role:'Staff',   dept:'Marketing',   status:'Active',   joined:'2024-02-14', phone:'+1 555-0106' },
    { id:7, name:'Daniel Lee',     email:'daniel@nova.com',  role:'Staff',   dept:'Engineering', status:'Active',   joined:'2024-03-01', phone:'+1 555-0107' },
  ],
  products: [
    { id:1, name:'Laptop Pro X1',   sku:'LPX-001', category:'Electronics',  price:1299, stock:45,  min:10, status:'In Stock'    },
    { id:2, name:'Wireless Mouse',  sku:'WM-002',  category:'Accessories',  price:49,   stock:8,   min:15, status:'Low Stock'   },
    { id:3, name:'Standing Desk',   sku:'SD-003',  category:'Furniture',    price:699,  stock:22,  min:5,  status:'In Stock'    },
    { id:4, name:'USB-C Hub 7-Port',sku:'UC-004',  category:'Accessories',  price:79,   stock:0,   min:10, status:'Out of Stock'},
    { id:5, name:'Monitor 27" 4K',  sku:'MON-005', category:'Electronics',  price:449,  stock:15,  min:8,  status:'In Stock'    },
    { id:6, name:'Ergonomic Chair', sku:'EC-006',  category:'Furniture',    price:599,  stock:3,   min:5,  status:'Low Stock'   },
    { id:7, name:'Webcam HD 1080p', sku:'WC-007',  category:'Electronics',  price:89,   stock:30,  min:10, status:'In Stock'    },
    { id:8, name:'Mechanical Kbd',  sku:'MK-008',  category:'Accessories',  price:129,  stock:20,  min:10, status:'In Stock'    },
  ],
  orders: [
    { id:'#ORD-1001', customer:'Tech Corp Ltd',    date:'2026-04-15', items:3, amount:3847, status:'Completed', payment:'Paid'     },
    { id:'#ORD-1002', customer:'Nexus Solutions',  date:'2026-04-14', items:1, amount:699,  status:'Processing',payment:'Paid'     },
    { id:'#ORD-1003', customer:'Global Ventures',  date:'2026-04-13', items:5, amount:6295, status:'Pending',   payment:'Pending'  },
    { id:'#ORD-1004', customer:'Bright Ideas Inc', date:'2026-04-12', items:2, amount:1348, status:'Completed', payment:'Paid'     },
    { id:'#ORD-1005', customer:'Star Systems',     date:'2026-04-11', items:4, amount:2596, status:'Cancelled', payment:'Refunded' },
    { id:'#ORD-1006', customer:'DataFlow LLC',     date:'2026-04-10', items:2, amount:538,  status:'Completed', payment:'Paid'     },
    { id:'#ORD-1007', customer:'Pinnacle Group',   date:'2026-04-09', items:6, amount:5844, status:'Processing',payment:'Paid'     },
    { id:'#ORD-1008', customer:'Momentum Co',      date:'2026-04-08', items:1, amount:449,  status:'Pending',   payment:'Pending'  },
  ],
  employees: [
    { id:'EMP-001', name:'Alex Johnson',   dept:'Management', position:'CEO',              salary:12000, attendance:98, leave:2,  status:'Active'   },
    { id:'EMP-002', name:'Sarah Williams', dept:'Sales',      position:'Sales Manager',    salary:8500,  attendance:95, leave:1,  status:'Active'   },
    { id:'EMP-003', name:'Michael Chen',   dept:'Engineering',position:'Lead Developer',   salary:9500,  attendance:92, leave:3,  status:'Active'   },
    { id:'EMP-004', name:'Emma Davis',     dept:'HR',         position:'HR Manager',       salary:7800,  attendance:88, leave:5,  status:'On Leave' },
    { id:'EMP-005', name:'James Wilson',   dept:'Finance',    position:'Financial Analyst',salary:8200,  attendance:96, leave:1,  status:'Active'   },
    { id:'EMP-006', name:'Olivia Martinez',dept:'Marketing',  position:'Marketing Lead',   salary:7500,  attendance:94, leave:2,  status:'Active'   },
    { id:'EMP-007', name:'Daniel Lee',     dept:'Engineering',position:'Backend Developer',salary:8800,  attendance:97, leave:0,  status:'Active'   },
  ],
};

// ── Active nav link ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
  // init search on any page that has it
  const globalSearch = document.getElementById('global-search');
  if (globalSearch) {
    const mainTable = document.querySelector('.data-table');
    if (mainTable && mainTable.id) liveSearch(globalSearch, mainTable.id);
  }
});
