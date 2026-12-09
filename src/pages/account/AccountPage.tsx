import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Car,
  ChevronRight,
  FileText,
  HelpCircle,
  LogOut,
  MapPin,
  Newspaper,
  Package,
  Phone,
  Plus,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useAuthStore } from '../../store/useAuthStore';
import { PrimaryButton, SecondaryButton } from '../../components/common/Buttons';

export const AccountPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <MainLayout title="Account & More">
      <div className="space-y-5 px-3.5 pt-3">
        {/* Profile / Sign In Card */}
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
          {isAuthenticated && user ? (
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C9232D]/10 text-[#C9232D]">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-base font-bold text-[#202124]">
                    {user.firstName} {user.lastName}
                  </p>
                  <p className="text-xs text-[#707070]">{user.email}</p>
                  <span className="mt-1 inline-block rounded bg-[#F8F8F8] px-1.5 py-0.5 text-[10px] font-semibold text-[#707070]">
                    Demo Session
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={logout}
                aria-label="Sign out"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7E7E7] text-[#707070] hover:text-[#C9232D]"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div>
              <h2 className="text-base font-bold text-[#202124]">
                Kirban Performance Account
              </h2>
              <p className="mt-1 text-xs text-[#707070]">
                Sign in to manage saved addresses, view demonstration orders, or create an account.
              </p>
              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                <PrimaryButton size="sm" onClick={() => navigate('/login')}>
                  Sign In
                </PrimaryButton>
                <SecondaryButton size="sm" onClick={() => navigate('/register')}>
                  Register
                </SecondaryButton>
              </div>
            </div>
          )}
        </div>

        {/* Account Management */}
        <section className="rounded-2xl border border-[#E7E7E7] bg-white divide-y divide-[#E7E7E7]">
          {[
            { label: 'My Profile', to: '/profile', icon: User },
            { label: 'Saved Addresses', to: '/addresses', icon: MapPin },
            { label: 'Order History & Tracking', to: '/orders', icon: Package },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#202124] hover:bg-[#F8F8F8]"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-[#C9232D]" />
                  {item.label}
                </span>
                <ChevronRight className="h-4 w-4 text-[#707070]" />
              </Link>
            );
          })}
        </section>

        {/* Kirban Community & Resources */}
        <section>
          <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-[#707070]">
            Resources & Marketplace
          </p>
          <div className="rounded-2xl border border-[#E7E7E7] bg-white divide-y divide-[#E7E7E7]">
            {[
              { label: 'Cars for Sale', to: '/cars-for-sale', icon: Car },
              { label: 'Classified Ads', to: '/classifieds', icon: FileText },
              { label: 'Catalogs & Tech Resources', to: '/resources', icon: BookOpen },
              { label: 'Kirban Inner Circle', to: '/articles', icon: Newspaper },
              { label: 'Dealer Locator', to: '/dealer-locator', icon: MapPin },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#202124] hover:bg-[#F8F8F8]"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-[#707070]" />
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#707070]" />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Support & Company */}
        <section>
          <p className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-[#707070]">
            Support & Company
          </p>
          <div className="rounded-2xl border border-[#E7E7E7] bg-white divide-y divide-[#E7E7E7]">
            {[
              { label: 'Customer Service & Policies', to: '/support', icon: ShieldCheck },
              { label: 'About Kirban Performance', to: '/about', icon: User },
              { label: 'Contact Us (215-766-1611)', to: '/contact', icon: Phone },
              { label: 'Frequently Asked Questions', to: '/faq', icon: HelpCircle },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#202124] hover:bg-[#F8F8F8]"
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-[#707070]" />
                    {item.label}
                  </span>
                  <ChevronRight className="h-4 w-4 text-[#707070]" />
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const loginDemo = useAuthStore((s) => s.loginDemo);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email and password (min 4 chars).');
      return;
    }
    loginDemo(email);
    navigate('/account');
  };

  return (
    <MainLayout title="Sign In" showBack hideBottomNav>
      <div className="px-4 pt-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E7E7E7] bg-white p-5 space-y-4"
        >
          <div>
            <h1 className="text-lg font-extrabold text-[#202124]">
              Welcome Back
            </h1>
            <p className="mt-1 text-xs text-[#707070]">
              Demo authentication interface — live account login requires backend integration.
            </p>
          </div>
          {error && (
            <p className="rounded-xl bg-[#C9232D]/10 px-3 py-2 text-xs font-medium text-[#C9232D]">
              {error}
            </p>
          )}
          <div>
            <label className="mb-1 block text-xs font-semibold">Email *</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold">Password *</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
            />
          </div>
          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-xs font-semibold text-[#C9232D]"
            >
              Forgot Password?
            </Link>
          </div>
          <PrimaryButton fullWidth type="submit">
            Sign In (Demo)
          </PrimaryButton>
          <p className="text-center text-xs text-[#707070]">
            New to Kirban Performance?{' '}
            <Link to="/register" className="font-semibold text-[#C9232D]">
              Register
            </Link>
          </p>
        </form>
      </div>
    </MainLayout>
  );
};

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const registerDemo = useAuthStore((s) => s.registerDemo);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email.includes('@')) {
      setError('Please complete all required fields.');
      return;
    }
    registerDemo({ firstName, lastName, email, phone });
    navigate('/account');
  };

  return (
    <MainLayout title="Create Account" showBack hideBottomNav>
      <div className="px-4 pt-6">
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#E7E7E7] bg-white p-5 space-y-3.5"
        >
          <h1 className="text-lg font-extrabold text-[#202124]">
            Register Account
          </h1>
          <p className="text-xs text-[#707070]">
            Creates a local demonstration profile.
          </p>
          {error && (
            <p className="rounded-xl bg-[#C9232D]/10 px-3 py-2 text-xs text-[#C9232D]">
              {error}
            </p>
          )}
          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name *"
              className="h-11 rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
            />
            <input
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name *"
              className="h-11 rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
            />
          </div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address *"
            className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
          />
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number"
            className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
          />
          <PrimaryButton fullWidth type="submit">
            Create Demo Account
          </PrimaryButton>
        </form>
      </div>
    </MainLayout>
  );
};

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <MainLayout title="Reset Password" showBack hideBottomNav>
      <div className="px-4 pt-6">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-5 space-y-4">
          <h1 className="text-lg font-extrabold text-[#202124]">
            Forgot Password
          </h1>
          {sent ? (
            <p className="rounded-xl bg-[#27834A]/10 p-3 text-xs text-[#27834A]">
              Demo reset flow triggered for <strong>{email}</strong>. Live email reset requires backend integration.
            </p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes('@')) setSent(true);
              }}
              className="space-y-3"
            >
              <p className="text-xs text-[#707070]">
                Enter your account email to request a password reset.
              </p>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
              />
              <PrimaryButton fullWidth type="submit">
                Send Reset Link
              </PrimaryButton>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export const ProfilePage: React.FC = () => {
  const { user, updateProfile } = useAuthStore();
  const [firstName, setFirstName] = useState(user?.firstName ?? '');
  const [lastName, setLastName] = useState(user?.lastName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [saved, setSaved] = useState(false);

  return (
    <MainLayout title="My Profile" showBack>
      <div className="px-3.5 pt-4">
        {!user ? (
          <div className="rounded-2xl border border-[#E7E7E7] bg-white p-5 text-center">
            <p className="text-sm font-semibold text-[#202124]">
              Sign in to view and edit your profile.
            </p>
            <Link
              to="/login"
              className="mt-3 inline-block text-xs font-bold text-[#C9232D]"
            >
              Go to Sign In
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateProfile({ firstName, lastName, phone });
              setSaved(true);
              setTimeout(() => setSaved(false), 1500);
            }}
            className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3"
          >
            <div>
              <label className="mb-1 block text-xs font-semibold">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Phone</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm"
              />
            </div>
            <PrimaryButton fullWidth type="submit">
              {saved ? 'Saved!' : 'Save Changes'}
            </PrimaryButton>
          </form>
        )}
      </div>
    </MainLayout>
  );
};

export const AddressesPage: React.FC = () => {
  const { addresses, addAddress, removeAddress } = useAuthStore();
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('Garage');
  const [fullName, setFullName] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !street || !city) return;
    addAddress({
      label,
      fullName,
      street,
      city,
      state,
      zip,
      country: 'United States',
      phone: '',
    });
    setAdding(false);
    setFullName('');
    setStreet('');
    setCity('');
    setState('');
    setZip('');
  };

  return (
    <MainLayout title="Saved Addresses" showBack>
      <div className="space-y-3 px-3.5 pt-3">
        <div className="flex justify-end">
          <SecondaryButton size="sm" onClick={() => setAdding(!adding)}>
            <Plus className="h-4 w-4" />
            {adding ? 'Cancel' : 'Add Address'}
          </SecondaryButton>
        </div>

        {adding && (
          <form
            onSubmit={handleAdd}
            className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-2.5"
          >
            <input
              placeholder="Label (e.g. Home, Shop)"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm"
            />
            <input
              placeholder="Full Name *"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm"
            />
            <input
              placeholder="Street Address *"
              required
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="h-10 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                placeholder="City *"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-10 rounded-xl border border-[#E7E7E7] px-3 text-sm"
              />
              <input
                placeholder="State"
                value={state}
                onChange={(e) => setState(e.target.value)}
                className="h-10 rounded-xl border border-[#E7E7E7] px-3 text-sm"
              />
              <input
                placeholder="ZIP"
                value={zip}
                onChange={(e) => setZip(e.target.value)}
                className="h-10 rounded-xl border border-[#E7E7E7] px-3 text-sm"
              />
            </div>
            <PrimaryButton fullWidth size="sm" type="submit">
              Save Address
            </PrimaryButton>
          </form>
        )}

        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="flex items-start justify-between rounded-2xl border border-[#E7E7E7] bg-white p-4"
          >
            <div className="text-xs">
              <p className="font-bold text-[#202124]">{addr.label}</p>
              <p className="mt-1 text-[#202124]">{addr.fullName}</p>
              <p className="text-[#707070]">
                {addr.street}, {addr.city}, {addr.state} {addr.zip}
              </p>
            </div>
            <button
              type="button"
              onClick={() => removeAddress(addr.id)}
              aria-label="Remove address"
              className="text-[#707070] hover:text-[#C9232D]"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </MainLayout>
  );
};
