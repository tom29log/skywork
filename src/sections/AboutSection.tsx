import React from 'react';

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2">
          <div className="aspect-video rounded-2xl overflow-hidden shadow-lg border border-gray-100">
            <img src="/about-us.png" alt="회사 소개 미팅" className="w-full h-full object-cover" />
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-6 leading-tight">
            대한민국 산업발전을 이끄는 <br/> 신뢰받는 인력개발 파트너
          </h2>
          <div className="space-y-4 text-text-muted leading-relaxed">
            <p>
              (주)한국산업인력개발은 2023년 설립된 전문 인력공급 기업으로, 자본금 3억원의 안정적인 재무구조를 바탕으로 운영됩니다.
            </p>
            <p>
              베트남 재무부 산하 국영기업 SONA를 비롯해 캄보디아, 몽골 등 11개국의 공인 기관과 직접 협약을 체결하여 합법적이고 투명한 인력 공급 시스템을 구축했습니다.
            </p>
            <p>
              경남광역형 비자사업의 핵심 파트너로서 창원상공회의소와 긴밀히 협력하며, 지역 경제 발전에 기여하고 있습니다. 법무법인, 세무법인 등 전문 협력사와의 네트워크를 통해 완벽한 법적 지원 체계를 갖추고 있습니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
