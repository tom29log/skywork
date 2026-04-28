import React from 'react';
import { Award } from 'lucide-react';

export const PartnershipSection = () => {
  return (
    <section id="partners" className="py-20 md:py-32 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-text-main mb-16">검증된 실적 & 파트너십</h2>
        
        <div className="flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/2 space-y-8">
            <div className="flex items-start gap-4">
              <div className="mt-1 text-primary"><Award size={24} /></div>
              <div>
                <h4 className="text-lg font-bold text-text-main mb-1">경남광역형 비자사업 공식 파트너</h4>
                <p className="text-text-muted">(창원상공회의소 협력)</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 text-primary"><Award size={24} /></div>
              <div>
                <h4 className="text-lg font-bold text-text-main mb-1">대기업 전문기술인력 공급 실적</h4>
                <p className="text-text-muted">삼성중공업, 현대조선, 한화대우조선 등</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-1 text-primary"><Award size={24} /></div>
              <div>
                <h4 className="text-lg font-bold text-text-main mb-1">글로벌 네트워크 구축</h4>
                <p className="text-text-muted">베트남, 캄보디아, 몽골 등 11개국 공인기관 직접 협약</p>
              </div>
            </div>
          </div>
          
          <div className="w-full md:w-1/2">
             <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-gray-100">
                <img src="/partnership.png" alt="파트너십 체결" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
