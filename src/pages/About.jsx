import React from 'react'
import car1 from '../assets/images/Rectangle 58.png'
import location from '../assets/images/carbon_location.png'
import car11 from '../assets/images/Rectangle 58 (1).png'
import car2 from '../assets/images/Rectangle 58 (2).png'
import car3 from '../assets/images/Rectangle 58 (3).png'
import car4 from '../assets/images/Rectangle 58 (4).png'
import car5 from '../assets/images/Rectangle 58 (5).png'
import car6 from '../assets/images/Rectangle 58 (6).png'
import car7 from '../assets/images/Rectangle 58 (7).png'
import car8 from '../assets/images/Rectangle 58 (8).png'
import { useTranslation } from 'react-i18next'

export default function About() {
  const { t } = useTranslation();

  return (
            <div>
                
            
     <div className="w-full min-h-screen bg-[#f5f5f5] flex justify-center items-start py-10">
      <div className="w-[1200px] bg-white p-6">
       

        <div className="flex gap-8">
          <div className="w-[700px]">
            <div className="flex gap-2 mb-6">
              <button className="bg-green-500 text-white px-6 py-3 rounded text-sm">
                {t('transport')}
              </button>

              <button className="px-6 py-3 bg-gray-100 text-sm rounded">
                {t('agriculture')}
              </button>

              <button className="px-6 py-3 bg-gray-100 text-sm rounded">
                {t('construction')}
              </button>

              <button className="px-6 py-3 bg-gray-100 text-sm rounded">
                {t('loadingEquipment')}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400 text-sm mb-1">{t('category')}</p>
                <div className="border p-3 text-sm">{t('trucks')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('country')}</p>
                <div className="border p-3 text-sm">{t('franceItaly')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('brand')}</p>
                <div className="border p-3 text-sm">{t('brandValue')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('model')}</p>
                <div className="border p-3 text-sm">{t('modelValue')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('yearOfManufacture')}</p>
                <div className="border p-3 text-sm">{t('yearValue')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('model')}</p>
                <div className="border p-3 text-sm">{t('modelValue2')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('mileageUpToKm')}</p>
                <div className="border p-3 text-sm">{t('mileageValue')}</div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">{t('aboutPrice')}</p>
                <div className="border p-3 text-sm">{t('priceValue')}</div>
              </div>
            </div>

            <button className="mt-8 bg-green-500 text-white px-8 py-3 rounded text-sm">
             {t('searchResults')}
            </button>
          </div>

          <div className="w-[300px] border p-3">
            <div className="relative">
              <img
                src={car1}
                alt=""
                className="w-full h-[180px] object-cover"
              />

              <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-3 py-1 rounded">
                {t('offerOfTheDay')}
              </span>
            </div>

            <h2 className="text-sm mt-3 font-semibold">
              {t('specialVehicleTitle1')}
            </h2>

            <p className="text-xs text-gray-500 mt-2 text-[#8B959E] text-[14px]">
              {t('specialVehicleDescription')}
            </p>

            <div className="w-[274px] h-[74px] flex justify-between items-center mt-4 gap-5 mt-[50px] bg-[#F9F9F9]">
                <img src={location} alt="" />
              <p className="text-xs text-gray-500" dangerouslySetInnerHTML={{ __html: t('specialLocation1') }}></p>

              <p className="text-green-500 text-2xl font-bold mr-[10px]">{t('specialPrice1')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
        

         <div className="w-full min-h-screen bg-[#f5f5f5] py-10">
      <div className="w-[1200px] mx-auto">
        <h1 className="text-[45px] font-light text-[#333] mb-10">
          {t('topAds')}
        </h1>

        <div className="grid grid-cols-4 gap-6">
          <div className="bg-white rounded-md p-2">
            <img
              src={car11}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle1')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex items-center gap-1'>
                    <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation1')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice1')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car2}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle2')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation2')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice2')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car3}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle3')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                    <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation3')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice3')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car4}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle4')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                    <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation4')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice4')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car5}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle5')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                    <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation5')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice5')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car6}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle6')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation6')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice6')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car7}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle7')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                    <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation7')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice7')}</span>
            </div>
          </div>

          <div className="bg-white rounded-md p-2">
            <img
              src={car8}
              className="w-full h-[180px] object-cover rounded"
            />
            <p className="text-[14px] mt-3 text-[#333]">
              {t('topAdTitle8')}
            </p>
            <div className="flex justify-between mt-4 text-[13px]">
                <div className='flex gap-1 items-center'>
                <img src={location} alt="" />
              <span className="text-gray-400">{t('topAdLocation8')}</span>
                </div>
              <span className="text-green-600 text-[28px]">{t('topAdPrice8')}</span>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-12">
          <button className="bg-green-600 text-white px-10 py-4 rounded text-[14px]">
            {t('moreAds')}
          </button>
        </div>
      </div>
    </div>
         <div className="w-full min-h-screen bg-[#f5f5f5] flex justify-center items-center p-10">
      <div className="w-[1200px] bg-white rounded-md px-20 py-24 flex justify-between items-center">
        
        <div className="w-[380px]">
          <h1 className="text-[52px] text-[#2f2f2f] font-light leading-tight">
            {t('ourSellers')}
          </h1>

          <p className="text-[22px] text-[#9a9a9a] mt-6 leading-[34px]">
            {t('bestPlayersText')}
          </p>

          <button className="mt-10 bg-[#00995c] text-white text-[16px] px-10 py-4 rounded">
            {t('showAll')}
          </button>
        </div>

        <div className="w-[520px] h-[250px] border-[6px] border-[#e2e2e2] bg-[#f7f7f7] p-10">
          
          <div className="flex justify-between items-center">
            <h2 className="text-[44px] text-[#8d8d8d] font-semibold">
              ATS<span className="font-light">SWEDEN</span>
            </h2>

            <h2 className="text-[34px] text-[#444] font-bold leading-none">
              KLEYN
              <span className="block text-[20px] text-right">VANS</span>
            </h2>
          </div>

          <div className="flex justify-between items-center mt-14">
            <div>
              <h2 className="text-[34px] text-[#9a9a9a] font-bold leading-none">
                DINGEMANSE
              </h2>
              <p className="text-[16px] text-[#b7b7b7] tracking-[4px]">
                TRUCKS & TRAILERS
              </p>
            </div>

            <h2 className="text-[34px] text-[#8d8d8d] font-bold">
              SCANIA
            </h2>
          </div>

        </div>
      </div>
    </div>




            <div className="w-full pb-[120px] bg-[#f5f5f5] p-8 font-sans">
      <div className="w-[1200px] mx-auto flex gap-8">
        
        {/* Левая колонка: Заголовок и кнопки */}
        <div className="w-1/4 flex flex-col justify-between py-4">
          <h2 className="text-4xl font-normal text-gray-800 leading-tight">
            {t('recentlyViewed')}
          </h2>
          
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded bg-emerald-50 text-emerald-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded bg-emerald-600 text-white">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Сетка с карточками */}
        <div className="w-3/4 flex gap-4">
          
          {/* Карточка 1 */}
          <div className="flex-1 bg-white rounded shadow-sm overflow-hidden">
            <img src={car11} alt="Opel" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 h-10 overflow-hidden">{t('recentVehicleTitle1')}</h3>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-emerald-500 flex items-center gap-1">
                  <span className="w-3 h-3 border border-emerald-500 rounded-full inline-block"></span> {t('recentLocation1')}
                </span>
                <span className="text-lg font-bold text-gray-800">{t('recentPrice1')}</span>
              </div>
            </div>
          </div>

          {/* Карточка 2 */}
          <div className="flex-1 bg-white rounded shadow-sm overflow-hidden">
            <img src={car2} alt="Lider" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 h-10 overflow-hidden">{t('recentVehicleTitle2')}</h3>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-emerald-500 flex items-center gap-1">
                  <span className="w-3 h-3 border border-emerald-500 rounded-full inline-block"></span> {t('recentLocation2')}
                </span>
                <span className="text-lg font-bold text-gray-800">{t('recentPrice2')}</span>
              </div>
            </div>
          </div>

          {/* Карточка 3 */}
          <div className="flex-1 bg-white rounded shadow-sm overflow-hidden">
            <img src={car4} alt="Trailer" className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 h-10 overflow-hidden">{t('recentVehicleTitle3')}</h3>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-xs text-emerald-500 flex items-center gap-1">
                  <span className="w-3 h-3 border border-emerald-500 rounded-full inline-block"></span> {t('recentLocation3')}
                </span>
                <span className="text-lg font-bold text-gray-800">{t('recentPrice3')}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
    </div>
  );
}