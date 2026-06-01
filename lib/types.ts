export type Role = "super_admin" | "admin" | "teacher" | "user";

export interface User {
  id: number;
  full_name: string;
  email: string;
  role: Role;
  avatar_url?: string;
  is_active: boolean;
  last_login_at?: string;
  school_id?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginResponse {
  access_token: string;
  user: {
    id: number;
    email: string;
    full_name: string;
    role: Role;
  };
}

export interface AuthUser {
  id: number;
  email: string;
  full_name: string;
  role: Role;
}

export interface School {
  id: string;
  name: string;
  description?: string;
  vision?: string;
  mission?: string;
  history?: string;
  address: string;
  email?: string;
  phone?: string;
  website?: string;
  logo?: string;
  banner?: string;
  principal_name?: string;
  principal_photo?: string;
  principal_message?: string;
  student_count: number;
  teacher_count: number;
  department_count: number;
  accreditation?: string;
  map_embed?: string;
  instagram_url?: string;
  youtube_url?: string;
  tiktok_url?: string;
  facebook_url?: string;
  created_at: string;
  updated_at: string;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  thumbnail?: string;
  tags?: string;
  status: "draft" | "published";
  views: number;
  is_featured: boolean;
  meta_title?: string;
  meta_description?: string;
  keywords?: string;
  category?: Category;
  author?: { id: number; full_name: string; email: string };
  published_at?: string;
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  last_page: number;
}

export interface GalleryItem {
  id: string;
  image_url: string;
  created_at: string;
}

export interface Department {
  id: string;
  name: string;
  slug: string;
  description?: string;
  icon?: string;
  image?: string;
  head_of_department?: string;
  student_count: number;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  total_departments: number;
  total_articles: number;
  total_admins: number;
  total_visitors: number;
}

export interface BlogStats {
  total_articles: number;
  published_articles: number;
  featured_articles: number;
  total_views: number;
}

export interface UploadResponse {
  filename: string;
  path: string;
  mimetype: string;
  size: number;
}
