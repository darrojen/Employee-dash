import React from 'react';
import Users, { User } from './users';
import { UserList } from '@/app/components/top-user/page';

export const userData: User[] = [
  {
    id: '121948ASH3',
    name: 'Jane Cooper',
    department: 'Finance',
    role: 'Sr. Accountant',
    startDate: 'Feb 23, 2025',
    contractType: 'Full-time',
    image: '/img/christina-wocintechchat-com-0Zx1bDv5BNY-unsplash.jpg',
  },
  {
    id: 'BHABHD127',
    name: 'Brooklyn Simmons',
    department: 'Engineer',
    role: 'Lead. Back End Dev',
    startDate: 'Feb 18, 2025',
    contractType: 'Freelance',
    image: '/img/vinicius-amnx-amano-0NCjjD0zGnw-unsplash.jpg',
  },
  {
    id: '18219ADANJ',
    name: 'Leslie Alexander',
    department: 'Product',
    role: 'Jr. Technical Product',
    startDate: 'Dec 25, 2024',
    contractType: 'Internship',
    image: '/img/maeva-vigier-ut9ZeYNT-I0-unsplash.jpg',
  },
  {
    id: 'MMZKAO811',
    name: 'Esther Howard',
    department: 'Finance',
    role: 'Lead. Accountant',
    startDate: 'Jan 10, 2025',
    contractType: 'Part-time',
    image: '/img/raamin-ka-uR51HXLO7G0-unsplash.jpg',
  },
  {
    id: 'HSASH8188',
    name: 'Cameron Williamson',
    department: 'Engineer',
    role: 'Sr. DevOps',
    startDate: 'Mar 30, 2025',
    contractType: 'Freelance',
    image: '/img/albert-dera-ILip77SbmOE-unsplash.jpg',
  },
];

export default function Details() {
  
  return <Users data={userData} />;
}
export function Top() {
  return <UserList data={userData} className="" />;
}