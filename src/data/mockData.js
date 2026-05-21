export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Karnataka',
  'Kerala',
  'Maharashtra',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal',
];

export const CITIES_BY_STATE = {
  'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'],
  'Karnataka': ['Bengaluru', 'Mysuru', 'Mangaluru'],
  'Delhi': ['New Delhi', 'South Delhi'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  'Gujarat': ['Ahmedabad', 'Surat', 'Vadodara'],
  default: ['Select city'],
};

export const SELECTED_PLAN = {
  name: 'Startup',
  price: 4999,
  credits: '5,000',
  period: 'month',
};

export const PRICING = {
  subtotal: 14999,
  taxRate: 0.18,
  tax: 1079.64,
  total: 16078.64,
};

export const WALLET_BALANCE = 500;

export const COUPONS = [
  {
    id: 'WELCOME20',
    code: 'WELCOME20',
    description: '20% off on your first month',
    discountPercent: 20,
  },
  {
    id: 'ANNUAL50',
    code: 'ANNUAL50',
    description: '50% off on annual plans',
    discountPercent: 50,
  },
];

export const INITIAL_BILLING_FORM = {
  companyName: '',
  email: '',
  gstNumber: '',
  panNumber: '',
  premise: '',
  street: '',
  state: '',
  city: '',
  country: 'India',
  pinCode: '',
};
