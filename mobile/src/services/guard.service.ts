import api from './api';
import { GuardDashboardData } from '../types';

export const guardService = {
  getDashboard: async (): Promise<GuardDashboardData> => {
    const response = await api.get('/guard/dashboard');
    const data = response.data?.data;
    return {
      stats: data?.stats || {
        totalTicketsScanned: 0,
        totalOrdersScanned: 0,
        todayScanned: 0,
        totalEventsScanned: 0,
        totalTicketTypes: 0,
      },
      ticketTypeStats: data?.ticketTypeStats || [],
      eventStats: data?.eventStats || [],
      recentScans: data?.recentScans || [],
    };
  },
};
