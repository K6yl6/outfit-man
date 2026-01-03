
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#0f380f] flex items-center justify-center p-0 md:p-6 font-mono">
      {/* Retro Terminal Container */}
      <div className="w-full max-w-[500px] h-[100vh] md:h-[800px] bg-[#9bbc0f] border-[12px] border-[#306230] shadow-[0_0_20px_rgba(48,98,48,0.5)] flex flex-col overflow-hidden relative">
        
        {/* CRT Scanline Effect Overlay */}
        <div className="absolute inset-0 pointer-events-none z-50 opacity-[0.03]"
             style={{ backgroundImage: 'linear-gradient(rgba(15, 56, 15, 1) 50%, transparent 50%)', backgroundSize: '100% 4px' }}>
        </div>

        {/* Top Header */}
        <div className="bg-[#306230] text-[#9bbc0f] p-2 flex justify-between items-center border-b-4 border-[#0f380f]">
          <span className="text-xs font-bold tracking-tighter">OUTFIT_MAN_OS_V1.0</span>
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#9bbc0f] rounded-full"></div>
            <div className="w-2 h-2 bg-[#9bbc0f] rounded-full opacity-50"></div>
          </div>
        </div>

        {/* Main Interface Area */}
        <div className="flex-1 overflow-hidden flex flex-col text-[#0f380f] bg-[#8bac0f]">
          {children}
        </div>

        {/* Bottom Status Bar */}
        <div className="bg-[#306230] text-[#9bbc0f] p-1 text-[10px] flex justify-between uppercase">
          <span>SYSTEM: ONLINE</span>
          <span>CAMPUS_MODE_ACTIVE</span>
        </div>
      </div>
    </div>
  );
};

export default Layout;
