import React from 'react';
import { Link } from 'react-router-dom';

export const LoginPage = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background-muted px-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
        <div className="p-8">
          <div className="flex justify-center mb-6">
             <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm">
                로고
             </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-text-main mb-2">관리자 로그인</h2>
          <p className="text-center text-text-muted mb-8 text-sm">사내 관리 시스템에 접근합니다</p>
          
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-text-main mb-2">아이디</label>
              <input 
                type="text" 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="아이디를 입력하세요"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-bold text-text-main">비밀번호</label>
                <a href="#" className="text-xs text-primary hover:underline">비밀번호 찾기</a>
              </div>
              <input 
                type="password" 
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="비밀번호를 입력하세요"
              />
            </div>
            
            <div className="flex items-center">
              <input type="checkbox" id="remember" className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary" />
              <label htmlFor="remember" className="ml-2 text-sm text-text-muted">로그인 유지</label>
            </div>
            
            <button 
              type="button" 
              className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-colors shadow-md hover:shadow-lg"
            >
              로그인
            </button>
          </form>
        </div>
        <div className="bg-gray-50 px-8 py-4 border-t border-gray-100 text-center">
          <p className="text-sm text-text-muted">
            메인 페이지로 돌아가시겠습니까? <Link to="/" className="text-primary font-bold hover:underline">홈으로 이동</Link>
          </p>
        </div>
      </div>
    </div>
  );
};
