import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Car,
  ChevronRight,
  Compass,
  FileText,
  HelpCircle,
  Info,
  MapPin,
  Newspaper,
  Phone,
  ShieldCheck,
  Tag,
  X,
} from 'lucide-react';
import { useVehicleStore } from '../../store/useVehicleStore';
import { COMPANY_INFO } from '../../data/company';

interface SideMenuProps {
  open: boolean;
  onClose: () => void;
}

const MENU_GROUPS = [
  {
    title: 'Parts & Discovery',
    items: [
      { label: 'Shop All Categories', to: '/shop/categories', icon: Tag },
      { label: 'Vehicle Finder', to: '/vehicle-finder', icon: Compass },
      { label: 'Cars for Sale', to: '/cars-for-sale', icon: Car },
      { label: 'Classified Ads', to: '/classifieds', icon: FileText },
    ],
  },
  {
    title: 'Editorial & Resources',
    items: [
      { label: 'Kirban Inner Circle', to: '/articles', icon: Newspaper },
      { label: 'Catalogs & Tech Resources', to: '/resources', icon: BookOpen },
      { label: 'Dealer Locator', to: '/dealer-locator', icon: MapPin },
    ],
  },
  {
    title: 'Company & Support',
    items: [
      { label: 'About Kirban Performance', to: '/about', icon: Info },
      { label: 'Customer Service', to: '/support', icon: ShieldCheck },
      { label: 'Contact Us', to: '/contact', icon: Phone },
      { label: 'FAQ', to: '/faq', icon: HelpCircle },
    ],
  },
];

export const SideMenu: React.FC<SideMenuProps> = ({ open, onClose }) => {
  const selectedVehicle = useVehicleStore((s) => s.selectedVehicle);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-[85%] max-w-xs flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E7E7E7] px-4 py-3.5">
          <img
            src="/assets/logo/kirban-logo-mobile.png"
            alt="Kirban Performance"
            className="h-8 w-auto object-contain"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-[#707070] hover:bg-[#F8F8F8]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4">
          <Link
            to="/vehicle-finder"
            onClick={onClose}
            className="mb-5 flex items-center justify-between rounded-2xl border border-[#E7E7E7] bg-[#F8F8F8] p-3"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#707070]">
                Active Vehicle
              </p>
              <p className="mt-0.5 text-sm font-semibold text-[#202124]">
                {selectedVehicle
                  ? `${selectedVehicle.year} ${selectedVehicle.makeName} ${selectedVehicle.modelName}`
                  : 'Select Your Vehicle'}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-[#C9232D]" />
          </Link>

          <div className="space-y-5">
            {MENU_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-wider text-[#707070]">
                  {group.title}
                </p>
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl px-2.5 py-2.5 text-sm font-medium text-[#202124] hover:bg-[#F8F8F8]"
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4 text-[#707070]" />
                          {item.label}
                        </span>
                        <ChevronRight className="h-4 w-4 text-[#707070]/60" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[#E7E7E7] bg-[#F8F8F8] px-4 py-3 text-xs text-[#707070]">
          <p className="font-semibold text-[#202124]">{COMPANY_INFO.phone}</p>
          <p className="mt-0.5">{COMPANY_INFO.hours}</p>
        </div>
      </aside>
    </div>
  );
};
