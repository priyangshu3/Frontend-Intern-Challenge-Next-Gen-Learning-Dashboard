'use client';

import * as Lucide from 'lucide-react';

interface IconProps {
  name: string;
  className?: string;
}

// Custom map to safely resolve strings into React components dynamically
export function DynamicIcon({ name, className }: IconProps) {
  const IconComponent = (Lucide as any)[name];
  
  if (!IconComponent) {
    return <Lucide.HelpCircle className={className} />;
  }
  
  return <IconComponent className={className} />;
}