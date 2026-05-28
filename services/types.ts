// TypeScript Data Interfaces for Networkers Platform

export interface Meeting {
  id: string;
  bookingId: string;
  partnerName: string;
  partnerTitle: string;
  partnerAvatar: string;
  partnerCompany: string;
  location: string;
  time: string;
  date: { day: number; month: string; weekday: string };
  status: 'Confirmed' | 'Pending' | 'Completed' | 'Cancelled';
  mutualConnections: number;
}

export interface EventItem {
  id: string;
  title: string;
  type: 'Offline' | 'Online';
  location: string;
  time: string;
  date: { day: number; month: string; weekday: string };
  description: string;
  category: 'Networking Meet' | 'Webinar' | 'Workshop' | 'Conference' | 'Training' | 'Other';
  attendeesCount: number;
  attendeesAvatars: string[];
  isRegistered?: boolean;
}

export interface AccountField {
  id: string;
  label: string;
  value: string;
  isEditable: boolean;
}

export interface NotificationItem {
  id: string;
  category: 'Connections' | 'Messages' | 'Meetings' | 'Referrals' | 'Companies' | 'Other';
  text: string;
  subtext?: string;
  time: string;
  isUnread: boolean;
  avatarText?: string;
  iconName?: 'Calendar' | 'UserPlus' | 'Building2' | 'ThumbsUp' | 'Bell';
  mutualCount?: number;
}

export interface SavedItem {
  id: string;
  type: 'Person' | 'Company' | 'Requirement' | 'Post';
  title: string;
  subtitle: string;
  meta1?: string;
  meta2?: string;
  dateSaved: string;
  avatarText?: string;
  imageThumbnail?: boolean;
}

export interface CompanyItem {
  id: string;
  name: string;
  category: string;
  employees: number;
  location: string;
  connections: number;
  industryTag: string;
  industryColor: string;
  dateAdded: string;
  avatarText: string;
}

export interface ReferralItem {
  id: string;
  name: string;
  role: string;
  referredDate: string;
  status: 'Joined' | 'In Progress' | 'Expired';
  statusDate: string;
  points: number;
  avatarText: string;
}

export interface FollowerItem {
  id: string;
  name: string;
  role: string;
  company: string;
  mutualConnections: number;
  followedTime: string;
  avatarText: string;
  isVerified?: boolean;
  isCompany?: boolean;
}

export interface ConnectionItem {
  id: string;
  name: string;
  role: string;
  company: string;
  mutualConnections: number;
  connectedDate: string;
  avatarText: string;
  degree: '1st' | '2nd';
  isVerified?: boolean;
  isCompany?: boolean;
}

export interface UserProfile {
  name: string;
  role: string;
  location: string;
  website: string;
  connectionsCount: number;
  followersCount: number;
  requirementsCount: number;
  referralsCount: number;
  trustScore: number;
  aboutMe: string;
  industry: string;
  teamSize: string;
  companyName: string;
  founded: string;
  email: string;
  skills: string[];
  certificates: { label: string; desc: string }[];
  activities: { text: string; time: string }[];
  highlights: { label: string; desc: string; iconName: string }[];
}

export interface Requirement {
  id: number;
  title: string;
  status: 'Urgent' | 'New';
  time: string;
  company: string;
  location: string;
  desc: string;
  budget: string;
  referrals: number;
  views: number;
  skills: string[];
}

export interface OnlineMeeting {
  id: string;
  title: string;
  participants: string;
  desc: string;
  tag: string;
  tagType: 'red' | 'purple' | 'blue';
  month: string;
  day: string;
  weekday: string;
  time: string;
  duration: string;
  startsIn: string;
  avatars: string[];
}

export interface ChatContact {
  id: string;
  name: string;
  title: string;
  avatarText: string;
  snippet: string;
  time: string;
  unread: number;
  active: boolean;
}

export interface ChatMessage {
  id: number;
  sender: string;
  text: string;
  time: string;
  isMe: boolean;
  isSystem?: boolean;
  meetingDetails?: {
    title: string;
    time: string;
  };
}

export interface ConnectionRequest {
  id: number;
  name: string;
  title: string;
  mutuals: number;
}
