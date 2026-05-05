export const diseases = [
  'Fever',
  'Headache',
  'Eye Pain',
  'Ear Pain',
  'Skin Disease',
  'Eye Disease',
  'Digestive Issue'
];

export const hospitals = [
  {
    id: 1,
    name: 'City General Hospital',
    location: 'Cross cut road, Coimbatore',
    diseases: ['Fever', 'Headache', 'Skin Disease', 'Digestive Issue']
  },
  {
    id: 2,
    name: 'Green Health Medical Center',
    location: 'Sai baba Colony, Coimbatore',
    diseases: ['Eye Pain', 'Headache', 'Eye Disease']
  },
  {
    id: 3,
    name: 'Sunrise Healthcare',
    location: 'GD Bridge, Coimbatore',
    diseases: ['Fever', 'Ear Pain', 'Skin Disease']
  },
  {
    id: 4,
    name: 'Metro Health Clinic',
    location: 'Race Corse, Coimbatore',
    diseases: ['Headache', 'Ear Pain', 'Digestive Issue']
  },
  {
    id: 5,
    name: 'Vision Care Center',
    location: 'Cross cut road, Coimbatore',
    diseases: ['Eye Pain', 'Eye Disease']
  },
  {
    id: 6,
    name: 'Fever Treatment Hospital',
    location: 'Gandhipuram, Coimbatore',
    diseases: ['Fever']
  }
];

export const doctors = [
  {
    id: 1,
    hospitalId: 1,
    name: 'Dr. John Smith',
    specialization: 'General Physician'
  },
  {
    id: 2,
    hospitalId: 1,
    name: 'Dr. Sarah Johnson',
    specialization: 'ENT Specialist'
  },
  {
    id: 3,
    hospitalId: 2,
    name: 'Dr. Michael Brown',
    specialization: 'General Physician'
  },
  {
    id: 4,
    hospitalId: 2,
    name: 'Dr. Emily Davis',
    specialization: 'Ophthalmologist'
  },
  {
    id: 5,
    hospitalId: 3,
    name: 'Dr. Robert Wilson',
    specialization: 'General Physician'
  },
  {
    id: 6,
    hospitalId: 4,
    name: 'Dr. Lisa Anderson',
    specialization: 'Neurologist'
  },
  {
    id: 7,
    hospitalId: 5,
    name: 'Dr. Mark Taylor',
    specialization: 'Ophthalmologist'
  },
  {
    id: 8,
    hospitalId: 6,
    name: 'Dr. Jennifer White',
    specialization: 'General Physician'
  }
];

export const timeSlots = [
  {
    id: 1,
    doctorId: 1,
    time: '09:00 AM',
    available: true
  },
  {
    id: 2,
    doctorId: 1,
    time: '10:00 AM',
    available: true
  },
  {
    id: 3,
    doctorId: 1,
    time: '11:00 AM',
    available: true
  },
  {
    id: 4,
    doctorId: 2,
    time: '02:00 PM',
    available: true
  },
  {
    id: 5,
    doctorId: 2,
    time: '03:00 PM',
    available: true
  },
  {
    id: 6,
    doctorId: 3,
    time: '09:30 AM',
    available: true
  },
  {
    id: 7,
    doctorId: 3,
    time: '11:30 AM',
    available: true
  },
  {
    id: 8,
    doctorId: 4,
    time: '10:00 AM',
    available: true
  },
  {
    id: 9,
    doctorId: 4,
    time: '01:00 PM',
    available: true
  },
  {
    id: 10,
    doctorId: 5,
    time: '08:00 AM',
    available: true
  },
  {
    id: 11,
    doctorId: 5,
    time: '04:00 PM',
    available: true
  },
  {
    id: 12,
    doctorId: 6,
    time: '12:00 PM',
    available: true
  },
  {
    id: 13,
    doctorId: 7,
    time: '09:00 AM',
    available: true
  },
  {
    id: 14,
    doctorId: 7,
    time: '02:00 PM',
    available: true
  },
  {
    id: 15,
    doctorId: 8,
    time: '10:00 AM',
    available: true
  },
  {
    id: 16,
    doctorId: 8,
    time: '03:00 PM',
    available: true
  }
];
