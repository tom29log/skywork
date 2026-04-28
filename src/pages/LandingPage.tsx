import React from 'react';
import { Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AboutSection } from '../sections/AboutSection';
import { ServiceSection } from '../sections/ServiceSection';
import { PartnershipSection } from '../sections/PartnershipSection';
import { ContactSection } from '../sections/ContactSection';
import { Footer } from '../components/Footer';

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col w-full font-sans scroll-smooth">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full flex items-center justify-between px-4 md:px-8 py-4 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xs">
            로고
          </div>
          <span className="font-bold text-xl tracking-tight text-text-main">
            (주)한국산업인력개발
          </span>
        </div>
        
        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-text-muted hover:bg-gray-100 rounded-md">
          <Menu size={24} />
        </button>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-text-main hover:text-primary font-bold transition-colors">회사소개</a>
          <a href="#services" className="text-text-main hover:text-primary font-bold transition-colors">서비스</a>
          <a href="#partners" className="text-text-main hover:text-primary font-bold transition-colors">파트너십</a>
          <a href="#contact" className="text-text-main hover:text-primary font-bold transition-colors">연락처</a>
          
          <div className="h-6 w-px bg-gray-300 mx-2"></div>
          
          <Link to="/login" className="px-5 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-colors shadow-sm">
            로그인
          </Link>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="flex-1 w-full">
        <section 
          className="relative w-full py-32 md:py-56 px-4 flex flex-col items-center justify-center text-center bg-cover bg-center"
          style={{ backgroundImage: 'url(/hero-bg.png)' }}
        >
          {/* Readability Overlay - Dark overlay for better image visibility and white text contrast */}
          <div className="absolute inset-0 bg-black/50"></div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight break-keep drop-shadow-md">
              검증된 해외우수인력 공급 <br className="hidden sm:block" /> 
              <span className="text-blue-200">전문기업</span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-100 font-medium mb-12 max-w-3xl mx-auto leading-relaxed break-keep drop-shadow">
              베트남 국영기업 SONA와의 공식 파트너십을 통해 철저히 검증된 우수 인력을 공급합니다. 
              불법 브로커를 원천 차단하여 기업의 인력 수급 안정화와 비용 최적화를 동시에 실현합니다.
              삼성중공업, 현대조선 등 대기업이 신뢰하는 인력공급 파트너입니다.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/consulting" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-10 py-4 bg-primary text-white font-bold rounded-md hover:bg-primary-dark transition-all shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-center">
                무료 상담 신청
              </Link>
            </div>
          </div>
        </section>

        {/* Other Sections */}
        <AboutSection />
        <ServiceSection />
        <PartnershipSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};
