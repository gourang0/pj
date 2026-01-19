import { useEffect, useState } from 'react';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AdminLayout from '@/components/admin/AdminLayout';
import { statsApi } from '@/services/api';

interface DashboardStats {
  totalStudents: number;
  placedStudents: number;
  activeCourses: number;
  totalRevenue: number;
  monthlyEnrollments: number[];
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      const data = await statsApi.getDashboardStats();
      setStats(data);
      setIsLoading(false);
    };
    loadStats();
  }, []);

  const statCards = [
    {
      title: 'Total Students',
      value: stats?.totalStudents || 0,
      icon: Users,
      change: '+12%',
      trend: 'up',
      color: 'bg-primary/10 text-primary',
    },
    {
      title: 'Placed Students',
      value: stats?.placedStudents || 0,
      icon: GraduationCap,
      change: '+8%',
      trend: 'up',
      color: 'bg-secondary/10 text-secondary',
    },
    {
      title: 'Active Courses',
      value: stats?.activeCourses || 0,
      icon: BookOpen,
      change: '+2',
      trend: 'up',
      color: 'bg-accent/10 text-accent',
    },
    {
      title: 'Total Revenue',
      value: `₹${((stats?.totalRevenue || 0) / 100000).toFixed(1)}L`,
      icon: TrendingUp,
      change: '+15%',
      trend: 'up',
      color: 'bg-green-500/10 text-green-600',
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Welcome section */}
        <div className="animate-fade-in">
          <h2 className="font-heading text-2xl font-bold text-foreground">Welcome back! 👋</h2>
          <p className="text-muted-foreground mt-1">Here's what's happening with your platform today.</p>
        </div>

        {/* Stats grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statCards.map((stat, index) => (
            <Card 
              key={stat.title} 
              className="card-hover animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <div className={`h-10 w-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-heading font-bold text-foreground">
                  {isLoading ? (
                    <div className="h-9 w-24 skeleton-shimmer rounded" />
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="flex items-center gap-1 mt-2 text-sm">
                  {stat.trend === 'up' ? (
                    <ArrowUpRight className="h-4 w-4 text-green-500" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4 text-red-500" />
                  )}
                  <span className={stat.trend === 'up' ? 'text-green-500' : 'text-red-500'}>
                    {stat.change}
                  </span>
                  <span className="text-muted-foreground">vs last month</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Chart section placeholder */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <CardHeader>
              <CardTitle>Monthly Enrollments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-end gap-2">
                {(stats?.monthlyEnrollments || Array(12).fill(0)).map((value, index) => (
                  <div
                    key={index}
                    className="flex-1 bg-gradient-to-t from-primary to-primary/50 rounded-t-lg transition-all duration-500 hover:from-secondary hover:to-secondary/50"
                    style={{ 
                      height: `${(value / 120) * 100}%`,
                      animationDelay: `${index * 50}ms`
                    }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                  <span key={m}>{m}</span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in-up" style={{ animationDelay: '500ms' }}>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: 'Add New Course', href: '/admin/courses', color: 'bg-primary' },
                { label: 'Upload to Gallery', href: '/admin/gallery', color: 'bg-secondary' },
                { label: 'View Reports', href: '/admin/settings', color: 'bg-accent' },
              ].map((action, index) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-muted/50 transition-all duration-300 group"
                >
                  <div className={`h-12 w-12 ${action.color} rounded-xl flex items-center justify-center text-primary-foreground`}>
                    <ArrowUpRight className="h-5 w-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                  <span className="font-medium text-foreground">{action.label}</span>
                </a>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;