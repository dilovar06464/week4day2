import React from "react";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import i18n from "./i18n";

export default function Header() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (

    <div>
 <div className="w-[1200px] mx-[160px] flex justify-between items-center mb-8 mt-[30px]">
          <div className="flex items-center gap-8">
            <h1 className="text-green-600 text-2xl font-bold">{t('logo')}</h1>

            <div className="flex gap-6 text-[14px] text-gray-600">
              <button onClick={() => changeLanguage('ru')} className="hover:text-gray-800">{t('language')}</button>
              <button onClick={() => changeLanguage('en')} className="hover:text-gray-800">{t('english')}</button>
              <p>{t('currency')}</p>
              <p>{t('search')}</p>
            </div>
            
          </div>
                <div className="flex gap-5 justify-center text-[14px]">

      <Link to="/about">{t('home')}</Link>
      <Link to="/contact">{t('search')}</Link>
      <Link to="/home">{t('sellers')}</Link>
    </div>
          <div className="flex gap-4 text-[14px] items-center">
            <p className="text-green-600 ">{t('myProfile')}</p>
            <button className="bg-green-500 text-white px-4 py-2 rounded">
              {t('becomeSeller')}
            </button>
            <select name="translate" id="" value={i18n.language} onChange={(e) => changeLanguage(e.target.value)}>
              <option value="ru">{t('languageNameRu')}</option>
              <option value="en">{t('languageNameEn')}</option>
            </select>
          </div>
        </div>




    </div>
  );
}
