import React from 'react'
import car1 from '../assets/images/Rectangle 112.png'
import car2 from '../assets/images/Rectangle 112 (0).png'
import car3 from '../assets/images/Rectangle 112 (1).png'
import car4 from '../assets/images/Rectangle 112 (2).png'
import car5 from '../assets/images/Rectangle 112 (3).png'
import car6 from '../assets/images/Rectangle 112 (4).png'
import { useTranslation } from 'react-i18next'

export default function Home() {
  const { t } = useTranslation();

  return (
   <div>
     <div className="max-w-7xl mx-auto p-6 font-sans">
      
      {/* Хлебные крошки */}
      <nav className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <a href="#" className="hover:text-gray-600">{t('breadcrumbsHome')}</a>
        <span>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </span>
        <a href="#" className="hover:text-gray-600">{t('breadcrumbsSellers')}</a>
        <span>
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </span>
        <span className="text-gray-800">{t('otpLeasing')}</span>
      </nav>

      {/* Заголовок */}
      <h1 className="text-4xl font-bold text-gray-900 mb-8">
        {t('sellerOtpLeasing')}
      </h1>

      {/* Кнопки действий */}
      <div className="flex items-center gap-6">
        <button className="bg-[#00985f] hover:bg-[#007a4d] text-white text-xs font-bold py-3 px-8 rounded uppercase transition-colors">
          {t('writeToSeller')}
        </button>
        
        <a href="#" className="text-[#00985f] hover:text-[#007a4d] text-sm font-medium transition-colors">
          {t('aboutCompany')}
        </a>
      </div>

    </div>
    <div className="bg-gray-50 min-h-screen p-8 font-sans">
      <div className="max-w-7xl mx-auto flex gap-8">
        
        {/* Боковая панель фильтров */}
        <div className="w-64 flex-shrink-0">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
            <div className="space-y-6">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm font-medium">{t('priceEuro')}</span>
                <span className="text-gray-400">+</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm font-medium">{t('transportType')}</span>
                <span className="text-gray-400">+</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm font-medium">{t('manufacturer')}</span>
                <span className="text-gray-400">+</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm font-medium">{t('countryLocation')}</span>
                <span className="text-gray-400">+</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-sm font-medium">{t('gearboxDrive')}</span>
                <span className="text-gray-400">+</span>
              </div>
            </div>
            <button className="w-full mt-8 bg-[#00985f] text-white py-3 rounded font-bold text-xs uppercase tracking-wider">
              {t('apply')}
            </button>
          </div>
        </div>

        {/* Сетка товаров */}
        <div className="flex-1">
          <div className="grid grid-cols-2 gap-6">
            
            {/* Карточка 1 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <img src={car1} alt="Car" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 leading-tight h-10">
                  {t('vehicleTitle1')}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] text-gray-400 uppercase font-bold">
                  <span>{t('year1')}</span>
                  <span>{t('weight1')}</span>
                  <span>{t('price1')}</span>
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <div className="w-3 h-3 border border-emerald-500 rounded-full"></div>
                    {t('location1')}
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{t('priceEuroValue')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 2 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <img src={car2} alt="Bus" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 leading-tight h-10">
                  {t('vehicleTitle6')}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] text-gray-400 uppercase font-bold">
                  <span>{t('year6')}</span>
                  <span>{t('weight6')}</span>
                  <span>{t('price6')}</span>
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <div className="w-3 h-3 border border-emerald-500 rounded-full"></div>
                    <span dangerouslySetInnerHTML={{ __html: t('location3') }}></span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{t('priceEuroValue5')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 3 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <img src={car3} alt="Yellow Bus" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 leading-tight h-10">
                  {t('vehicleTitle7')}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] text-gray-400 uppercase font-bold">
                  <span>{t('year7')}</span>
                  <span>{t('weight7')}</span>
                  <span>{t('price7')}</span>
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <div className="w-3 h-3 border border-emerald-500 rounded-full"></div>
                    <span dangerouslySetInnerHTML={{ __html: t('location3') }}></span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{t('priceEuroValue6')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 4 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <img src={car4} alt="Mercedes Van" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 leading-tight h-10">
                  {t('vehicleTitle8')}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] text-gray-400 uppercase font-bold">
                  <span>{t('year8')}</span>
                  <span>{t('weight8')}</span>
                  <span>{t('price8')}</span>
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <div className="w-3 h-3 border border-emerald-500 rounded-full"></div>
                    <span dangerouslySetInnerHTML={{ __html: t('location3') }}></span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{t('priceEuroValue7')}</span>
                </div>
              </div>
            </div>


                  <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <img src={car5} alt="Yellow Bus" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 leading-tight h-10">
                  {t('vehicleTitle9')}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] text-gray-400 uppercase font-bold">
                  <span>{t('year9')}</span>
                  <span>{t('weight9')}</span>
                  <span>{t('price9')}</span>
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <div className="w-3 h-3 border border-emerald-500 rounded-full"></div>
                    <span dangerouslySetInnerHTML={{ __html: t('location3') }}></span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{t('priceEuroValue8')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 4 */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
              <img src={car6} alt="Mercedes Van" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-800 leading-tight h-10">
                  {t('vehicleTitle10')}
                </h3>
                <div className="flex gap-4 mt-3 text-[10px] text-gray-400 uppercase font-bold">
                  <span>{t('year10')}</span>
                  <span>{t('weight10')}</span>
                  <span>{t('price10')}</span>
                </div>
                <div className="mt-6 flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                    <div className="w-3 h-3 border border-emerald-500 rounded-full"></div>
                    <span dangerouslySetInnerHTML={{ __html: t('location3') }}></span>
                  </div>
                  <span className="text-2xl font-bold text-gray-900">{t('priceEuroValue9')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Кнопка "Загрузить еще" */}
          <div className="mt-12 flex justify-center">
            <button className="bg-[#00985f] text-white py-3 px-12 rounded font-bold text-xs uppercase tracking-widest hover:bg-[#007a4d] transition-colors">
              {t('loadMore')}
            </button>
          </div>
        </div>
        
      </div>
    </div>


    <div className="bg-white font-sans">
      {/* Секция: Текст о компании */}
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-gray-900 mb-10">{t('aboutCompany')}</h2>
        
        <div className="mb-10">
          <h3 className="text-lg font-bold text-gray-800 mb-4">{t('whoIsOtpLeasing')}</h3>
          <p className="w-[800px] text-gray-500 text-sm leading-relaxed">
            {t('otpLeasingDescription')}
          </p>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-4">{t('extraTextTitle')}</h3>
          <p className="w-[800px] text-gray-500 text-sm leading-relaxed">
            {t('extraTextDescription')}
          </p>
        </div>
      </div>

      {/* Секция: Карта и Контакты */}
      <div className="relative w-full h-[600px] bg-gray-100">
        {/* Заглушка карты (фоновое изображение) */}
        <div 
    
          className="absolute inset-0 bg-cover bg-center grayscale opacity-50"
          style={{ backgroundImage: "url('../src/assets/images/img.png')" }}
        ></div>
            
        {/* Карточка контактов */}
        <div className="relative max-w-7xl mx-auto h-full px-6 flex items-center">
          <div className="bg-white p-10 rounded shadow-xl w-full max-w-md">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">{t('contacts')}</h3>
            
            <div className="space-y-5 text-sm text-gray-700">
              {/* Адрес */}
              <div className="flex items-start gap-4">
                <span className="text-emerald-500 mt-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </span>
                <p dangerouslySetInnerHTML={{ __html: t('address') }}></p>
              </div>

              {/* Телефон */}
              <div className="flex items-center gap-4">
                <span className="text-emerald-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </span>
                <p>{t('phone')}</p>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <span className="text-emerald-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </span>
                <p>{t('email')}</p>
              </div>

              {/* Время работы Будни */}
              <div className="flex items-center gap-4">
                <span className="text-emerald-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </span>
                <p>{t('workHours')}</p>
              </div>

              {/* Время работы Выходные */}
              <div className="flex items-center gap-4">
                <span className="text-emerald-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </span>
                <p>{t('weekendHours')}</p>
              </div>
            </div>

            <button className="w-full mt-10 bg-[#00985f] hover:bg-[#007a4d] text-white py-3 rounded font-bold text-xs uppercase tracking-widest transition-colors">
              {t('writeToSeller')}
            </button>
          </div>
        </div>
      </div>
    </div>
   </div>
  )
}
