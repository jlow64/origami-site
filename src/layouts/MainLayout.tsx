import type { ReactNode } from 'react';
import { Navbar } from '@/components';

interface MainLayoutProps {
  children: ReactNode;
}

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className='flex min-h-screen flex-col'>
      <Navbar />
      {children}
    </div>
  );
};
