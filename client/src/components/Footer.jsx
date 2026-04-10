import React from 'react';
import { Link } from 'react-router-dom';
import t2Logo from "./assets/t2_Logo_White_CMYK 1.png";
import { MAIN_ROUTE, FORM_ROUTE } from '../utils/consts.js';

const Footer = () => {
    return (
        <footer className="w-full bg-black mt-10">
            <div className="w-9/12 mx-auto py-12">

                {/* Верхняя часть */}
                <div className="grid grid-cols-3 gap-8 mb-12">

                    {/* Лого и описание */}
                    <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2">
                            <span className="text-white font-bold text-lg">Удмурт</span>
                            <img src={t2Logo} alt="t2" className="h-5 object-contain" />
                            <span className="text-[#ff3495] font-bold text-lg">трип</span>
                        </div>
                        <p className="text-white/50 text-sm">Взгляни на родной край по-новому</p>
                    </div>

                    {/* Навигация */}
                    <div className="flex flex-col gap-4">
                        <p className="text-white font-bold">Навигация</p>
                        <a href="#hero" className="text-white/60 hover:text-white transition-colors text-sm">Главная</a>
                        <Link to={FORM_ROUTE} hrefLang="#form" className="text-white/60 hover:text-white transition-colors text-sm">Форма</Link>
                        <a href="#volunteers" className="text-white/60 hover:text-white transition-colors text-sm cursor-pointer">Маршуты</a>
                    </div>

                    {/* Спонсор */}
                    <div className="flex flex-col gap-4">
                        <p className="text-white font-bold">Спонсор Т2</p>
                        <p className="text-white/60 text-sm">Оставайтесь на связи в каждом уголке Удмуртии</p>
                    </div>

                </div>

                {/* Разделитель */}

                <p className="headline3 text-white font-bold text-lg mt-[-10px]" style={{
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.5), transparent)',
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 8s infinite linear'
                }}>
                    $bankroll$
                </p>

                {/* Нижняя часть */}
                <div className="flex flex-col gap-1 mt-8">
                    <p className="text-white/40 text-xs">© 2026 УдмуртТ2трип. Все права защищены.</p>
                    <p className="text-white/40 text-xs">
                        При поддержке: Т2 Россия |{' '}
                        <a href="https://t2.ru" target="_blank" rel="noreferrer" className="hover:text-white/70 transition-colors">
                            t2.ru
                        </a>
                    </p>
                </div>

            </div>
        </footer>
    );
};

export default Footer;