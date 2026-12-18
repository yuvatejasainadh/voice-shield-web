import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-[#F7F9FC] text-[#13233A]">
      <Navbar />
      <main className="flex-1 flex flex-col min-w-0">{children}</main>
      <Footer />
    </div>
  );
}
