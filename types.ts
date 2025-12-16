import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
}

export interface ContactInfo {
  phone: string[];
  address: string;
  postal: string;
  email: string;
  website: string;
  facebook: string;
}

export interface StatData {
  name: string;
  value: number;
  label: string;
}
