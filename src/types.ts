export interface Vehicle {
  id: string;
  name: string;
  category: 'Sports' | 'Sedan' | 'SUV' | 'Van';
  image: string;
  pricePerDay: number;
  passengers: number;
  luggage: number;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';
  description: string;
  features: string[];
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  source: 'Google Review' | 'Direct Customer';
}

export interface BookingDetails {
  pickupLocation: string;
  pickupDate: string;
  pickupTime: string;
  returnDate: string;
  returnTime: string;
  vehicleId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}
