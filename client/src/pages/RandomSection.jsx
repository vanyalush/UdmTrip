import React, {useState} from 'react';
import Modal from "../components/Modal.jsx";
import {constsRoutes} from "../components/constsRoutes.js";

const getDaysWord = (count) => {
    if (count === 1) return 'день';
    if (count >= 2 && count <= 4) return 'дня';
    return 'дней';
};

const RandomSection = () => {
    const [selectedRoute, setSelectedRoute] = useState(null);

    const openRandomRoute = () => {
        const random = constsRoutes[Math.floor(Math.random() * constsRoutes.length)];
        setSelectedRoute(random);
    };

    return (
        <div className="w-9/12 mx-auto mt-10 mb-20">
            <h2 className="text-white text-3xl font-bold mb-1">
                Открой новое место <span className="text-[#ff3495]">одним</span> кликом
            </h2>
            <p className="text-white/60 text-sm mb-8">Куда занесет тебя судьба?</p>

            <div className="flex items-center gap-0 rounded-2xl overflow-hidden border border-white/10">

                {/* Левая панель — зелёная линия */}
                <div className="flex-1 bg-white flex items-center justify-center h-28 px-8">
                    <div
                        className="h-[3px] w-full rounded-full bg-[#a7fc00]"
                        style={{ animation: 'slideLeft 2s ease-in-out infinite' }}
                    />
                </div>

                {/* Центральная кнопка */}
                <button
                    onClick={openRandomRoute}
                    className="bg-white mx-4 flex items-center justify-center h-28 w-32 flex-shrink-0 transition-transform duration-200 hover:scale-105"
                >
                    {/* Иконка как на макете */}
                    <div className="w-16 h-16 bg-black rounded-2xl border-2 border-white/10 flex items-center justify-center relative">
                        <div className="w-6 h-6 border-2 border-white bg-white rounded-sm" />
                        {/* Стрелка розовая сверху-слева */}
                        <div
                            className="absolute  -left-[0.2px] text-[#ff3495] text-lg font-bold"
                            style={{ transform: 'rotate(180deg)' }}
                        >
                            →
                        </div>
                        {/* Стрелка зелёная снизу-справа */}
                        <div className="absolute top-4 -right-[0.2px] text-[#a7fc00] text-lg font-bold">
                            →
                        </div>
                    </div>
                </button>

                {/* Правая панель — розовая линия */}
                <div className="flex-1 bg-white flex items-center justify-center h-28 px-8">
                    <div
                        className="h-[3px] w-full rounded-full bg-[#ff3495]"
                        style={{ animation: 'slideRight 2s ease-in-out infinite' }}
                    />
                </div>
                <Modal isOpen={!!selectedRoute} onClose={() => setSelectedRoute(null)}>
                    {selectedRoute && (
                        <div className="flex flex-col">
                            <div className="p-6 pb-2">
                                <h2 className="text-2xl font-bold text-black">{selectedRoute.name}</h2>
                            </div>

                            <div className="px-6 py-2">
                                <p className="text-gray-700 leading-relaxed mb-6">
                                    {selectedRoute.description}
                                </p>

                                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-200">
                                    <div>
                                        <span className="text-xs text-gray-500 uppercase font-bold block">Длительность</span>
                                        <span className="text-lg font-bold text-black">
                                        {selectedRoute.duration} {getDaysWord(selectedRoute.duration)}
                                    </span>
                                    </div>
                                    <div className="h-8 w-[1px] bg-gray-300"></div>
                                    <div>
                                        <span className="text-xs text-gray-500 uppercase font-bold block">Бюджет</span>
                                        <span className="text-lg font-bold text-[#ff3495] capitalize">
                                        {selectedRoute.budget}
                                    </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </Modal>
            </div>
        </div>
    );
};

export default RandomSection;