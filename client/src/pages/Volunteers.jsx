import React, { useState } from 'react';
import sep from "../components/assets/sepich.png";
import neckin from "../components/assets/neckin.jpg";
import Modal from '../components/Modal.jsx';

const volunteerRoutes = [
    {
        id: 1,
        name: '«Помощь в деревне Сеп»',
        image: sep,
        icon: '🍃',
        description: 'Поездка для помощи в развитии уникальной деревни Сеп — известной своим Народным музеем исчезнувших деревень и необычной автобусной остановкой. Волонтёры участвуют в создании и поддержке местного культурного центра, помогают в благоустройстве и сохранении культурного наследия.\n',
        facts: [
            'Волонтеры помогают сохранять память об исчезнувших поселениях.',
            'Волонтеры проводят арт-резиденции, мастер-классы и создают современное общественное пространство Sep Community.',
        ],
        duration: 1,
        budget: "Эконом (бесплатное участие; инвентарь и саженцы, как правило, предоставляются организаторами)"
    },
    {
        id: 2,
        name: 'Посади лес в Нечкинском парке',
        image: neckin,
        icon: '🍃',
        description: 'Участие в экологических акциях по восстановлению лесов на территории национального парка «Нечкинский». Волонтёры помогают высаживать саженцы (например, сосны) на месте лесных пожаров или санитарных вырубок, внося реальный вклад в сохранение природы и участвуя в крупных всероссийских кампаниях, таких как «Сад памяти».\n',
        facts: [
            'Волонтеры высаживают саженцы сосны и других местных пород на гарях после лесных пожаров и на местах санитарных вырубок',
            'Добровольцы присоединяются к всероссийским кампаниям, таким как «Сад памяти», высаживая деревья в честь героев Великой Отечественной войны',
        ],
        duration: 2,
        budget: "Эконом"
    }
];

const VolunteerCard = ({ route, onClick }) => {
    return (
        <div
            onClick={() => onClick(route)} // Добавляем обработчик клика
            className="rounded-2xl overflow-hidden flex flex-col z-0 hover:scale-102 transition-transform duration-300 ease-in-out cursor-pointer group"
        >
            <div className="relative h-56 overflow-hidden">
                <img
                    src={route.image}
                    alt={route.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {route.icon && (
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-[#a7fc00] rounded-[10px] w-10 h-10 flex items-center justify-center text-xl shadow z-3">
                        {route.icon}
                    </div>
                )}
            </div>

            <div className="bg-[#a7fc00] px-5 py-4 rounded-t-2xl z-1 mt-[-15px]">
                <p className="text-black font-bold text-lg text-center">{route.name}</p>
            </div>
            <div className="flex flex-col bg-white h-55 mt-3 p-2 rounded-t-2xl z-3 mt-[-14px]">
                <div className="flex flex-col gap-3 mt-3">
                    {route.facts.map((fact, i) => (
                        <div key={i} className="bg-[#ff3495] px-4 py-3 rounded-xl">
                            <p className="text-white text-sm leading-snug">{fact}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const VolunteerSection = () => {
    const [selectedRoute, setSelectedRoute] = useState(null);

    return (
        <div className="w-9/12 mx-auto mt-24 mb-20 relative">
            <h2 className="text-white text-3xl font-bold mb-1">
                Присоединяйся к движению{' '}
                <span className="text-[#ff3495]">волонтёров</span>
            </h2>

            <p className="text-white font-semibold text-sm mb-1">Волонтёрские маршруты</p>
            <p className="text-white/50 text-xs mb-8">нажмите на карточку чтобы узнать подробнее</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {volunteerRoutes.map(route => (
                    <VolunteerCard
                        key={route.id}
                        route={route}
                        onClick={setSelectedRoute}
                    />
                ))}
            </div>

            <Modal isOpen={!!selectedRoute} onClose={() => setSelectedRoute(null)}>
                {selectedRoute && (
                    <div className="flex flex-col">
                        <div className="h-64 w-full relative">
                            <img
                                src={selectedRoute.image}
                                alt={selectedRoute.name}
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
                            <div className="flex flex-row ">
                                <p className="body1">Длительность: {selectedRoute.duration} {selectedRoute.duration === 1 ? 'день' : 'дня'}</p>
                            </div>
                            <div className="flex flex-row ">
                                <p className="body1 text-start">Бюджет: {selectedRoute.budget}</p>
                            </div>

                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default VolunteerSection;