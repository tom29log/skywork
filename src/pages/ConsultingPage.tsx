import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, FileText, UserCheck, MessageSquare } from 'lucide-react';
import { Footer } from '../components/Footer';

export const ConsultingPage = () => {
  return (
    <div className="min-h-screen flex flex-col w-full font-sans bg-background-muted">
      {/* Header (Simplified) */}
      <header className="w-full flex items-center justify-between px-4 md:px-8 py-4 bg-white border-b border-gray-100">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xs">
            로고
          </div>
          <span className="font-bold text-xl tracking-tight text-text-main">
            (주)한국산업인력개발
          </span>
        </Link>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto py-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-bold text-text-main mb-4">맞춤형 무료 상담 신청</h1>
          <p className="text-text-muted text-lg">기업의 상황에 맞는 최적의 인력 공급 솔루션을 제안해 드립니다.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Information Section */}
          <div className="w-full lg:w-5/12 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-fit">
            <h2 className="text-2xl font-bold text-text-main mb-6">상담 제공 내역</h2>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="text-accent-blue"><UserCheck size={24} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1">맞춤 인력 매칭 컨설팅</h3>
                  <p className="text-sm text-text-muted leading-relaxed">필요 직무와 기술 수준에 맞는 최적의 해외 인력 매칭 방안을 제시합니다.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="text-accent-green"><FileText size={24} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1">비자 및 행정 절차 안내</h3>
                  <p className="text-sm text-text-muted leading-relaxed">E-7, E-9 등 복잡한 비자 발급 및 현지 도입 절차를 쉽게 설명해 드립니다.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="text-accent-orange"><MessageSquare size={24} /></div>
                <div>
                  <h3 className="font-bold text-text-main mb-1">사후 관리 시스템 소개</h3>
                  <p className="text-sm text-text-muted leading-relaxed">인력 도입 후 근로자 관리 및 사업장 적응 지원 프로그램 안내를 해드립니다.</p>
                </div>
              </li>
            </ul>
            
            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-sm text-text-muted mb-2">바로 통화를 원하시나요?</p>
              <p className="text-2xl font-bold text-primary">055-264-7389</p>
            </div>
          </div>

          {/* Form Section */}
          <div className="w-full lg:w-7/12 bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
            <h2 className="text-2xl font-bold text-text-main mb-6">상담 신청서 작성</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2">기업명 *</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="예: (주)한국산업" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2">담당자 성함 *</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="예: 홍길동 부장" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2">연락처 *</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="010-0000-0000" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-text-main mb-2">이메일 *</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="example@company.com" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-main mb-2">필요 인력 직무/분야</label>
                <select className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary bg-white transition-all">
                  <option>선택해주세요</option>
                  <option>조선/용접/도장</option>
                  <option>제조/조립</option>
                  <option>건설/토목</option>
                  <option>농축산업</option>
                  <option>기타 전문 인력</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-text-main mb-2">상담 문의 내용</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary transition-all" placeholder="궁금하신 점이나 구체적인 요구사항을 적어주세요."></textarea>
              </div>
              
              <div className="flex items-start">
                <input type="checkbox" id="privacy" className="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary" />
                <label htmlFor="privacy" className="ml-2 text-sm text-text-muted">
                  개인정보 수집 및 이용에 동의합니다. (필수)
                </label>
              </div>

              <button type="button" className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-all shadow-md hover:shadow-lg text-lg">
                상담 신청 완료
              </button>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};
