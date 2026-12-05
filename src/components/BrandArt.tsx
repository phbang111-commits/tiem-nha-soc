import React from 'react';

export const BotanicalSprig: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 36 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 18C10 17 18 13 30 5"
      stroke="#89966A"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M12 15C10 10 13 6 18 7C17 12 15 14 12 15Z"
      fill="#89966A"
      fillOpacity="0.28"
      stroke="#89966A"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M20 11C23 14 27 14 29 10C25 8 22 9 20 11Z"
      fill="#89966A"
      fillOpacity="0.28"
      stroke="#89966A"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
    <path
      d="M23 9C22 5 25 2 29 3C28 7 26 8 23 9Z"
      fill="#89966A"
      fillOpacity="0.35"
      stroke="#89966A"
      strokeWidth="1.3"
      strokeLinejoin="round"
    />
  </svg>
);

export const MascotAvatar: React.FC<{ size?: 'sm' | 'md' | 'lg'; className?: string }> = ({
  size = 'md',
  className = '',
}) => {
  const sizeClass =
    size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-20 h-20' : 'w-12 h-12';

  return (
    <div
      className={`${sizeClass} rounded-full overflow-hidden border-2 border-caramel bg-cream shadow-sm shrink-0 ${className}`}
    >
      <img
        src="/images/mascot-soc.jpg"
        alt="Linh vật bé Sóc – Tiệm Nhà Sóc"
        className="w-full h-full object-cover"
      />
    </div>
  );
};
