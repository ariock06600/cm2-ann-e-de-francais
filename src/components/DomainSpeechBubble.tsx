import type { DomainDefinition } from '../types/curriculum';

interface DomainSpeechBubbleProps {
  domain: DomainDefinition;
  size?: 'sm' | 'md' | 'lg';
}

export function DomainSpeechBubble({ domain, size = 'md' }: DomainSpeechBubbleProps) {
  const sizeClasses = {
    sm: 'px-4 py-1.5 text-base rounded-2xl',
    md: 'px-6 py-2.5 text-2xl rounded-[20px]',
    lg: 'px-7 py-3 text-3xl rounded-[24px]',
  }[size];

  const tailPosition =
    domain.bubbleTailSide === 'left' ? 'left-5' : 'right-6';

  return (
    <div className="relative inline-flex items-center">
      <div
        className={`font-display font-bold tracking-tight text-white shadow-sm ${sizeClasses}`}
        style={{ backgroundColor: domain.theme.primary }}
      >
        {domain.title}
      </div>
      <svg
        aria-hidden="true"
        width="18"
        height="12"
        viewBox="0 0 18 12"
        className={`absolute -bottom-2.5 ${tailPosition}`}
        fill="none"
      >
        <path
          d={
            domain.bubbleTailSide === 'left'
              ? 'M2 0H16C11 4 8 8 4 12C3 7 3 3 2 0Z'
              : 'M2 0H16C15 3 15 7 14 12C10 8 7 4 2 0Z'
          }
          fill={domain.theme.primary}
        />
      </svg>
    </div>
  );
}
