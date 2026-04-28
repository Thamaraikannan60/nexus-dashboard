// ─── Static mock users ───────────────────────────────────────────────────────
export const MOCK_USERS = [
  { id: 1,  name: 'Priya Sharma',    email: 'priya@example.com',   role: 'Admin',    status: 'Active',   joined: '2024-01-15', country: 'India',   revenue: 4200 },
  { id: 2,  name: 'James Carter',    email: 'james@example.com',   role: 'Editor',   status: 'Active',   joined: '2024-02-08', country: 'USA',     revenue: 3100 },
  { id: 3,  name: 'Mei Lin',         email: 'mei@example.com',     role: 'Viewer',   status: 'Inactive', joined: '2024-03-22', country: 'China',   revenue: 800  },
  { id: 4,  name: 'Carlos Ruiz',     email: 'carlos@example.com',  role: 'Editor',   status: 'Active',   joined: '2024-04-10', country: 'Spain',   revenue: 2700 },
  { id: 5,  name: 'Aisha Okonkwo',   email: 'aisha@example.com',   role: 'Admin',    status: 'Active',   joined: '2024-04-30', country: 'Nigeria', revenue: 5100 },
  { id: 6,  name: 'Lars Eriksson',   email: 'lars@example.com',    role: 'Viewer',   status: 'Pending',  joined: '2024-05-14', country: 'Sweden',  revenue: 420  },
  { id: 7,  name: 'Fatima Zahra',    email: 'fatima@example.com',  role: 'Editor',   status: 'Active',   joined: '2024-06-01', country: 'Morocco', revenue: 1900 },
  { id: 8,  name: 'David Kim',       email: 'david@example.com',   role: 'Viewer',   status: 'Inactive', joined: '2024-06-18', country: 'Korea',   revenue: 600  },
  { id: 9,  name: 'Sophie Müller',   email: 'sophie@example.com',  role: 'Editor',   status: 'Active',   joined: '2024-07-02', country: 'Germany', revenue: 3800 },
  { id: 10, name: 'Ravi Patel',      email: 'ravi@example.com',    role: 'Admin',    status: 'Active',   joined: '2024-07-19', country: 'India',   revenue: 6200 },
  { id: 11, name: 'Yuki Tanaka',     email: 'yuki@example.com',    role: 'Viewer',   status: 'Active',   joined: '2024-08-05', country: 'Japan',   revenue: 1100 },
  { id: 12, name: 'Omar Al-Rashid',  email: 'omar@example.com',    role: 'Editor',   status: 'Pending',  joined: '2024-08-22', country: 'UAE',     revenue: 2200 },
  { id: 13, name: 'Elena Popescu',   email: 'elena@example.com',   role: 'Viewer',   status: 'Active',   joined: '2024-09-10', country: 'Romania', revenue: 750  },
  { id: 14, name: 'Kwame Asante',    email: 'kwame@example.com',   role: 'Editor',   status: 'Active',   joined: '2024-09-27', country: 'Ghana',   revenue: 3300 },
  { id: 15, name: 'Isabella Rossi',  email: 'isabella@example.com',role: 'Admin',    status: 'Active',   joined: '2024-10-14', country: 'Italy',   revenue: 5500 },
  { id: 16, name: 'Chen Wei',        email: 'chen@example.com',    role: 'Viewer',   status: 'Inactive', joined: '2024-11-01', country: 'China',   revenue: 400  },
  { id: 17, name: 'Amara Diallo',    email: 'amara@example.com',   role: 'Editor',   status: 'Active',   joined: '2024-11-18', country: 'Guinea',  revenue: 1700 },
  { id: 18, name: 'Noah Williams',   email: 'noah@example.com',    role: 'Viewer',   status: 'Active',   joined: '2024-12-05', country: 'Canada',  revenue: 920  },
  { id: 19, name: 'Sakura Ito',      email: 'sakura@example.com',  role: 'Editor',   status: 'Pending',  joined: '2024-12-22', country: 'Japan',   revenue: 1400 },
  { id: 20, name: 'Paulo Oliveira',  email: 'paulo@example.com',   role: 'Admin',    status: 'Active',   joined: '2025-01-08', country: 'Brazil',  revenue: 4800 },
]

// ─── Revenue chart data (monthly) ────────────────────────────────────────────
export const REVENUE_DATA = [
  { month: 'Jan', revenue: 32000, expenses: 18000, profit: 14000 },
  { month: 'Feb', revenue: 28000, expenses: 16000, profit: 12000 },
  { month: 'Mar', revenue: 41000, expenses: 20000, profit: 21000 },
  { month: 'Apr', revenue: 38000, expenses: 19000, profit: 19000 },
  { month: 'May', revenue: 52000, expenses: 24000, profit: 28000 },
  { month: 'Jun', revenue: 47000, expenses: 22000, profit: 25000 },
  { month: 'Jul', revenue: 61000, expenses: 27000, profit: 34000 },
  { month: 'Aug', revenue: 55000, expenses: 25000, profit: 30000 },
  { month: 'Sep', revenue: 67000, expenses: 29000, profit: 38000 },
  { month: 'Oct', revenue: 72000, expenses: 31000, profit: 41000 },
  { month: 'Nov', revenue: 80000, expenses: 34000, profit: 46000 },
  { month: 'Dec', revenue: 91000, expenses: 38000, profit: 53000 },
]

// ─── User signup trend (weekly) ──────────────────────────────────────────────
export const SIGNUP_DATA = [
  { week: 'W1', users: 45 },
  { week: 'W2', users: 72 },
  { week: 'W3', users: 61 },
  { week: 'W4', users: 89 },
  { week: 'W5', users: 103 },
  { week: 'W6', users: 94 },
  { week: 'W7', users: 127 },
  { week: 'W8', users: 141 },
]

// ─── Traffic sources (pie) ────────────────────────────────────────────────────
export const TRAFFIC_DATA = [
  { name: 'Organic',  value: 38, color: '#6366f1' },
  { name: 'Direct',   value: 24, color: '#8b5cf6' },
  { name: 'Referral', value: 21, color: '#06b6d4' },
  { name: 'Social',   value: 17, color: '#10b981' },
]

// ─── Stat cards data ──────────────────────────────────────────────────────────
export const STATS = [
  { label: 'Total Users',    value: '24,819',  change: '+12.5%', up: true,  color: 'indigo' },
  { label: 'Monthly Revenue',value: '$91,240', change: '+8.2%',  up: true,  color: 'violet' },
  { label: 'Growth Rate',    value: '34.7%',   change: '+3.1%',  up: true,  color: 'cyan'   },
  { label: 'Churn Rate',     value: '2.4%',    change: '-0.6%',  up: false, color: 'emerald' },
]
