// API Service abstraction - ready for any backend integration
// Replace these mock implementations with actual API calls to your backend

export interface Course {
  id: string;
  name: string;
  description: string;
  duration: string;
  price: number;
  originalPrice?: number;
  category: string;
  image?: string;
  students?: number;
  rating?: number;
  isActive: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  createdAt: string;
}

export interface Admin {
  id: string;
  email: string;
  name: string;
}

// Configure your API base URL here
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Mock data for demo purposes - replace with actual API calls
let mockCourses: Course[] = [
  { id: '1', name: 'Digital Marketing', description: 'Master SEO, SEM, Social Media Marketing', duration: '3 months', price: 15000, originalPrice: 20000, category: 'Marketing', students: 450, rating: 4.8, isActive: true },
  { id: '2', name: 'Python Web Development', description: 'Full stack development with Django & Flask', duration: '4 months', price: 20000, originalPrice: 25000, category: 'Development', students: 380, rating: 4.9, isActive: true },
  { id: '3', name: 'React JS Training', description: 'Build modern web apps with React', duration: '3 months', price: 18000, originalPrice: 22000, category: 'Development', students: 520, rating: 4.7, isActive: true },
  { id: '4', name: 'Graphic Designing', description: 'Adobe Photoshop, Illustrator & more', duration: '2 months', price: 12000, originalPrice: 15000, category: 'Design', students: 290, rating: 4.6, isActive: true },
  { id: '5', name: 'Tally Prime', description: 'Complete accounting software training', duration: '1 month', price: 8000, originalPrice: 10000, category: 'Accounting', students: 680, rating: 4.5, isActive: true },
  { id: '6', name: 'Java Training', description: 'Core Java to Advanced Java development', duration: '4 months', price: 22000, originalPrice: 28000, category: 'Development', students: 410, rating: 4.8, isActive: true },
];

let mockGallery: GalleryItem[] = [
  { id: '1', title: 'Classroom Session', category: 'Training', imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400', createdAt: '2024-01-15' },
  { id: '2', title: 'Student Placement', category: 'Placement', imageUrl: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400', createdAt: '2024-01-12' },
  { id: '3', title: 'Workshop Event', category: 'Events', imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400', createdAt: '2024-01-10' },
  { id: '4', title: 'Team Building', category: 'Events', imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400', createdAt: '2024-01-08' },
];

// Helper to simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// ============ AUTH API ============
export const authApi = {
  login: async (email: string, password: string): Promise<{ success: boolean; admin?: Admin; error?: string }> => {
    await delay(500);
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/auth/login`, {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ email, password }),
    // });
    // return response.json();

    // Mock implementation
    if (email === 'admin@projection.com' && password === 'admin123') {
      const admin = { id: '1', email, name: 'Admin' };
      localStorage.setItem('admin_token', 'mock_token_12345');
      localStorage.setItem('admin_user', JSON.stringify(admin));
      return { success: true, admin };
    }
    return { success: false, error: 'Invalid email or password' };
  },

  logout: async (): Promise<void> => {
    await delay(200);
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  },

  getCurrentAdmin: (): Admin | null => {
    const user = localStorage.getItem('admin_user');
    return user ? JSON.parse(user) : null;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('admin_token');
  },
};

// ============ COURSES API ============
export const coursesApi = {
  getAll: async (): Promise<Course[]> => {
    await delay(300);
    // TODO: Replace with actual API call
    // const response = await fetch(`${API_BASE_URL}/courses`);
    // return response.json();
    return [...mockCourses];
  },

  getById: async (id: string): Promise<Course | null> => {
    await delay(200);
    return mockCourses.find(c => c.id === id) || null;
  },

  create: async (course: Omit<Course, 'id'>): Promise<Course> => {
    await delay(400);
    // TODO: Replace with actual API call
    const newCourse = { ...course, id: Date.now().toString() };
    mockCourses.push(newCourse);
    return newCourse;
  },

  update: async (id: string, updates: Partial<Course>): Promise<Course | null> => {
    await delay(400);
    // TODO: Replace with actual API call
    const index = mockCourses.findIndex(c => c.id === id);
    if (index === -1) return null;
    mockCourses[index] = { ...mockCourses[index], ...updates };
    return mockCourses[index];
  },

  delete: async (id: string): Promise<boolean> => {
    await delay(300);
    // TODO: Replace with actual API call
    const index = mockCourses.findIndex(c => c.id === id);
    if (index === -1) return false;
    mockCourses.splice(index, 1);
    return true;
  },
};

// ============ GALLERY API ============
export const galleryApi = {
  getAll: async (): Promise<GalleryItem[]> => {
    await delay(300);
    return [...mockGallery];
  },

  create: async (item: Omit<GalleryItem, 'id' | 'createdAt'>): Promise<GalleryItem> => {
    await delay(400);
    const newItem = { 
      ...item, 
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    mockGallery.push(newItem);
    return newItem;
  },

  update: async (id: string, updates: Partial<GalleryItem>): Promise<GalleryItem | null> => {
    await delay(400);
    const index = mockGallery.findIndex(g => g.id === id);
    if (index === -1) return null;
    mockGallery[index] = { ...mockGallery[index], ...updates };
    return mockGallery[index];
  },

  delete: async (id: string): Promise<boolean> => {
    await delay(300);
    const index = mockGallery.findIndex(g => g.id === id);
    if (index === -1) return false;
    mockGallery.splice(index, 1);
    return true;
  },

  uploadImage: async (file: File): Promise<string> => {
    await delay(500);
    // TODO: Replace with actual file upload to your storage service
    // const formData = new FormData();
    // formData.append('file', file);
    // const response = await fetch(`${API_BASE_URL}/upload`, { method: 'POST', body: formData });
    // return response.json().url;
    
    // Mock: return a placeholder URL
    return URL.createObjectURL(file);
  },
};

// ============ STATS API ============
export const statsApi = {
  getDashboardStats: async () => {
    await delay(300);
    return {
      totalStudents: 4100,
      placedStudents: 835,
      activeCourses: mockCourses.filter(c => c.isActive).length,
      totalRevenue: 1250000,
      monthlyEnrollments: [45, 52, 38, 65, 72, 58, 81, 76, 92, 87, 95, 110],
    };
  },
};