// Centralized B2B Platform API Integration Service Layer
// Bridges the frontend dashboard components with the optimized Axios backend client

import { axiosClient } from '@/lib/axios';
import { safeStorage } from '@/utils/storage';
import { 
  Meeting, EventItem, AccountField, NotificationItem, SavedItem,
  CompanyItem, ReferralItem, FollowerItem, ConnectionItem, UserProfile,
  Requirement, OnlineMeeting, ChatContact, ChatMessage, ConnectionRequest
} from './types';

// Export type definitions for direct accessibility across downstream components
export * from './types';

// ==========================================
// 🛠️ DATA SHAPE ADAPTER HELPERS
// ==========================================

const mapToUserProfile = (user: any): UserProfile => ({
  name: user.businessName || 'Business Owner',
  role: user.role || 'USER',
  location: user.city || 'Not Specified',
  website: user.website || '',
  connectionsCount: user.connectionsCount || 0,
  followersCount: user.followersCount || 0,
  requirementsCount: user.requirementsCount || 0,
  referralsCount: user.referralsCount || 0,
  trustScore: user.trustRating || 0,
  aboutMe: user.bio || '',
  industry: user.industryType || 'OTHER',
  teamSize: user.teamSize || '1-10',
  companyName: user.businessName || '',
  founded: user.founded || '',
  email: user.email || '',
  skills: user.skillsPortfolio || [],
  certificates: [],
  activities: [],
  highlights: [
    { label: 'Trust Rating', desc: `${user.trustRating || '0.0'} Trust rating on Networkers`, iconName: 'Star' },
    { label: 'KYC Status', desc: user.kycVerified ? 'KYC Verified B2B Corporate' : 'Pending KYC Verification', iconName: 'ShieldCheck' }
  ]
});

const mapToSettingsFields = (user: any): AccountField[] => [
  { id: 'username', label: 'Business Name', value: user.businessName || '', isEditable: true },
  { id: 'email', label: 'Primary Email', value: user.email || '', isEditable: false },
  { id: 'location', label: 'Operational City', value: user.city || '', isEditable: true },
  { id: 'industry', label: 'Industry Classification', value: user.industryType || '', isEditable: true },
  { id: 'bio', label: 'Company Bio', value: user.bio || '', isEditable: true }
];

const mapToMeeting = (m: any): Meeting => {
  const dateObj = new Date(m.scheduledDate || Date.now());
  return {
    id: m.id,
    bookingId: `M-${m.id?.substring(0, 5).toUpperCase() || 'REF'}`,
    partnerName: m.partnerName || 'B2B Client Partner',
    partnerTitle: m.partnerTitle || 'Executive Director',
    partnerAvatar: m.partnerAvatar || '',
    partnerCompany: m.partnerCompany || 'Networkers Industry Member',
    location: m.type === 'ONLINE' ? 'Virtual Video Conference' : m.venueLocation || 'Offline Venue',
    time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    date: {
      day: dateObj.getDate(),
      month: dateObj.toLocaleString('default', { month: 'short' }),
      weekday: dateObj.toLocaleString('default', { weekday: 'short' })
    },
    status: m.status || 'Confirmed',
    mutualConnections: 4
  };
};

const mapToOnlineMeeting = (m: any): OnlineMeeting => {
  const dateObj = new Date(m.scheduledDate || Date.now());
  return {
    id: m.id,
    title: m.title || 'Live Vetting Consultation',
    participants: m.partnerName || 'B2B Collaborators',
    desc: m.description || 'Pre-vetting discussion meeting to inspect referral profiles and requirements compatibility.',
    tag: 'Pre-Vetting',
    tagType: 'purple',
    month: dateObj.toLocaleString('default', { month: 'short' }),
    day: String(dateObj.getDate()),
    weekday: dateObj.toLocaleString('default', { weekday: 'short' }),
    time: dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    duration: '60 Min',
    startsIn: 'Soon',
    avatars: []
  };
};

const mapToEventItem = (e: any): EventItem => {
  const dateObj = new Date(e.scheduledDate || Date.now());
  return {
    id: e.id,
    title: e.title,
    type: e.type || 'Offline',
    location: e.location,
    time: e.time || '10:00 AM - 01:00 PM',
    date: {
      day: dateObj.getDate(),
      month: dateObj.toLocaleString('default', { month: 'short' }),
      weekday: dateObj.toLocaleString('default', { weekday: 'short' })
    },
    description: e.description || '',
    category: e.category || 'Networking Meet',
    attendeesCount: e.attendeesCount || 35,
    attendeesAvatars: [],
    isRegistered: e.isRegistered || false
  };
};

const mapToSavedItem = (s: any): SavedItem => ({
  id: s.id,
  type: s.type || 'Person',
  title: s.title || 'Saved B2B Resource',
  subtitle: s.subtitle || 'Networkers Asset',
  dateSaved: new Date(s.createdAt || Date.now()).toLocaleDateString(),
  avatarText: s.avatarText || 'B2'
});

const mapToCompanyItem = (c: any): CompanyItem => ({
  id: c.id,
  name: c.name,
  category: c.category,
  employees: c.employees || 50,
  location: c.location,
  connections: 5,
  industryTag: c.industryTag || 'General B2B',
  industryColor: 'bg-brand/10 text-brand',
  dateAdded: new Date(c.createdAt || Date.now()).toLocaleDateString(),
  avatarText: c.avatarText || c.name.substring(0, 2).toUpperCase()
});

const mapToReferralItem = (r: any): ReferralItem => ({
  id: r.id,
  name: r.referredName || 'Referred Business Entity',
  role: r.referralNotes || 'B2B Endorsement',
  referredDate: new Date(r.createdAt || Date.now()).toLocaleDateString(),
  status: r.status === 'ACCEPTED' ? 'Joined' : r.status === 'REJECTED' ? 'Expired' : 'In Progress',
  statusDate: new Date(r.updatedAt || r.createdAt || Date.now()).toLocaleDateString(),
  points: 100,
  avatarText: (r.referredName || 'RB').substring(0, 2).toUpperCase()
});

const mapToFollowerItem = (f: any): FollowerItem => ({
  id: f.id,
  name: f.businessName || 'Business Follower',
  role: f.industryType || 'B2B Professional',
  company: f.businessName || 'B2B Firm',
  mutualConnections: 2,
  followedTime: '1d ago',
  avatarText: (f.businessName || 'BF').substring(0, 2).toUpperCase()
});

const mapToConnectionItem = (c: any): ConnectionItem => ({
  id: c.id,
  name: c.businessName || 'Active B2B Connection',
  role: c.industryType || 'Collaborator',
  company: c.businessName || 'B2B Corp',
  mutualConnections: 6,
  connectedDate: 'Connected recently',
  avatarText: (c.businessName || 'BC').substring(0, 2).toUpperCase(),
  degree: '1st'
});

const mapToRequirement = (r: any): Requirement => ({
  id: r.id,
  title: r.title,
  status: r.status === 'CLOSED' ? 'New' : 'Urgent',
  time: 'Active',
  company: r.ownerName || 'B2B Poster Corp',
  location: r.locationTarget || 'Mumbai',
  desc: r.description || '',
  budget: r.budgetRange || 'Contact Owner',
  referrals: r.referralsCount || 0,
  views: r.viewsCount || 8,
  skills: []
});

const mapToConnectionRequest = (r: any): ConnectionRequest => ({
  id: r.id,
  name: r.senderName || r.businessName || 'Pending Contact',
  title: r.industryType || 'B2B Lead',
  mutuals: 3
});

// ==========================================
// 🚀 LIVE BACKEND API SERVICE MODULE
// ==========================================

export const api = {
  // 🔑 AUTHENTICATION MODULE (/auth)
  
  async login(payload: any): Promise<any> {
    const res = await axiosClient.post('/auth/login', payload);
    return res; // returns { accessToken, user }
  },

  async register(payload: any): Promise<any> {
    const res = await axiosClient.post('/auth/register', payload);
    return res;
  },

  async sendOtp(payload: any): Promise<any> {
    const res = await axiosClient.post('/auth/otp/send', payload);
    return res;
  },

  async verifyOtp(payload: any): Promise<any> {
    const res = await axiosClient.post('/auth/otp/verify', payload);
    return res;
  },

  // 👤 PROFILES & USERS MODULE (/users)

  async getUserProfile(): Promise<UserProfile> {
    const res: any = await axiosClient.get('/users/profile');
    return mapToUserProfile(res);
  },

  async updateProfile(payload: any): Promise<any> {
    const res = await axiosClient.patch('/users/profile', payload);
    return res;
  },

  async submitKyc(payload: any): Promise<any> {
    const res = await axiosClient.post('/users/kyc', payload);
    return res;
  },

  async searchUsers(query: { city?: string; industry?: string } = {}): Promise<any[]> {
    const res: any = await axiosClient.get('/users/search', { params: query });
    return res;
  },

  // 🛡️ ADMIN PRIVILEGES MODULE (/users -> ADMIN ONLY)

  async adminListUsers(): Promise<any[]> {
    const res: any = await axiosClient.get('/users/admin/list');
    return res;
  },

  async adminUpdateRole(userId: string, role: string): Promise<any> {
    const res = await axiosClient.patch(`/users/admin/role/${userId}`, { role });
    return res;
  },

  async adminUpdateKyc(userId: string, kycVerified: boolean): Promise<any> {
    const res = await axiosClient.patch(`/users/admin/kyc/${userId}`, { kycVerified });
    return res;
  },

  async adminUpdateTrust(userId: string, trustRating: number): Promise<any> {
    const res = await axiosClient.patch(`/users/admin/trust/${userId}`, { trustRating });
    return res;
  },

  async adminDeleteUser(userId: string): Promise<any> {
    const res = await axiosClient.delete(`/users/admin/user/${userId}`);
    return res;
  },

  // 💼 COMPANIES MODULE (/companies)

  async createCompany(payload: any): Promise<any> {
    const res = await axiosClient.post('/companies', payload);
    return res;
  },

  async getCompanies(query: { search?: string; location?: string; industry?: string } = {}): Promise<CompanyItem[]> {
    const res: any = await axiosClient.get('/companies', { params: query });
    return res.map(mapToCompanyItem);
  },

  async getMyCompanies(): Promise<CompanyItem[]> {
    const res: any = await axiosClient.get('/companies/my');
    return res.map(mapToCompanyItem);
  },

  async getFollowedCompanies(): Promise<CompanyItem[]> {
    const res: any = await axiosClient.get('/companies/following');
    return res.map(mapToCompanyItem);
  },

  async getCompanyStats(): Promise<any> {
    const res = await axiosClient.get('/companies/stats');
    return res;
  },

  async getCompanyDetails(companyId: string): Promise<any> {
    const res = await axiosClient.get(`/companies/${companyId}`);
    return res;
  },

  async updateCompany(companyId: string, payload: any): Promise<any> {
    const res = await axiosClient.patch(`/companies/${companyId}`, payload);
    return res;
  },

  async deleteCompany(companyId: string): Promise<any> {
    const res = await axiosClient.delete(`/companies/${companyId}`);
    return res;
  },

  async followCompany(companyId: string): Promise<any> {
    const res = await axiosClient.post(`/companies/${companyId}/follow`);
    return res;
  },

  async unfollowCompany(companyId: string): Promise<any> {
    const res = await axiosClient.delete(`/companies/${companyId}/follow`);
    return res;
  },

  // 📈 REQUIREMENTS FEED MODULE (/requirements)

  async createRequirement(payload: any): Promise<any> {
    const res = await axiosClient.post('/requirements', payload);
    return res;
  },

  async getRequirements(query: { city?: string; industry?: string } = {}): Promise<Requirement[]> {
    const res: any = await axiosClient.get('/requirements/feed', { params: query });
    return res.map(mapToRequirement);
  },

  async getMyRequirements(): Promise<Requirement[]> {
    const res: any = await axiosClient.get('/requirements/my');
    return res.map(mapToRequirement);
  },

  async closeRequirement(requirementId: string): Promise<any> {
    const res = await axiosClient.patch(`/requirements/${requirementId}/close`);
    return res;
  },

  // 🤝 B2B REFERRALS MODULE (/referrals)

  async submitReferral(payload: any): Promise<any> {
    const res = await axiosClient.post('/referrals', payload);
    return res;
  },

  async updateReferralStatus(referralId: string, status: 'ACCEPTED' | 'REJECTED'): Promise<any> {
    const res = await axiosClient.patch(`/referrals/${referralId}/status`, { status });
    return res;
  },

  async getReferrals(): Promise<ReferralItem[]> {
    // Legacy integration maps made (outbound) referrals
    const res: any = await axiosClient.get('/referrals/made');
    return res.map(mapToReferralItem);
  },

  async getOutboundReferrals(): Promise<any[]> {
    const res: any = await axiosClient.get('/referrals/made');
    return res;
  },

  async getInboundReferrals(): Promise<any[]> {
    const res: any = await axiosClient.get('/referrals/received');
    return res;
  },

  async getIncomingReferrals(): Promise<any[]> {
    const res: any = await axiosClient.get('/referrals/incoming');
    return res;
  },

  // 📅 MEETINGS ENGINE MODULE (/meetings)

  async createMeeting(payload: any): Promise<any> {
    const res = await axiosClient.post('/meetings', payload);
    return res;
  },

  async getMeetings(): Promise<Meeting[]> {
    const res: any = await axiosClient.get('/meetings');
    return res.map(mapToMeeting);
  },

  async getOnlineMeetings(): Promise<OnlineMeeting[]> {
    const res: any = await axiosClient.get('/meetings');
    return res.filter((m: any) => m.type === 'ONLINE').map(mapToOnlineMeeting);
  },

  async compileMeetings(): Promise<any> {
    const res = await axiosClient.post('/meetings/compile');
    return res;
  },

  // 🌐 CONNECTIONS GRAPH MODULE (/connections)

  async sendConnectionRequest(receiverId: string): Promise<any> {
    const res = await axiosClient.post('/connections/request', { receiverId });
    return res;
  },

  async acceptConnectionRequest(receiverId: string): Promise<any> {
    const res = await axiosClient.post('/connections/accept', { receiverId });
    return res;
  },

  async rejectConnectionRequest(receiverId: string): Promise<any> {
    const res = await axiosClient.post('/connections/reject', { receiverId });
    return res;
  },

  async getConnections(): Promise<ConnectionItem[]> {
    const res: any = await axiosClient.get('/connections');
    return res.map(mapToConnectionItem);
  },

  async getConnectionRequests(): Promise<ConnectionRequest[]> {
    const res: any = await axiosClient.get('/connections/pending');
    return res.map(mapToConnectionRequest);
  },

  // 👥 FOLLOWERS MODULE (/followers)

  async followUser(userId: string): Promise<any> {
    const res = await axiosClient.post(`/followers/follow/${userId}`);
    return res;
  },

  async unfollowUser(userId: string): Promise<any> {
    const res = await axiosClient.delete(`/followers/follow/${userId}`);
    return res;
  },

  async getFollowers(): Promise<FollowerItem[]> {
    const res: any = await axiosClient.get('/followers/list');
    return res.map(mapToFollowerItem);
  },

  async getFollowedUsers(): Promise<any[]> {
    const res: any = await axiosClient.get('/followers/following');
    return res;
  },

  async getAudienceInsights(): Promise<any> {
    const res = await axiosClient.get('/followers/insights');
    return res;
  },

  // 📌 SAVED & COLLECTIONS MODULE (/saved)

  async bookmarkResource(payload: { type: string; targetId: string; collectionIds?: string[] }): Promise<any> {
    const res = await axiosClient.post('/saved', payload);
    return res;
  },

  async unsaveResource(savedItemId: string): Promise<any> {
    const res = await axiosClient.delete(`/saved/${savedItemId}`);
    return res;
  },

  async getSavedItems(query: { type?: string; collectionId?: string } = {}): Promise<SavedItem[]> {
    const res: any = await axiosClient.get('/saved', { params: query });
    return res.map(mapToSavedItem);
  },

  async getCollections(): Promise<any[]> {
    const res: any = await axiosClient.get('/saved/collections');
    return res;
  },

  async createCollection(name: string): Promise<any> {
    const res = await axiosClient.post('/saved/collections', { name });
    return res;
  },

  async deleteCollection(collectionId: string): Promise<any> {
    const res = await axiosClient.delete(`/saved/collections/${collectionId}`);
    return res;
  },

  async addSavedToCollection(collectionId: string, itemId: string): Promise<any> {
    const res = await axiosClient.post(`/saved/collections/${collectionId}/items/${itemId}`);
    return res;
  },

  async removeSavedFromCollection(collectionId: string, itemId: string): Promise<any> {
    const res = await axiosClient.delete(`/saved/collections/${collectionId}/items/${itemId}`);
    return res;
  },

  // 🔔 NOTIFICATIONS MODULE (/notifications)

  async getNotifications(query: { category?: string } = {}): Promise<NotificationItem[]> {
    const res: any = await axiosClient.get('/notifications', { params: query });
    return res.map((n: any) => ({
      id: n.id,
      category: n.category || 'Other',
      text: n.text || '',
      subtext: n.subtext || '',
      time: n.time || 'Just now',
      isUnread: n.isUnread || false,
      avatarText: n.avatarText || 'N'
    }));
  },

  async readNotifications(ids: string[]): Promise<any> {
    const res = await axiosClient.post('/notifications/read', { ids });
    return res;
  },

  async readAllNotifications(): Promise<any> {
    const res = await axiosClient.post('/notifications/read-all');
    return res;
  },

  async getNotificationPreferences(): Promise<any> {
    const res = await axiosClient.get('/notifications/settings');
    return res;
  },

  async updateNotificationPreferences(payload: { pushEnabled?: boolean; emailEnabled?: boolean; smsEnabled?: boolean }): Promise<any> {
    const res = await axiosClient.patch('/notifications/settings', payload);
    return res;
  },

  // 💳 SUBSCRIPTIONS & PREMIUM PLANS (/subscriptions)

  async getSubscriptionPlans(): Promise<any[]> {
    const res: any = await axiosClient.get('/subscriptions/plans');
    return res;
  },

  async getCurrentSubscription(): Promise<any> {
    const res = await axiosClient.get('/subscriptions/current');
    return res;
  },

  async upgradeSubscription(payload: { tier: string; isYearly: boolean }): Promise<any> {
    const res = await axiosClient.post('/subscriptions/upgrade', payload);
    return res;
  },

  async cancelSubscriptionRenewal(): Promise<any> {
    const res = await axiosClient.post('/subscriptions/cancel');
    return res;
  },

  // 📅 EVENTS MODULE (/events)

  async createEvent(payload: any): Promise<any> {
    const res = await axiosClient.post('/events', payload);
    return res;
  },

  async getEvents(query: { search?: string; category?: string; type?: string } = {}): Promise<EventItem[]> {
    const res: any = await axiosClient.get('/events', { params: query });
    return res.map(mapToEventItem);
  },

  async getMyEvents(): Promise<EventItem[]> {
    const res: any = await axiosClient.get('/events/my-registrations');
    return res.map(mapToEventItem);
  },

  async getEventDetails(eventId: string): Promise<any> {
    const res = await axiosClient.get(`/events/${eventId}`);
    return res;
  },

  async registerForEvent(eventId: string): Promise<any> {
    const res = await axiosClient.post(`/events/${eventId}/register`);
    return res;
  },

  async cancelEventRegistration(eventId: string): Promise<any> {
    const res = await axiosClient.delete(`/events/${eventId}/register`);
    return res;
  },

  // ⚙️ SETTINGS HELPER

  async getSettings(): Promise<AccountField[]> {
    try {
      const res: any = await axiosClient.get('/users/profile');
      return mapToSettingsFields(res);
    } catch (err) {
      console.warn('Axios profile load failed for settings, falling back to empty fields', err);
      return [];
    }
  },

  // 💬 REALTIME CHAT & MESSAGES MODULE

  async getChatHistory(otherUserId: string): Promise<ChatMessage[]> {
    try {
      const currentUserId = JSON.parse(safeStorage.getItem('user') || '{}')?.id || '';
      const res: any = await axiosClient.get(`/chat/history/${otherUserId}`);
      return res.map((m: any) => ({
        id: m.id || Math.random(),
        sender: m.senderName || (m.senderId === currentUserId ? 'Me' : 'Partner'),
        text: m.content || '',
        time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: m.senderId === currentUserId,
        isSystem: false
      }));
    } catch (err) {
      console.error('Failed to fetch chat history from server', err);
      return [];
    }
  },

  async getChatContacts(): Promise<ChatContact[]> {
    try {
      // Connect chat contacts list to active connections
      const res: any = await axiosClient.get('/connections');
      return res.map((c: any) => ({
        id: c.id,
        name: c.businessName || 'Networker Contact',
        title: c.industryType || 'B2B Professional',
        avatarText: (c.businessName || 'C').substring(0, 2).toUpperCase(),
        snippet: 'Connected on Networkers',
        time: 'Active',
        unread: 0,
        active: false
      }));
    } catch (err) {
      console.error('Failed to load chat contacts', err);
      return [];
    }
  },

  async getChatMessages(contactId: string): Promise<ChatMessage[]> {
    return this.getChatHistory(contactId);
  }
};

export default api;
