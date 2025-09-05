import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Button } from './ui/button';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Home,
  User,
  Briefcase,
  FileText,
  Brain,
  MessageCircle,
  TrendingUp,
  Settings,
  Building,
  PlusCircle,
  Search,
  Users,
  Mail,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  Briefcase as BriefcaseIcon
} from 'lucide-react';

interface NavItem {
  title: string;
  href: string;
  icon: any;
  role?: 'jobseeker' | 'employer' | 'both';
}

const jobSeekerNavItems: NavItem[] = [
  { title: 'Bosh sahifa', href: '/', icon: Home },
  { title: 'Profil va Portfolio', href: '/profil', icon: User },
  { title: 'Vakansiyalar', href: '/vakansiyalar', icon: Briefcase },
  { title: 'Mening arizalarim', href: '/arizalarim', icon: FileText },
  { title: 'Ko\'nikmalar va tahlil', href: '/konikmalar', icon: Brain },
  { title: 'Suhbatga tayyorgarlik', href: '/suhbat', icon: MessageCircle },
  { title: 'Rivojlanish reja', href: '/rivojlanish', icon: TrendingUp },
  { title: 'Sozlamalar', href: '/sozlamalar', icon: Settings },
];

const employerNavItems: NavItem[] = [
  { title: 'Bosh sahifa', href: '/', icon: Home },
  { title: 'Kompaniya profili', href: '/kompaniya', icon: Building },
  { title: 'Vakansiya yaratish', href: '/vakansiya-yaratish', icon: PlusCircle },
  { title: 'Nomzod qidiruvi', href: '/nomzod-qidiruvi', icon: Search },
  { title: 'Hiring jarayoni', href: '/hiring', icon: Users },
  { title: 'Xabarlar', href: '/xabarlar', icon: Mail },
  { title: 'Hisobotlar', href: '/hisobotlar', icon: BarChart3 },
  { title: 'Sozlamalar', href: '/sozlamalar', icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [userRole, setUserRole] = useState<'jobseeker' | 'employer'>('jobseeker');
  const location = useLocation();

  const navItems = userRole === 'jobseeker' ? jobSeekerNavItems : employerNavItems;

  const handleRoleChange = (role: 'jobseeker' | 'employer') => {
    setUserRole(role);
  };

  return (
    <div className={cn(
      "relative flex flex-col h-full bg-gradient-to-b from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 border-r border-border/40 backdrop-blur-sm",
      collapsed ? "w-16" : "w-64"
    )}>
      <div className="flex items-center justify-between p-4 border-b border-border/40">
        {!collapsed && (
          <h2 className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            HR Platform
          </h2>
        )}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setCollapsed(!collapsed)}
          className="h-8 w-8 hover:bg-white/20"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Role Switcher */}
      {!collapsed && (
        <div className="p-3 border-b border-border/40">
          <Select value={userRole} onValueChange={handleRoleChange}>
            <SelectTrigger className="w-full bg-white/60 backdrop-blur-sm border-white/20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="jobseeker">
                <div className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4" />
                  <span>Ish izlovchi</span>
                </div>
              </SelectItem>
              <SelectItem value="employer">
                <div className="flex items-center gap-2">
                  <BriefcaseIcon className="h-4 w-4" />
                  <span>Ish beruvchi</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {/* Role indicator for collapsed state */}
      {collapsed && (
        <div className="p-2 border-b border-border/40 flex justify-center">
          <Badge 
            variant="secondary" 
            className="w-8 h-8 rounded-full p-0 flex items-center justify-center bg-white/60"
            title={userRole === 'jobseeker' ? 'Ish izlovchi' : 'Ish beruvchi'}
          >
            {userRole === 'jobseeker' ? (
              <UserCheck className="h-4 w-4" />
            ) : (
              <BriefcaseIcon className="h-4 w-4" />
            )}
          </Badge>
        </div>
      )}

      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;

            return (
              <Link key={item.href} to={item.href}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  className={cn(
                    "w-full justify-start gap-3 h-11 transition-all duration-200",
                    collapsed && "px-2",
                    isActive && "bg-white/60 dark:bg-gray-700/60 shadow-sm border border-white/20",
                    !isActive && "hover:bg-white/30 dark:hover:bg-gray-700/30"
                  )}
                  title={collapsed ? item.title : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && (
                    <span className="text-sm font-medium truncate">{item.title}</span>
                  )}
                </Button>
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {/* Role info at bottom */}
      {!collapsed && (
        <div className="p-3 border-t border-border/40">
          <div className="text-xs text-muted-foreground text-center">
            {userRole === 'jobseeker' ? 'Ish izlovchi rejimi' : 'Ish beruvchi rejimi'}
          </div>
        </div>
      )}
    </div>
  );
}