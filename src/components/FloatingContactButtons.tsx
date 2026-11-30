import { Phone } from 'lucide-react';
import { CONTACT_INFO } from '../data/securityData';

export default function FloatingContactButtons() {
  const whatsappMessage = encodeURIComponent(
    'Hello VARAHI SECURITY SERVICES, I would like to inquire about your security services.'
  );
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-center gap-3 animate-hero-item [animation-delay:350ms]"
    >
      {/* WhatsApp Icon Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#25D366] hover:bg-[#1EB858] text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-105 transition-all duration-200 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102FAD]"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-6 h-6 sm:w-[26px] sm:h-[26px]"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.352.616 4.648 1.787 6.671L2.667 29.333l6.832-1.792A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.002 2.667Zm0 24.448a11.06 11.06 0 0 1-5.643-1.547l-.405-.24-4.053 1.064 1.083-3.952-.264-.42a11.06 11.06 0 0 1-1.696-5.9c0-6.115 4.976-11.091 11.093-11.091 2.963 0 5.747 1.155 7.843 3.251a11.02 11.02 0 0 1 3.248 7.84c0 6.117-4.976 11.095-11.096 11.095Zm6.085-8.309c-.333-.168-1.973-.973-2.277-1.085-.307-.112-.528-.168-.752.168-.224.333-.864 1.085-1.059 1.309-.195.224-.389.251-.723.083-.333-.168-1.408-.517-2.683-1.653-.992-.885-1.661-1.979-1.856-2.312-.195-.333-.021-.515.147-.683.152-.149.333-.389.501-.584.168-.195.224-.333.333-.557.112-.224.056-.419-.027-.587-.083-.168-.752-1.811-1.029-2.48-.272-.651-.547-.563-.752-.573l-.64-.011c-.224 0-.587.083-.893.419-.307.333-1.171 1.144-1.171 2.792 0 1.648 1.2 3.24 1.365 3.464.168.224 2.36 3.603 5.717 5.053.797.344 1.421.55 1.907.704.803.256 1.533.219 2.109.133.643-.096 1.973-.808 2.253-1.589.277-.781.277-1.451.195-1.589-.083-.139-.307-.224-.64-.389Z" />
        </svg>
      </a>

      {/* Phone Call Icon Button */}
      <a
        href={CONTACT_INFO.phoneHref}
        aria-label={`Call ${CONTACT_INFO.phoneDisplay}`}
        title={`Call ${CONTACT_INFO.phoneDisplay}`}
        className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full bg-[#102FAD] hover:bg-[#F00000] text-white border border-white/20 shadow-lg hover:shadow-xl hover:-translate-y-0.5 hover:scale-105 transition-all duration-200 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102FAD]"
      >
        <Phone className="w-5 h-5 sm:w-[22px] sm:h-[22px]" aria-hidden="true" />
      </a>
    </div>
  );
}
