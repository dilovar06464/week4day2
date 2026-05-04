import React from 'react'
import { useTranslation } from 'react-i18next'

export default function Fotter() {
  const { t } = useTranslation();

  return (
     <footer className="bg-[#1a1b22] text-white py-8 px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Основной контент футера */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-12">
          
          {/* Логотип и описание */}
          <div className="max-w-xs">
            <h1 className="text-3xl font-bold tracking-[0.2em] mb-4">{t('logo')}</h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              {t('marketplaceDescription')}
            </p>
          </div>

          {/* Ссылки покупателю */}
          <div className="flex flex-col gap-4">
            <span className="text-gray-500 text-xs uppercase tracking-wider">{t('forBuyer')}</span>
            <div className="flex gap-8">
              <a href="#" className="text-sm font-bold hover:text-emerald-500 transition-colors uppercase">
                {t('supportService')}
              </a>
              <a href="#" className="text-sm font-bold hover:text-emerald-500 transition-colors uppercase">
                {t('becomeSellerFooter')}
              </a>
            </div>
          </div>

          {/* Социальные сети */}
          <div className="flex flex-col gap-4">
            <span className="text-gray-500 text-xs uppercase tracking-wider">{t('followUs')}</span>
            <div className="flex gap-3">
              {/* Facebook */}
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1a1b22] hover:bg-emerald-500 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              {/* Instagram */}
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1a1b22] hover:bg-emerald-500 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849s-.011 3.585-.069 4.85c-.149 3.248-1.687 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.849-.07c-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849s.012-3.584.07-4.849c.149-3.249 1.702-4.77 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072s3.667-.014 4.947-.072c4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              {/* YouTube */}
              <a href="#" className="w-8 h-8 flex items-center justify-center bg-white rounded-full text-[#1a1b22] hover:bg-emerald-500 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
            </div>
          </div>
        </div>

        {/* Копирайт */}
        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-500 text-xs">
            {t('copyright')}
          </p>
        </div>

      </div>
    </footer>
  )
}
