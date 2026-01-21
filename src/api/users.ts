// src/api/users.ts
import { User } from '../context/UserContext';

// Mock user data
export const mockUsers: User[] = [
    { id: '1', name: 'Alice', avatarUrl: 'https://i.pravatar.cc/150?img=1' },
    { id: '2', name: 'Bob', avatarUrl: 'https://i.pravatar.cc/150?img=2' },
    { id: '3', name: 'Charlie', avatarUrl: 'https://i.pravatar.cc/150?img=3' },
];

export type UserWithStatus = User & { online: boolean };

export const fetchUsers = async (): Promise<UserWithStatus[]> => {
    // Simulate network latency
    await new Promise<void>(resolve => setTimeout(resolve, 500));
    // Randomly assign online status
    return mockUsers.map(user => ({
        ...user,
        online: Math.random() > 0.5,
    }));
};
