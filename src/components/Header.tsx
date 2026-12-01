import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type MainNavRoute = 'home' | 'directory' | 'badges' | 'resources';

interface HeaderProps {
  activeRoute: MainNavRoute | 'domain' | 'chapter';
  onNavigate: (route: MainNavRoute) => void;
  onContinue: () => void;
  hasStarted: boolean;
}

export function Header({
  activeRoute,
  onNavigate,
  onContinue,
  hasStarted,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: MainNavRoute; label: string }[] = [
    { id: 'home', label: 'Accueil' },
    { id: 'directory', label: 'Chapitres' },
    { id: 'badges', label: 'Mes badges' },
    { id: 'resources', label: 'Vivre-ensemble' },
  ];

  const handleNavClick = (id: MainNavRoute) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAFBF8]/95 backdrop-blur-sm border-b border-[#E5E8E0]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand wordmark (single line, clean) */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-xl font-extrabold tracking-tight text-[#18222F] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        >
          Plume CM2
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navigation principale"
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => {
            const isCurrent =
              activeRoute === item.id ||
              (item.id === 'home' &&
                (activeRoute === 'domain' || activeRoute === 'chapter'));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  isCurrent
                    ? 'text-[#18222F] border-[#65B32E]'
                    : 'text-[#526071] border-transparent hover:text-[#18222F] hover:border-[#CFD6C8]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContinue}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#18222F] rounded-xl hover:bg-[#2B3A4E] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            {hasStarted ? 'Reprendre' : 'Commencer'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#E2E6DC] text-[#18222F] bg-white cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Menu mobile"
          className="md:hidden border-t border-[#E5E8E0] bg-white px-4 py-3 space-y-1"
        >
          {navItems.map((item) => {
            const isCurrent = activeRoute === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  isCurrent
                    ? 'bg-[#F2F9EC] text-[#3D7316]'
                    : 'text-[#334155] hover:bg-[#F5F7F2]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onContinue();
              }}
              className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#18222F] cursor-pointer"
            >
              {hasStarted ? 'Reprendre mon parcours' : 'Commencer un chapitre'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
