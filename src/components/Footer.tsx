import React from 'react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
        <div className="w-full md:w-1/3">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-xs">
              로고
            </div>
            <span className="font-bold text-xl tracking-tight text-text-main">
              (주)한국산업인력개발
            </span>
          </div>
          <p className="text-text-muted text-sm leading-relaxed mb-4">
            검증된 해외 우수인력 공급을 통해<br/>대한민국 산업발전에 기여합니다.
          </p>
          <div className="text-sm text-text-muted flex gap-4">
            <span>설립: 2023년</span>
            <span>자본금: 3억원</span>
          </div>
        </div>
        
        <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-text-main mb-4">주요 서비스</h4>
            <ul className="space-y-2 text-text-muted">
              <li>해외 우수 근로자 공급</li>
              <li>경남광역형 비자사업</li>
              <li>해외근로자 교육사업</li>
              <li>국내대학 유학생 유치</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-text-main mb-4">파트너 국가</h4>
            <ul className="space-y-2 text-text-muted">
              <li>베트남 (SONA)</li>
              <li>캄보디아</li>
              <li>몽골</li>
              <li>기타 8개국</li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-bold text-text-main mb-4">연락처</h4>
            <ul className="space-y-2 text-text-muted">
              <li>경남 창원시 성산구 창이대로 689번길 19, 1층</li>
              <li>Tel: 055-264-7389</li>
              <li>Email: tajan1024@naver.com</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-gray-100 text-center text-sm text-text-muted">
        &copy; {new Date().getFullYear()} (주)한국산업인력개발. All rights reserved.
      </div>
    </footer>
  );
};
