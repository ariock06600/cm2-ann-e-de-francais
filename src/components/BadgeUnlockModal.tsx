import { Award, X } from 'lucide-react';
import type { BadgeInfo, DomainDefinition, MilestoneBadge } from '../types/curriculum';
import { BadgeArtwork } from './BadgeArtwork';

interface BadgeUnlockModalProps {
  open: boolean;
  chapterTitle: string;
  badge: BadgeInfo;
  domain: DomainDefinition;
  xpEarned: number;
  extraMilestones: MilestoneBadge[];
  onClose: () => void;
  onViewBadges: () => void;
}

const CONFETTI_PIECES = [
  { left: '12%', delay: '0s', color: '#65B32E' },
  { left: '26%', delay: '0.12s', color: '#17A2A8' },
  { left: '40%', delay: '0.05s', color: '#E59400' },
  { left: '54%', delay: '0.18s', color: '#DB327E' },
  { left: '68%', delay: '0.08s', color: '#E85D2C' },
  { left: '82%', delay: '0.15s', color: '#65B32E' },
];

export function BadgeUnlockModal({
  open,
  chapterTitle,
  badge,
  domain,
  xpEarned,
  extraMilestones,
  onClose,
  onViewBadges,
}: BadgeUnlockModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="badge-unlock-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#18222F]/55 backdrop-blur-xs"
    >
      <div className="animate-modal-pop relative w-full max-w-md rounded-3xl bg-white border border-[#E5E8E0] p-7 text-center overflow-hidden shadow-xl">
            {/* Confetti burst */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden">
              {CONFETTI_PIECES.map((piece, idx) => (
                <span
                  key={idx}
                  className="animate-confetti absolute top-2 w-2.5 h-2.5 rounded-sm"
                  style={{
                    left: piece.left,
                    backgroundColor: piece.color,
                    animationDelay: piece.delay,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre de récompense"
              className="absolute top-4 right-4 w-9 h-9 rounded-xl inline-flex items-center justify-center text-[#64748B] hover:bg-[#F3F5F0] hover:text-[#18222F] cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="flex justify-center mt-2 mb-5">
              <BadgeArtwork
                icon={badge.icon}
                accentColor={domain.theme.primary}
                unlocked={true}
                size="lg"
              />
            </div>

            <p
              className="text-xs font-bold tracking-wide"
              style={{ color: domain.theme.textAccent }}
            >
              Chapitre validé · +{xpEarned} XP
            </p>
            <h2
              id="badge-unlock-heading"
              className="font-display text-2xl font-extrabold text-[#18222F] mt-1"
            >
              Badge débloqué : {badge.title}
            </h2>
            <p className="text-sm text-[#475569] mt-2 leading-relaxed">
              Bravo ! Tu as réussi les 5 exercices du chapitre « {chapterTitle} ». {badge.subtitle}
            </p>

            {extraMilestones.length > 0 && (
              <div className="mt-4 rounded-2xl bg-[#FAFBF8] border border-[#E5E8E0] p-3.5 text-left">
                <p className="text-xs font-bold text-[#18222F] flex items-center gap-1.5">
                  <Award size={15} className="text-[#E59400]" />
                  Récompense bonus débloquée
                </p>
                <ul className="mt-1.5 space-y-1 text-xs text-[#475569]">
                  {extraMilestones.map((m) => (
                    <li key={m.id}>
                      <strong className="text-[#18222F]">{m.title}</strong> — {m.description}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onViewBadges}
                className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm text-white transition-transform active:scale-[0.98] cursor-pointer"
                style={{ backgroundColor: domain.theme.primary }}
              >
                Voir ma collection
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl font-semibold text-sm text-[#18222F] bg-[#F2F4EE] hover:bg-[#E7EAE2] transition-colors cursor-pointer"
              >
                Continuer
              </button>
            </div>
      </div>
    </div>
  );
}
