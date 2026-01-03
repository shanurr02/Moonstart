
import React from 'react';

interface WhatsAppButtonProps {
  number: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ number }) => {
  const handleClick = () => {
    // Uses the number prop instead of a hardcoded value
    window.open(`https://wa.me/${number}`, '_blank');
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 left-4 md:bottom-10 md:left-10 z-[99999] w-14 h-14 md:w-16 md:h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(37,211,102,0.5)] transition-all hover:scale-110 active:scale-90 border-2 border-white/20 animate-in fade-in slide-in-from-left-4 duration-500"
      aria-label="Chat on WhatsApp"
    >
      <svg className="w-8 h-8 md:w-9 md:h-9" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.445 0 .01 5.437.005 12.045c0 2.112.553 4.174 1.604 6.023L0 24l6.163-1.617a11.831 11.831 0 005.883 1.564h.005c6.604 0 12.039-5.437 12.044-12.045a11.813 11.813 0 00-3.483-8.423" />
      </svg>
    </button>
  );
};

export default WhatsAppButton;
