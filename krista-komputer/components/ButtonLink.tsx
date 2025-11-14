import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ButtonLinkProps {
  href: string;
  icon: LucideIcon;
  children: React.ReactNode;
  className?: string;
}

export default function ButtonLink({ 
  href, 
  icon: Icon, 
  children, 
  className = '' 
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-3 w-full max-w-md px-6 py-4 
        bg-white border-2 border-gray-800 rounded-full font-medium text-gray-800
        transition-all duration-200 hover:scale-105 hover:shadow-lg
        ${className}`}
    >
      <Icon className="w-5 h-5" />
      <span>{children}</span>
    </a>
  );
}