import React from 'react'
import img1 from '../assets/images/Rectangle 112.png'
import img2 from '../assets/images/Rectangle 112 (2).png'
import img3 from '../assets/images/Rectangle 112 (3).png'
import img4 from '../assets/images/Rectangle 112 (4).png'
import img5 from '../assets/images/Rectangle 112 (0).png'
import img6 from '../assets/images/Rectangle 112 (1).png'
import { useTranslation } from 'react-i18next'

export default function Contact() {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-10 font-sans text-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8">
        
        {/* Боковая панель фильтров */}
        <aside className="w-full md:w-64 flex-shrink-0 space-y-6">
          <div className="bg-white p-6 rounded shadow-sm border border-gray-100">
            {/* Цена */}
            <div className="mb-6">
              <h4 className="text-xs font-bold uppercase mb-4 flex justify-between">
                {t('price')} <span className="text-gray-300">−</span>
              </h4>
              <div className="flex gap-2 mb-4">
                <input type="text" placeholder="1 500" className="w-1/2 border p-2 text-sm rounded" />
                <input type="text" placeholder="54 300" className="w-1/2 border p-2 text-sm rounded" />
              </div>
              <div className="h-1 bg-emerald-500 rounded relative">
                <div className="absolute w-3 h-3 bg-white border-2 border-emerald-500 rounded-full -top-1 left-0"></div>
                <div className="absolute w-3 h-3 bg-white border-2 border-emerald-500 rounded-full -top-1 right-0"></div>
              </div>
            </div>

            {/* Тип транспорта */}
            <div className="mb-6 border-t pt-4">
              <h4 className="text-xs font-bold uppercase mb-4 flex justify-between">
                {t('transportType')} <span className="text-gray-300">+</span>
              </h4>
              <select className="w-full border p-2 text-sm rounded bg-gray-50 uppercase text-gray-400">
                <option>{t('allTypes')}</option>
              </select>
            </div>

            {/* Производитель */}
            <div className="mb-6 border-t pt-4">
              <h4 className="text-xs font-bold uppercase mb-4 flex justify-between">
                {t('manufacturer')} <span className="text-gray-300">−</span>
              </h4>
              <div className="space-y-2 text-sm">
                <label className="flex items-center gap-2"><input type="checkbox" className="accent-emerald-500" /> {t('mercedesBenz')}</label>
                <label className="flex items-center gap-2 font-bold"><input type="checkbox" checked className="accent-emerald-500" /> {t('opel')}</label>
                <label className="flex items-center gap-2"><input type="checkbox" className="accent-emerald-500" /> {t('setra')}</label>
                <label className="flex items-center gap-2"><input type="checkbox" className="accent-emerald-500" /> {t('renault')}</label>
                <label className="flex items-center gap-2"><input type="checkbox" className="accent-emerald-500" /> {t('nissan')}</label>
              </div>
            </div>

            <button className="w-full bg-[#00985f] text-white py-3 rounded font-bold text-xs uppercase tracking-widest hover:bg-emerald-700 transition-colors">
              {t('apply')}
            </button>
          </div>
        </aside>

        {/* Основная сетка товаров */}
        <main className="flex-1">
          {/* Теги сверху */}
          <div className="flex gap-2 mb-6">
            <span className="bg-emerald-50 text-emerald-600 px-3 py-1 rounded text-xs flex items-center gap-2">
              Opel <button className="font-bold">×</button>
            </span>
            <button className="text-xs font-bold uppercase underline text-gray-400">{t('clearAll')}</button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Карточка 1 */}
            <div className="bg-white rounded border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img src={img1} alt="Vehicle" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold h-10 mb-2 leading-tight">{t('vehicleTitle2')}</h3>
                <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                  <span>{t('year2')}</span> <span>{t('weight2')}</span> <span>{t('price2')}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-start gap-1">
                    <span className="w-3 h-3 mt-0.5 border border-emerald-500 rounded-full inline-block"></span>
                    <span>{t('location2')}</span>
                  </div>
                  <span className="text-2xl font-black">{t('priceEuroValue')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 2 */}
            <div className="bg-white rounded border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img src={img2} alt="Vehicle" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold h-10 mb-2 leading-tight">{t('vehicleTitle3')}</h3>
                <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                  <span>{t('year3')}</span> <span>{t('weight3')}</span> <span>{t('price3')}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-start gap-1">
                    <span className="w-3 h-3 mt-0.5 border border-emerald-500 rounded-full inline-block"></span>
                    <span>{t('location2')}</span>
                  </div>
                  <span className="text-2xl font-black">{t('priceEuroValue2')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 3 */}
            <div className="bg-white rounded border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img src={img5} alt="Vehicle" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold h-10 mb-2 leading-tight">{t('vehicleTitle4')}</h3>
                <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                  <span>{t('year4')}</span> <span>{t('weight4')}</span> <span>{t('price4')}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-start gap-1">
                    <span className="w-3 h-3 mt-0.5 border border-emerald-500 rounded-full inline-block"></span>
                    <span>{t('location2')}</span>
                  </div>
                  <span className="text-2xl font-black">{t('priceEuroValue3')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 4 */}
            <div className="bg-white rounded border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img src={img6} alt="Vehicle" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold h-10 mb-2 leading-tight">{t('vehicleTitle5')}</h3>
                <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                  <span>{t('year5')}</span> <span>{t('weight5')}</span> <span>{t('price5')}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-start gap-1">
                    <span className="w-3 h-3 mt-0.5 border border-emerald-500 rounded-full inline-block"></span>
                    <span>{t('location2')}</span>
                  </div>
                  <span className="text-2xl font-black">{t('priceEuroValue4')}</span>
                </div>
              </div>
            </div>


             <div className="bg-white rounded border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img src={img3} alt="Vehicle" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold h-10 mb-2 leading-tight">{t('contactVehicleTitle6')}</h3>
                <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                  <span>{t('contactYear6')}</span> <span>{t('contactWeight6')}</span> <span>{t('contactPrice6')}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-start gap-1">
                    <span className="w-3 h-3 mt-0.5 border border-emerald-500 rounded-full inline-block"></span>
                    <span dangerouslySetInnerHTML={{ __html: t('contactLocation6') }}></span>
                  </div>
                  <span className="text-2xl font-black">{t('contactPriceEuroValue6')}</span>
                </div>
              </div>
            </div>

            {/* Карточка 4 */}
            <div className="bg-white rounded border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
              <img src={img4} alt="Vehicle" className="w-full h-48 object-cover" />
              <div className="p-5">
                <h3 className="text-sm font-bold h-10 mb-2 leading-tight">{t('contactVehicleTitle7')}</h3>
                <div className="flex gap-4 text-[10px] text-gray-400 font-bold uppercase mb-6">
                  <span>{t('contactYear7')}</span> <span>{t('contactWeight7')}</span> <span>{t('contactPrice7')}</span>
                </div>
                <div className="flex justify-between items-end">
                  <div className="text-[10px] text-emerald-500 flex items-start gap-1">
                    <span className="w-3 h-3 mt-0.5 border border-emerald-500 rounded-full inline-block"></span>
                    <span dangerouslySetInnerHTML={{ __html: t('contactLocation7') }}></span>
                  </div>
                  <span className="text-2xl font-black">{t('contactPriceEuroValue7')}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Кнопка внизу */}
          <div className="mt-10 flex justify-center">
            <button className="bg-[#00985f] text-white py-4 px-16 rounded font-bold text-xs uppercase tracking-widest hover:bg-emerald-700 transition-colors">
              {t('loadMore')}
            </button>
          </div>
        </main>

      </div>
    </div>
  )
}
