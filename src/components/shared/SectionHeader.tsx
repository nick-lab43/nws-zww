import { ScrollReveal } from './ScrollReveal';

interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: 'left' | 'center';
  maxWidth?: string;
}

export default function SectionHeader({
  eyebrow,
  heading,
  description,
  align = 'center',
  maxWidth = '720px',
}: SectionHeaderProps) {
  return (
    <ScrollReveal className={`mb-16 ${align === 'center' ? 'text-center' : 'text-left'}`}>
      {eyebrow && (
        <div className={`eyebrow-nws ${align === 'center' ? 'justify-center' : 'justify-start'}`}>
          <span className="w-2 h-2 rounded-full bg-[#00C26E]" />
          {eyebrow}
        </div>
      )}
      <h2
        className="heading-nws text-3xl md:text-4xl lg:text-[44px]"
        style={{ maxWidth: align === 'center' ? maxWidth : '640px', margin: align === 'center' ? '0 auto 16px' : '0 0 16px' }}
      >
        {heading}
      </h2>
      {description && (
        <p
          className="text-secondary-nws text-lg"
          style={{ maxWidth: align === 'center' ? maxWidth : '560px', margin: align === 'center' ? '0 auto' : '0' }}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
