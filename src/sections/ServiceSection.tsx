import React from 'react';
import { CheckCircle, ShieldCheck, Settings } from 'lucide-react';

export const ServiceSection = () => {
  return (
    <section id="services" className="py-20 md:py-32 px-4 bg-background-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">핵심 서비스</h2>
          <p className="text-text-muted text-lg">고객이 얻는 구체적인 이점을 중심으로 한 차별화된 서비스를 제공합니다</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center mb-6 text-accent-blue">
              <CheckCircle size={32} />
            </div>
            <h3 className="text-xl font-bold text-text-main mb-4 break-keep">검증된 우수인력 즉시 생산성 향상 보장</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              베트남 국영기업 SONA의 체계적인 기술교육과정을 이수한 숙련 기술자만을 선별 공급합니다. 용접, 기계, 건축 등 전문 분야별 인증교육을 완료한 인력으로 현장 투입 즉시 높은 생산성을 실현할 수 있습니다.
            </p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-6 text-accent-green">
              <ShieldCheck size={32} />
            </div>
            <h3 className="text-xl font-bold text-text-main mb-4 break-keep">불법체류 Zero 시스템으로 법적 리스크 차단</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              현지 지자체와의 MOU 체결을 통한 다중 방지책으로 근로자 이탈률 0% 목표를 달성합니다. 가족보증제, 현지 법률 처벌 시스템 등 체계적인 관리로 기업의 법적 부담과 관리 비용을 최소화합니다.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:shadow-md transition-shadow">
            <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mb-6 text-accent-orange">
              <Settings size={32} />
            </div>
            <h3 className="text-xl font-bold text-text-main mb-4 break-keep">원스톱 사후관리로 운영 효율성 극대화</h3>
            <p className="text-text-muted text-sm leading-relaxed">
              입국부터 정착까지 전 과정을 체계적으로 관리하며, 전용 고충상담센터 운영으로 근로자와 기업 간 원활한 소통을 지원합니다. 한국어 교육, 생활 적응 프로그램까지 포함된 통합 서비스입니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
