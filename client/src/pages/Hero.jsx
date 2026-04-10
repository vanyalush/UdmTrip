import React, {useEffect, useState} from 'react';
import phon1 from "../components/assets/phon1.png";
import phon2 from "../components/assets/neckin.jpg";
import phon3 from "../components/assets/sarapu.jpg";
import phon4 from "../components/assets/igra1.jpg";

import udmurtMap from "../components/assets/udmurt-map.png";
import {Link} from "react-router-dom";
import {FORM_ROUTE} from "../utils/consts.js";
import Volunteers from "./Volunteers.jsx";
import ChooseRoute from "./ChooseRoute.jsx";
import RandomSection from "./RandomSection.jsx";

const backgrounds = [ phon1, phon2, phon3, phon4];

const Hero = () => {
    const [current, setCurrent] = useState(0);
    const [next, setNext] = useState(1);
    const [fading, setFading] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setFading(true);
            setTimeout(() => {
                setCurrent(prev => (prev + 1) % backgrounds.length);
                setNext(prev => (prev + 1) % backgrounds.length);
                setFading(false);
            }, 1000);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full flex flex-col items-center justify-center">
            <div id="hero" className="w-full h-[800px] relative flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 transition-opacity duration-[1500ms]"
                    style={{
                        backgroundImage: `url(${backgrounds[current]})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        opacity: fading ? 0 : 1,
                    }}
                />

                <div className="absolute inset-0 bg-black/50 z-10" />

                <img
                    src={udmurtMap}
                    alt="Удмуртия"
                    className="absolute z-10 w-140 opacity-80 mt-15"
                />

                <div className="relative z-20 flex flex-col items-center text-center gap-4">
                    <h1 className="text-white text-5xl font-bold leading-tight">
                        Откройте для себя <br /> всю красоту Удмуртии
                    </h1>
                    <p className="text-white/80 text-base">
                        Не можете выбрать? Мы поможем вам!
                    </p>
                    <Link
                        to={FORM_ROUTE}
                        className="btn glow bg-white text-black px-6 py-3 rounded-2xl flex items-center gap-2 font-semibold w-[300px] h-17 justify-center"
                    >
                        Найди свой маршрут
                        <span className="bg-[#ff3495] text-white rounded-full w-7 h-7 flex items-center justify-center">›</span>
                    </Link>
                </div>
            </div>
            <div id="volunteers">
                <Volunteers />
            </div>
            <div id="choose" className="w-full">
                <ChooseRoute />
            </div>
            <div id="random" className="w-full">
                <RandomSection />
            </div>

        </div>
    );
};

export default Hero;