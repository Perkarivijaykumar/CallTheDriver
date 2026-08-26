import { Icon } from '@/components/ui/Icon';
import { siteConfig } from '@/lib/site';

export function FloatingWhatsApp() {
  const whatsappNumber = siteConfig.phoneHref.replace(/[^\d]/g, '');
  const message = encodeURIComponent(
    'Hi CallTheDriver, I would like to book a driver.',
  );

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${siteConfig.name} on WhatsApp`}
      className="fixed bottom-24 right-4 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#128C7E] lg:bottom-6 lg:right-6"
    >
      <Icon name="whatsapp" className="h-9 w-9" />
    </a>
  );
}
