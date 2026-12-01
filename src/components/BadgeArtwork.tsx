import {
  BookOpen,
  Clock,
  Compass,
  Feather,
  HeartHandshake,
  Leaf,
  Milestone,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import type { BadgeInfo } from '../types/curriculum';

interface BadgeArtworkProps {
  icon: BadgeInfo['icon'];
  accentColor: string;
  unlocked: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BadgeArtwork({
  icon,
  accentColor,
  unlocked,
  size = 'md',
}: BadgeArtworkProps) {
  const dimensions = {
    sm: { box: 'w-11 h-11', iconSize: 18 },
    md: { box: 'w-14 h-14', iconSize: 24 },
    lg: { box: 'w-24 h-24', iconSize: 40 },
  }[size];

  const IconComponent = {
    shield: ShieldCheck,
    compass: Compass,
    feather: Feather,
    spark: Sparkles,
    book: BookOpen,
    heart: HeartHandshake,
    clock: Clock,
    star: Star,
    leaf: Leaf,
    bridge: Milestone,
  }[icon];

  return (
    <div
      className={`relative shrink-0 inline-flex items-center justify-center rounded-2xl transition-transform duration-200 ${dimensions.box}`}
      style={{
        backgroundColor: unlocked ? accentColor : '#EEF0EA',
        color: unlocked ? '#FFFFFF' : '#94A096',
        boxShadow: unlocked ? `0 8px 20px -8px ${accentColor}` : 'none',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        className="absolute inset-0 w-full h-full opacity-20"
        fill="none"
      >
        <circle
          cx="32"
          cy="32"
          r="26"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>
      <IconComponent size={dimensions.iconSize} strokeWidth={2.2} />
    </div>
  );
}
