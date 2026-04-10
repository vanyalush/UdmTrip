import React, {useRef, useState} from 'react';
import {useRouteFilter} from "../hooks/useRouteFilter.jsx";


const FormPage = () => {
    const resultRef = useRef(null);
    const [form, setForm] = useState({
        days: '1',
        company: 'один',
        hasCar: false,
        budget: 'эконом',
        interests: [],
        withPets: false,
    });


    const interests = ['История и культура', 'Природа и активный отдых', 'Гастрономия', 'Волонтёрство'];

    const toggleInterest = (item) => {
        setForm(prev => ({
            ...prev,
            interests: prev.interests.includes(item)
                ? prev.interests.filter(i => i !== item)
                : [...prev.interests, item]
        }));
    };

    const { result, findRoute, pickRandom, noResults } = useRouteFilter()
    const handleFind = () => {
        findRoute(form);
        setTimeout(() => {
            resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
    };
    return (
        <div id="form" className="w-full min-h-screen bg-black flex justify-center py-16 mt-8">
            <div className="w-9/12 flex flex-col gap-8">

                <h1 className="text-white text-4xl font-bold">Найди свой маршрут</h1>

                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold">Длительность поездки</p>
                    <div className="flex gap-3">
                        {['1', '2', '3', '3+'].map(d => (
                            <button
                                key={d}
                                onClick={() => setForm({...form, days: d})}
                                className={`px-5 py-2 rounded-full font-semibold border transition-all ${
                                    form.days === d
                                        ? 'bg-[#a7fc00] text-black border-[#a7fc00]'
                                        : 'bg-transparent text-white border-white'
                                }`}
                            >
                                {d === '3+' ? 'Более 3 дней' : `${d} ${d === '1' ? 'день' : 'дня'}`}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold">Компания</p>
                    <div className="flex gap-3">
                        {['один', 'с семьёй', 'с друзьями'].map(c => (
                            <button
                                key={c}
                                onClick={() => setForm({...form, company: c})}
                                className={`px-5 py-2 rounded-full font-semibold border transition-all ${
                                    form.company === c
                                        ? 'bg-[#a7fc00] text-black border-[#a7fc00]'
                                        : 'bg-transparent text-white border-white'
                                }`}
                            >
                                {c}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold">Есть личный автомобиль?</p>
                    <div className="flex gap-3">
                        {[true, false].map(v => (
                            <button
                                key={String(v)}
                                onClick={() => setForm({...form, hasCar: v})}
                                className={`px-5 py-2 rounded-full font-semibold border transition-all ${
                                    form.hasCar === v
                                        ? 'bg-[#a7fc00] text-black border-[#a7fc00]'
                                        : 'bg-transparent text-white border-white'
                                }`}
                            >
                                {v ? 'Да' : 'Нет'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold">Бюджет</p>
                    <div className="flex gap-3">
                        {['эконом', 'средний', 'не важен'].map(b => (
                            <button
                                key={b}
                                onClick={() => setForm({...form, budget: b})}
                                className={`px-5 py-2 rounded-full font-semibold border transition-all ${
                                    form.budget === b
                                        ? 'bg-[#a7fc00] text-black border-[#a7fc00]'
                                        : 'bg-transparent text-white border-white'
                                }`}
                            >
                                {b}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold">Интересы</p>
                    <div className="flex flex-wrap gap-3">
                        {interests.map(item => (
                            <button
                                key={item}
                                onClick={() => toggleInterest(item)}
                                className={`px-5 py-2 rounded-full font-semibold border transition-all ${
                                    form.interests.includes(item)
                                        ? 'bg-[#ff3495] text-white border-[#ff3495]'
                                        : 'bg-transparent text-white border-white'
                                }`}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex flex-col gap-3">
                    <p className="text-white font-semibold">Путешествуете с животными?</p>
                    <div className="flex gap-3">
                        {[true, false].map(v => (
                            <button
                                key={String(v)}
                                onClick={() => setForm({...form, withPets: v})}
                                className={`px-5 py-2 rounded-full font-semibold border transition-all ${
                                    form.withPets === v
                                        ? 'bg-[#a7fc00] text-black border-[#a7fc00]'
                                        : 'bg-transparent text-white border-white'
                                }`}
                            >
                                {v ? 'Да' : 'Нет'}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleFind}
                    className="glow btn h-[60px] bg-[#a7fc00] text-black font-bold py-4 rounded-2xl w-full text-lg mt-4"
                >
                    Найти маршрут →
                </button>
                <div ref={resultRef}>
                    {noResults && (
                        <p className="text-[#ff3495] mt-6">
                            Ничего не найдено — попробуй изменить критерии
                        </p>
                    )}

                    {result && (
                        <div className="mt-4 bg-[#111] rounded-2xl p-6">
                            <h2 className="text-white text-2xl font-bold">{result.name}</h2>
                            <p className="text-white/70 mt-2">{result.description}</p>
                            <p className="text-white mt-2">⏱ {result.duration} дн. · 💰 {result.budget} · 🚗 {result.type}</p>

                            <button
                                onClick={() => {
                                    pickRandom();
                                    setTimeout(() => {
                                        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                    }, 100);
                                }}
                                className="mt-6 bg-[#a7fc00] text-black font-bold px-6 py-3 rounded-2xl"
                            >
                                Ещё вариант →
                            </button>
                        </div>
                    )}
                </div>
            </div>


        </div>
    );
};

export default FormPage;