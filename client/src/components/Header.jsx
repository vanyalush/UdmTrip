import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { MAIN_ROUTE } from "../utils/consts.js";
import t2Logo from "./assets/t2_Logo_White_CMYK 1.png";
import globus from "./assets/glob.png";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Функция для закрытия меню при клике на ссылку
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <div className="fixed top-0 left-0 right-0 w-full h-16 bg-black/90 flex items-center justify-center z-50 backdrop-blur-md border-b border-white/10">
            <div className="w-11/12 md:w-9/12 flex flex-row items-center justify-between">

                {/* ЛОГОТИП */}
                <Link
                    className="headline4 text-white flex items-center gap-2 no-underline shrink-0"
                    to={MAIN_ROUTE}
                    onClick={closeMenu}
                >
                    <span>Удмурт</span>
                    <img
                        src={t2Logo}
                        alt="t2"
                        className="h-8 w-auto object-contain" // Фиксируем высоту
                    />
                    <span className="text-[#ff3495]">Трип</span>
                </Link>

                {/* ДЕСКТОПНОЕ МЕНЮ (скрыто на мобильных) */}
                <div className="hidden md:flex flex-row items-center gap-4">
                    <a href="#hero" className="btn bg-[#a7fc00] text-black hover:bg-[#92db00] transition flex items-center justify-center">
                        Главная
                    </a>
                    <a href="#volunteers" className="btn bg-[#a7fc00] text-black hover:bg-[#92db00] transition flex items-center justify-center">
                        Маршруты
                    </a>
                    <a href="#random" className="btn bg-[#a7fc00] text-black hover:bg-[#92db00] transition flex items-center justify-center">
                        Случайный
                    </a>

                    <button className="btn bg-[#ff3495] text-black w-auto px-4 flex flex-row items-center justify-center gap-2 hover:bg-[#e02e82] transition">
                        <img src={globus} alt="glob" className="w-5 h-5 object-contain" />
                        <span>RU</span>
                    </button>
                </div>

                {/* КНОПКА ГАМБУРГЕР (видна только на мобильных) */}
                <button
                    className="md:hidden text-white p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? (
                        // Иконка крестика
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        // Иконка гамбургера
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </div>

            {/* МОБИЛЬНОЕ ВЫПАДАЮЩЕЕ МЕНЮ */}
            {isMenuOpen && (
                <div className="absolute top-16 left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 flex flex-col items-center py-6 gap-4 md:hidden animate-[fadeIn_0.2s_ease-out]">
                    <a href="#hero" onClick={closeMenu} className="btn bg-[#a7fc00] text-black w-11/12 max-w-[300px] flex items-center justify-center">
                        Главная
                    </a>
                    <a href="#volunteers" onClick={closeMenu} className="btn bg-[#a7fc00] text-black w-11/12 max-w-[300px] flex items-center justify-center">
                        Маршруты
                    </a>
                    <a href="#random" onClick={closeMenu} className="btn bg-[#a7fc00] text-black w-11/12 max-w-[300px] flex items-center justify-center">
                        Случайный
                    </a>

                    <button className="btn bg-[#ff3495] text-black w-11/12 max-w-[300px] flex items-center justify-center gap-2 mt-2">
                        <img src={globus} alt="glob" className="w-5 h-5" />
                        Русский
                    </button>
                </div>
            )}
        </div>
    );
};

export default Header;