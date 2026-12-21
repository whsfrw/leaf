import type { User } from '../types';

export const initialUsers: User[] = [
  {
    id: 1,
    name: 'Admin',
    email: 'admin@leaf.ru',
    phone: '+7 900 000-00-01',
    password: 'Leaf@Admin1',
    role: 'admin',
  },
  {
    id: 2,
    name: 'Courier #1',
    email: 'courier@leaf.ru',
    phone: '+7 900 000-00-02',
    password: 'Leaf@Courier1',
    role: 'courier',
  },
  {
    id: 3,
    name: 'Courier #2',
    email: 'courier2@leaf.ru',
    phone: '+7 900 000-00-03',
    password: 'Leaf@Courier1',
    role: 'courier',
  },
  {
    id: 4,
    name: 'Client',
    email: 'client@leaf.ru',
    phone: '+7 900 000-00-04',
    password: 'Leaf@Client1',
    role: 'client',
  },
];