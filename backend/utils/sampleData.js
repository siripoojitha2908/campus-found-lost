export const sampleUsers = [
  {
    _id: 'demo-user',
    name: 'Demo Student',
    studentId: 'DEM001',
    email: 'demo@student.gitam.edu',
    password: 'Demo@123',
    role: 'user',
    isBlocked: false
  },
  {
    _id: 'admin-user',
    name: 'Admin User',
    studentId: 'ADM001',
    email: 'admin@gitam.edu',
    password: 'Admin@123',
    role: 'admin',
    isBlocked: false
  }
];

export const samplePosts = [
  {
    _id: 'post-1',
    title: 'Black Wallet near Central Library',
    type: 'lost',
    category: 'Wallet',
    description: 'Lost black wallet near the Central Library. It contains student ID, cash, and a few cards.',
    location: 'Central Library',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'demo-user', name: 'Demo Student', studentId: 'DEM001', email: 'demo@student.gitam.edu' }
  },
  {
    _id: 'post-2',
    title: 'Student ID Card near CSE Block',
    type: 'lost',
    category: 'ID Card',
    description: 'Student ID card lost near the CSE block. Please help if found.',
    location: 'CSE Block',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'demo-user', name: 'Demo Student', studentId: 'DEM001', email: 'demo@student.gitam.edu' }
  },
  {
    _id: 'post-3',
    title: 'Apple AirPods near Food Court',
    type: 'lost',
    category: 'Earphones',
    description: 'AirPods lost near the food court. White case with a sticker on it.',
    location: 'Food Court',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'demo-user', name: 'Demo Student', studentId: 'DEM001', email: 'demo@student.gitam.edu' }
  },
  {
    _id: 'post-4',
    title: 'Blue Water Bottle near Hostel A',
    type: 'lost',
    category: 'Water Bottle',
    description: 'Blue water bottle with a black cap lost near Hostel A.',
    location: 'Hostel A',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'demo-user', name: 'Demo Student', studentId: 'DEM001', email: 'demo@student.gitam.edu' }
  },
  {
    _id: 'post-5',
    title: 'Lenovo Laptop Charger in Lab 302',
    type: 'found',
    category: 'Charger',
    description: 'Found a Lenovo laptop charger in Lab 302. Please claim it if it is yours.',
    location: 'Lab 302',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'admin-user', name: 'Admin User', studentId: 'ADM001', email: 'admin@gitam.edu' }
  },
  {
    _id: 'post-6',
    title: 'House Keys near Main Gate',
    type: 'found',
    category: 'Keys',
    description: 'A bunch of house keys found near the main gate. No label attached.',
    location: 'Main Gate',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'admin-user', name: 'Admin User', studentId: 'ADM001', email: 'admin@gitam.edu' }
  },
  {
    _id: 'post-7',
    title: 'Calculator in Examination Hall',
    type: 'found',
    category: 'Other',
    description: 'Scientific calculator found in the examination hall after the afternoon session.',
    location: 'Examination Hall',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'admin-user', name: 'Admin User', studentId: 'ADM001', email: 'admin@gitam.edu' }
  },
  {
    _id: 'post-8',
    title: 'Notebook in Mechanical Block',
    type: 'found',
    category: 'Books',
    description: 'A spiral notebook left behind in the mechanical block hallway.',
    location: 'Mechanical Block',
    date: new Date().toISOString(),
    image: '',
    status: 'open',
    approved: true,
    postedBy: { _id: 'admin-user', name: 'Admin User', studentId: 'ADM001', email: 'admin@gitam.edu' }
  }
];

export const sampleClaims = [];
