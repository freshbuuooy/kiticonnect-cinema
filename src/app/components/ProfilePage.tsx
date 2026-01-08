import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Mail, Phone, MapPin, Settings, History } from 'lucide-react';
import { useAuth } from '../auth';

export function ProfilePage() {
  const navigate = useNavigate();
  const auth = useAuth();

  const handleAuthButton = () => {
    if (auth.isAuthenticated) auth.logout();
    else navigate('/login', { state: { redirect: '/profile' } });
  };

  const displayName = auth.user?.name ?? 'Guest';

  return (
    <div className="min-h-screen bg-[var(--porcelain)]">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-[var(--charcoal)] text-white p-4">
        <div className="flex items-center gap-4 max-w-md mx-auto">
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-[var(--teal-dark)] rounded-full transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <h1>Profile</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4">
        {/* Profile Header */}
        <div className="bg-white rounded-lg p-6 mb-4 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-[var(--teal-dark)] to-[var(--periwinkle)] rounded-full mx-auto mb-4 flex items-center justify-center">
            <User size={48} className="text-white" />
          </div>
          <h2 className="text-[var(--charcoal)] mb-1">{displayName}</h2>
          <p className="text-sm text-gray-600">Movie Enthusiast</p>
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <h3 className="text-[var(--charcoal)] mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-[var(--porcelain)] rounded-lg">
              <Mail size={20} className="text-[var(--teal-dark)]" />
              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="text-sm">john.doe@example.com</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-[var(--porcelain)] rounded-lg">
              <Phone size={20} className="text-[var(--teal-dark)]" />
              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="text-sm">+1 (555) 123-4567</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-[var(--porcelain)] rounded-lg">
              <MapPin size={20} className="text-[var(--teal-dark)]" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm">New York, NY</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-4 mb-4">
          <h3 className="text-[var(--charcoal)] mb-4">Quick Actions</h3>
          
          <button className="w-full flex items-center gap-3 p-3 bg-[var(--porcelain)] rounded-lg mb-2 hover:bg-[var(--teal-light)] transition-colors">
            <History size={20} className="text-[var(--teal-dark)]" />
            <span>Booking History</span>
          </button>

          <button className="w-full flex items-center gap-3 p-3 bg-[var(--porcelain)] rounded-lg hover:bg-[var(--teal-light)] transition-colors">
            <Settings size={20} className="text-[var(--teal-dark)]" />
            <span>Settings</span>
          </button>
        </div>

        {/* Logout Button */}
          <button onClick={handleAuthButton} className="w-full py-3 bg-[var(--charcoal)] text-white rounded-lg hover:bg-[var(--teal-dark)] transition-colors">
            {auth.isAuthenticated ? 'Sign Out' : 'Sign In / Create Account'}
          </button>
      </div>
    </div>
  );
}
