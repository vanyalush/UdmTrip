import React, { useState } from 'react';
import Modal from '../components/Modal.jsx';

// Импорт картинок
import tropa from "../components/assets/ecotropa.png";
import sarapul from "../components/assets/sarapu.jpg";
import igra from "../components/assets/igra1.jpg";
import ludorvai from "../components/assets/ludorvai.png";
import kama from "../components/assets/kama.png";
import idanakar from "../components/assets/idanacar.png";
import glazov from "../components/assets/glazov.png";
import loveudm from "../components/assets/loveudm.png";
import muzei from "../components/assets/muzey-usadba.png";
import sep from "../components/assets/sepich.png";

// Данные маршрутов (сопоставляем ID с описанием)
const routesData = [
    {
        id: 1,
        name: "В Игру на выходные",
        description: "Новый автомобильный маршрут, стартующий в Ижевске и уходящий на север республики в Игринский район. Знакомит с историей Сибирского тракта, культурой удмуртского народа и современными арт-объектами.",
        duration: 2,
        budget: "Средний",
        image: igra
    },
    {
        id: 2,
        name: "Ожерелье Камы",
        description: "Крупный межрегиональный автомаршрут, объединяющий достопримечательности Удмуртии и Башкортостана вдоль живописных берегов Камы.",
        duration: 4,
        budget: "Средний",
        image: kama
    },
    {
        id: 3,
        name: "Влюбиться в Удмуртию",
        description: "Трехдневный гастрономический тур по главным городам республики. Помимо осмотра достопримечательностей, предлагает мастер-классы по приготовлению национальных блюд.",
        duration: 3,
        budget: "Средний",
        image: loveudm
    },
    {
        id: 4,
        name: "Древнее городище Иднакар",
        description: "Посещение «удмуртской Трои» — археологического комплекса IX–XIII веков на горе Солдырь. С вершины открывается панорамный вид.",
        duration: 1,
        budget: "Эконом",
        image: idanakar
    },
    {
        id: 5,
        name: "Архитектурно-этнографический музей «Лудорвай»",
        description: "Музей удмуртского быта и зодчества под открытым небом в 10 км от Ижевска. Позволяет погрузиться в традиционную деревенскую жизнь.",
        duration: 1,
        budget: "Эконом",
        image: ludorvai
    },
    {
        id: 6, // Нечкинский парк (если нужен)
        name: "Интерактивная экотропа «Наедине с лесом»",
        description: "Инклюзивный экологический маршрут в национальном парке «Нечкинский». Оборудован деревянными настилами.",
        duration: 1,
        budget: "Эконом",
        image: tropa
    },
    {
        id: 7,
        name: "Экотропа «Книга природы»",
        description: "Пятикилометровый пеший маршрут по Кокманскому заказнику в Красногорском районе. Уникальная возможность увидеть редкие растения.",
        duration: 1,
        budget: "Эконом",
        image: tropa
    },
    {
        id: 8,
        name: "Купеческий Сарапул",
        description: "Путешествие в город на Каме, славящийся своей купеческой архитектурой XIX века в стиле модерн.",
        duration: 1,
        budget: "Эконом",
        image: sarapul
    },
    {
        id: 9,
        name: "«Северная столица» — город Глазов",
        description: "Пешеходный маршрут по самому северному городу Удмуртии с богатой историей.",
        duration: 1,
        budget: "Эконом",
        image: glazov
    },
    {
        id: 10,
        name: "Влюбиться в Удмуртию (Гастро)",
        description: "Трехдневный тур с дегустацией перепечей и табаней.",
        duration: 3,
        budget: "Средний",
        image: loveudm
    },
    {
        id: 12,
        name: "Музей-усадьба П. И. Чайковского",
        description: "Дом, где родился великий композитор. Уникальная экспозиция в Воткинске.",
        duration: 1,
        budget: "Эконом",
        image: muzei
    }
];

// Функция склонения дней
const getDaysWord = (count) => {
    if (count === 1) return 'день';
    if (count >= 2 && count <= 4) return 'дня';
    return 'дней';
};

const ChooseRoute = () => {
    const [selectedRoute, setSelectedRoute] = useState(null);

    const openModal = (id) => {
        const route = routesData.find(r => r.id === id);
        if (route) setSelectedRoute(route);
    };

    return (
        <div className="w-9/12 mx-auto mt-8 mb-20">
            <h2 className="text-white text-3xl font-bold mb-8">Маршруты на <span className="text-[#ff3495]">любой</span> вкус!</h2>

            {/* --- РЯД 1 --- */}
            <div className="flex flex-row items-center justify-between mt-5 mb-5">
                <div
                    onClick={() => openModal(1)} // В Игру
                    className="w-60 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${igra})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center h-[80px] bg-[#a7fc00] z-3 rounded-2xl">
                        В Игру на выходные
                    </div>
                </div>

                <div
                    onClick={() => openModal(2)} // Ожерелье Камы
                    className="w-60 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 flex items-end hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${kama})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center h-[80px] text-white bg-[#00BFFF] z-3 rounded-2xl">
                        Ожерелье Камы
                    </div>
                </div>

                <div
                    onClick={() => openModal(5)} // Лудорвай (ID 5 в массиве)
                    className="w-128 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 flex items-end hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${ludorvai})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center h-[80px] text-white bg-[#ff3495] z-3 rounded-2xl">
                        Архитектурно-этнографический музей «Лудорвай»
                    </div>
                </div>
            </div>

            <div className="bg-[#ff3495] h-[2px] w-10/12 mx-auto"></div>

            {/* --- РЯД 2 --- */}
            <div className="flex flex-row items-center justify-between mt-5 mb-5">
                <div
                    onClick={() => openModal(4)} // Иднакар
                    className="w-60 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${idanakar})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center text-center h-[80px] bg-[#a7fc00] z-3 rounded-2xl">
                        Древнее городище «Иднакар»
                    </div>
                </div>

                <div
                    onClick={() => openModal(9)} // Глазов
                    className="w-60 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 flex items-end hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${glazov})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center text-center h-[80px] text-white bg-[#00BFFF] z-3 rounded-2xl">
                        «Северная столица» — город Глазов
                    </div>
                </div>

                <div
                    onClick={() => openModal(7)} // Книга природы
                    className="w-128 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 flex items-end hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${tropa})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center h-[80px] text-white bg-[#ff3495] z-3 rounded-2xl">
                        Экотропа «Книга природы»
                    </div>
                </div>
            </div>

            <div className="bg-[#ff3495] h-[2px] w-10/12 mx-auto"></div>

            {/* --- РЯД 3 --- */}
            <div className="flex flex-row items-center justify-between mt-5">
                <div
                    onClick={() => openModal(3)} // Влюбиться в Удмуртию
                    className="w-128 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 flex items-end hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${loveudm})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center h-[80px] text-white bg-[#ff3495] z-3 rounded-2xl">
                        Влюбиться в Удмуртию!
                    </div>
                </div>

                <div
                    onClick={() => openModal(8)} // Сарапул
                    className="w-60 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${sarapul})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center text-center h-[80px] bg-[#a7fc00] z-3 rounded-2xl">
                        Купеческий Сарапул
                    </div>
                </div>

                <div
                    onClick={() => openModal(12)} // Музей Чайковского
                    className="w-60 h-64 bg-white rounded-2xl shadow overflow-hidden z-0 flex items-end hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer"
                    style={{backgroundImage: `url(${muzei})`, backgroundSize: 'cover', backgroundPosition: 'center'}}
                >
                    <div className="w-full flex items-center justify-center text-center h-[80px] text-white bg-[#00BFFF] z-3 rounded-2xl">
                        Музей-усадьба П. И. Чайковского (Воткинск)
                    </div>
                </div>
            </div>

            {/* Модальное окно */}
            <Modal isOpen={!!selectedRoute} onClose={() => setSelectedRoute(null)}>
                {selectedRoute && (
                    <div className="flex flex-col">
                        <div className="h-64 w-full relative">
                            <img
                                src={selectedRoute.image}
                                className="w-full h-full object-cover rounded-t-2xl"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                                <h3 className="text-white text-2xl font-bold">{selectedRoute.name}</h3>
                            </div>
                        </div>

                        <div className="p-6">
                            <p className="text-gray-700 mb-3 leading-relaxed">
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
    );
};

export default ChooseRoute;