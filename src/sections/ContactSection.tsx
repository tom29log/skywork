import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ContactSection = () => {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 bg-background-muted">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-16">연락처 정보</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-blue-50 flex items-center justify-center mb-6 text-accent-blue">
              <MapPin size={24} />
            </div>
            <h3 className="font-bold text-xl mb-4 text-text-main">본사 주소</h3>
            <p className="text-text-muted text-sm leading-relaxed">경상남도 창원시 성산구<br/>창이대로 689번길 19, 1층<br/>(사파동)</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mb-6 text-accent-green">
              <Phone size={24} />
            </div>
            <h3 className="font-bold text-xl mb-4 text-text-main">전화 문의</h3>
            <p className="text-text-muted text-sm leading-relaxed">대표전화: 055-264-7389<br/>팩스: 0504-462-1068<br/>상담시간: 09:00 - 18:00</p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center hover:shadow-md transition-shadow">
            <div className="w-14 h-14 rounded-full bg-orange-50 flex items-center justify-center mb-6 text-accent-orange">
              <Mail size={24} />
            </div>
            <h3 className="font-bold text-xl mb-4 text-text-main">이메일 문의</h3>
            <p className="text-text-muted text-sm leading-relaxed">tajan1024@naver.com<br/>24시간 이메일 접수 가능</p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-primary text-white rounded-3xl p-10 md:p-16 text-center shadow-xl">
          <h2 className="text-2xl md:text-4xl font-bold mb-6 break-keep">지금 바로 맞춤형 인력 솔루션 상담을 받아보세요</h2>
          <p className="text-blue-100 mb-10 max-w-2xl mx-auto text-lg break-keep">검증된 해외 우수인력으로 귀하의 사업 경쟁력을 높이세요. 전문 컨설턴트가 맞춤형 솔루션을 제안해드립니다.</p>
          <Link to="/consulting" target="_blank" rel="noopener noreferrer" className="inline-block px-10 py-5 bg-white text-primary font-bold rounded-xl hover:bg-gray-50 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1 text-lg">
            무료 상담 신청
          </Link>
        </div>
      </div>
    </section>
  );
};
