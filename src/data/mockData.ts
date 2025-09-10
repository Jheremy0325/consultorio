export interface Patient {
  id: string;
  name: string;
  dni: string;
  phone: string;
  email?: string;
  birthDate: string;
  address: string;
  emergencyContact: string;
  lastVisit: string;
  nextAppointment?: string;
  status: 'active' | 'inactive' | 'pending';
  treatments: Treatment[];
}

export interface Treatment {
  id: string;
  patientId: string;
  type: string;
  description: string;
  date: string;
  cost: number;
  status: 'completed' | 'in-progress' | 'planned';
  dentist: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  treatment: string;
  dentist: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show';
  notes?: string;
}

export const mockPatients: Patient[] = [
  {
    id: '1',
    name: 'María González Pérez',
    dni: '12345678',
    phone: '+51 987 654 321',
    email: 'maria.gonzalez@email.com',
    birthDate: '1985-03-15',
    address: 'Av. Larco 1234, Miraflores, Lima',
    emergencyContact: '+51 987 654 322',
    lastVisit: '2024-01-15',
    nextAppointment: '2024-02-10',
    status: 'active',
    treatments: []
  },
  {
    id: '2',
    name: 'José Luis Ramírez Silva',
    dni: '87654321',
    phone: '+51 988 765 432',
    email: 'jose.ramirez@email.com',
    birthDate: '1978-07-22',
    address: 'Jr. De la Unión 567, Centro de Lima',
    emergencyContact: '+51 988 765 433',
    lastVisit: '2024-01-20',
    status: 'active',
    treatments: []
  },
  {
    id: '3',
    name: 'Carmen Rosa Flores Huamán',
    dni: '45678912',
    phone: '+51 989 876 543',
    birthDate: '1992-11-08',
    address: 'Av. El Sol 890, San Borja, Lima',
    emergencyContact: '+51 989 876 544',
    lastVisit: '2024-01-18',
    nextAppointment: '2024-02-12',
    status: 'active',
    treatments: []
  },
  {
    id: '4',
    name: 'Roberto Carlos Mendoza Torres',
    dni: '78912345',
    phone: '+51 990 987 654',
    email: 'roberto.mendoza@email.com',
    birthDate: '1980-05-30',
    address: 'Av. Benavides 1567, Surco, Lima',
    emergencyContact: '+51 990 987 655',
    lastVisit: '2024-01-12',
    status: 'active',
    treatments: []
  },
  {
    id: '5',
    name: 'Ana Lucía Vásquez Quispe',
    dni: '32165498',
    phone: '+51 991 098 765',
    birthDate: '1987-09-14',
    address: 'Jr. Cusco 234, Breña, Lima',
    emergencyContact: '+51 991 098 766',
    lastVisit: '2024-01-08',
    nextAppointment: '2024-02-15',
    status: 'pending',
    treatments: []
  }
];

export const mockTreatments: Treatment[] = [
  {
    id: '1',
    patientId: '1',
    type: 'Limpieza Dental',
    description: 'Profilaxis y fluorización',
    date: '2024-01-15',
    cost: 80,
    status: 'completed',
    dentist: 'Dr. Carlos Hernández'
  },
  {
    id: '2',
    patientId: '2',
    type: 'Ortodoncia',
    description: 'Instalación de brackets',
    date: '2024-01-20',
    cost: 2500,
    status: 'in-progress',
    dentist: 'Dra. Patricia Morales'
  },
  {
    id: '3',
    patientId: '3',
    type: 'Endodoncia',
    description: 'Tratamiento de conducto - molar superior',
    date: '2024-01-18',
    cost: 350,
    status: 'completed',
    dentist: 'Dr. Miguel Rodriguez'
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    patientId: '1',
    patientName: 'María González Pérez',
    date: '2024-02-10',
    time: '09:00',
    treatment: 'Control de Ortodoncia',
    dentist: 'Dra. Patricia Morales',
    status: 'scheduled'
  },
  {
    id: '2',
    patientId: '3',
    patientName: 'Carmen Rosa Flores Huamán',
    date: '2024-02-10',
    time: '10:30',
    treatment: 'Limpieza Dental',
    dentist: 'Dr. Carlos Hernández',
    status: 'scheduled'
  },
  {
    id: '3',
    patientId: '5',
    patientName: 'Ana Lucía Vásquez Quispe',
    date: '2024-02-10',
    time: '14:00',
    treatment: 'Consulta General',
    dentist: 'Dr. Miguel Rodriguez',
    status: 'scheduled'
  },
  {
    id: '4',
    patientId: '2',
    patientName: 'José Luis Ramírez Silva',
    date: '2024-02-11',
    time: '11:00',
    treatment: 'Extracción de Muela',
    dentist: 'Dr. Carlos Hernández',
    status: 'scheduled'
  }
];

export const dashboardStats = {
  totalPatients: mockPatients.length,
  appointmentsToday: mockAppointments.filter(apt => apt.date === '2024-02-10').length,
  treatmentsCompleted: mockTreatments.filter(t => t.status === 'completed').length,
  monthlyRevenue: mockTreatments.reduce((sum, t) => t.status === 'completed' ? sum + t.cost : sum, 0)
};