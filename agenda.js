// Dados da F1 2026
const f1Data = {
    events: [
        {
            id: 1,
            round: "Round 1",
            name: "Bahrain Grand Prix",
            location: "Sakhir, Bahrain",
            circuit: "Bahrain International Circuit",
            country: "🇧🇭",
            date: "2026-03-15",
            endDate: "2026-03-17",
            type: "regular",
            sessions: {
                fp1: "2026-03-15 11:30",
                fp2: "2026-03-15 15:00",
                fp3: "2026-03-16 12:00",
                qualifying: "2026-03-16 15:00",
                race: "2026-03-17 15:00"
            },
            timezone: "GMT+3",
            laps: 57,
            distance: "308.238 km"
        },
        {
            id: 2,
            round: "Round 2",
            name: "Saudi Arabian Grand Prix",
            location: "Jeddah, Saudi Arabia",
            circuit: "Jeddah Corniche Circuit",
            country: "🇸🇦",
            date: "2026-03-22",
            endDate: "2026-03-24",
            type: "regular",
            sessions: {
                fp1: "2026-03-22 13:30",
                fp2: "2026-03-22 17:00",
                fp3: "2026-03-23 14:00",
                qualifying: "2026-03-23 17:00",
                race: "2026-03-24 17:00"
            },
            timezone: "GMT+3",
            laps: 50,
            distance: "308.450 km"
        },
        {
            id: 3,
            round: "Round 3",
            name: "Australian Grand Prix",
            location: "Melbourne, Australia",
            circuit: "Albert Park Circuit",
            country: "🇦🇺",
            date: "2026-04-05",
            endDate: "2026-04-07",
            type: "regular",
            sessions: {
                fp1: "2026-04-05 01:30",
                fp2: "2026-04-05 05:00",
                fp3: "2026-04-06 01:00",
                qualifying: "2026-04-06 04:00",
                race: "2026-04-07 05:00"
            },
            timezone: "GMT+11",
            laps: 58,
            distance: "307.574 km"
        },
        {
            id: 4,
            round: "Round 4",
            name: "Japanese Grand Prix",
            location: "Suzuka, Japan",
            circuit: "Suzuka International Racing Course",
            country: "🇯🇵",
            date: "2026-04-12",
            endDate: "2026-04-14",
            type: "regular",
            sessions: {
                fp1: "2026-04-12 04:30",
                fp2: "2026-04-12 08:00",
                fp3: "2026-04-13 04:00",
                qualifying: "2026-04-13 07:00",
                race: "2026-04-14 07:00"
            },
            timezone: "GMT+9",
            laps: 53,
            distance: "307.471 km"
        },
        {
            id: 5,
            round: "Round 5",
            name: "Chinese Grand Prix",
            location: "Shanghai, China",
            circuit: "Shanghai International Circuit",
            country: "🇨🇳",
            date: "2026-04-19",
            endDate: "2026-04-21",
            type: "sprint",
            sessions: {
                fp1: "2026-04-19 05:30",
                qualifying: "2026-04-19 09:00",
                sprint: "2026-04-20 05:30",
                sprintQualifying: "2026-04-20 09:00",
                race: "2026-04-21 08:00"
            },
            timezone: "GMT+8",
            laps: 56,
            distance: "305.066 km"
        },
        {
            id: 6,
            round: "Round 6",
            name: "Miami Grand Prix",
            location: "Miami, USA",
            circuit: "Miami International Autodrome",
            country: "🇺🇸",
            date: "2026-05-03",
            endDate: "2026-05-05",
            type: "sprint",
            sessions: {
                fp1: "2026-05-03 16:30",
                qualifying: "2026-05-03 20:00",
                sprint: "2026-05-04 16:30",
                sprintQualifying: "2026-05-04 20:00",
                race: "2026-05-05 20:00"
            },
            timezone: "GMT-4",
            laps: 57,
            distance: "308.326 km"
        },
        {
            id: 7,
            round: "Round 7",
            name: "Emilia Romagna Grand Prix",
            location: "Imola, Italy",
            circuit: "Autodromo Enzo e Dino Ferrari",
            country: "🇮🇹",
            date: "2026-05-17",
            endDate: "2026-05-19",
            type: "regular",
            sessions: {
                fp1: "2026-05-17 11:30",
                fp2: "2026-05-17 15:00",
                fp3: "2026-05-18 10:30",
                qualifying: "2026-05-18 14:00",
                race: "2026-05-19 13:00"
            },
            timezone: "GMT+2",
            laps: 63,
            distance: "309.049 km"
        },
        {
            id: 8,
            round: "Round 8",
            name: "Monaco Grand Prix",
            location: "Monte Carlo, Monaco",
            circuit: "Circuit de Monaco",
            country: "🇲🇨",
            date: "2026-05-24",
            endDate: "2026-05-26",
            type: "regular",
            sessions: {
                fp1: "2026-05-24 11:30",
                fp2: "2026-05-24 15:00",
                fp3: "2026-05-25 10:30",
                qualifying: "2026-05-25 14:00",
                race: "2026-05-26 13:00"
            },
            timezone: "GMT+2",
            laps: 78,
            distance: "260.286 km"
        },
        {
            id: 9,
            round: "Round 9",
            name: "Canadian Grand Prix",
            location: "Montreal, Canada",
            circuit: "Circuit Gilles-Villeneuve",
            country: "🇨🇦",
            date: "2026-06-07",
            endDate: "2026-06-09",
            type: "regular",
            sessions: {
                fp1: "2026-06-07 17:30",
                fp2: "2026-06-07 21:00",
                fp3: "2026-06-08 16:00",
                qualifying: "2026-06-08 19:00",
                race: "2026-06-09 18:00"
            },
            timezone: "GMT-4",
            laps: 70,
            distance: "305.270 km"
        },
        {
            id: 10,
            round: "Round 10",
            name: "Spanish Grand Prix",
            location: "Barcelona, Spain",
            circuit: "Circuit de Barcelona-Catalunya",
            country: "🇪🇸",
            date: "2026-06-21",
            endDate: "2026-06-23",
            type: "regular",
            sessions: {
                fp1: "2026-06-21 11:30",
                fp2: "2026-06-21 15:00",
                fp3: "2026-06-22 10:30",
                qualifying: "2026-06-22 14:00",
                race: "2026-06-23 13:00"
            },
            timezone: "GMT+2",
            laps: 66,
            distance: "308.424 km"
        },
        {
            id: 11,
            round: "Round 11",
            name: "Austrian Grand Prix",
            location: "Spielberg, Austria",
            circuit: "Red Bull Ring",
            country: "🇦🇹",
            date: "2026-06-28",
            endDate: "2026-06-30",
            type: "sprint",
            sessions: {
                fp1: "2026-06-28 11:30",
                qualifying: "2026-06-28 15:00",
                sprint: "2026-06-29 11:30",
                sprintQualifying: "2026-06-29 15:00",
                race: "2026-06-30 13:00"
            },
            timezone: "GMT+2",
            laps: 71,
            distance: "306.452 km"
        },
        {
            id: 12,
            round: "Round 12",
            name: "British Grand Prix",
            location: "Silverstone, United Kingdom",
            circuit: "Silverstone Circuit",
            country: "🇬🇧",
            date: "2026-07-05",
            endDate: "2026-07-07",
            type: "regular",
            sessions: {
                fp1: "2026-07-05 12:30",
                fp2: "2026-07-05 16:00",
                fp3: "2026-07-06 11:30",
                qualifying: "2026-07-06 15:00",
                race: "2026-07-07 14:00"
            },
            timezone: "GMT+1",
            laps: 52,
            distance: "306.198 km"
        },
        {
            id: 13,
            round: "Round 13",
            name: "Hungarian Grand Prix",
            location: "Budapest, Hungary",
            circuit: "Hungaroring",
            country: "🇭🇺",
            date: "2026-07-19",
            endDate: "2026-07-21",
            type: "regular",
            sessions: {
                fp1: "2026-07-19 11:30",
                fp2: "2026-07-19 15:00",
                fp3: "2026-07-20 10:30",
                qualifying: "2026-07-20 14:00",
                race: "2026-07-21 13:00"
            },
            timezone: "GMT+2",
            laps: 70,
            distance: "306.630 km"
        },
        {
            id: 14,
            round: "Round 14",
            name: "Belgian Grand Prix",
            location: "Spa-Francorchamps, Belgium",
            circuit: "Circuit de Spa-Francorchamps",
            country: "🇧🇪",
            date: "2026-07-26",
            endDate: "2026-07-28",
            type: "regular",
            sessions: {
                fp1: "2026-07-26 11:30",
                fp2: "2026-07-26 15:00",
                fp3: "2026-07-27 10:30",
                qualifying: "2026-07-27 14:00",
                race: "2026-07-28 13:00"
            },
            timezone: "GMT+2",
            laps: 44,
            distance: "308.052 km"
        },
        {
            id: 15,
            round: "Round 15",
            name: "Dutch Grand Prix",
            location: "Zandvoort, Netherlands",
            circuit: "Circuit Zandvoort",
            country: "🇳🇱",
            date: "2026-08-30",
            endDate: "2026-09-01",
            type: "regular",
            sessions: {
                fp1: "2026-08-30 11:30",
                fp2: "2026-08-30 15:00",
                fp3: "2026-08-31 10:30",
                qualifying: "2026-08-31 14:00",
                race: "2026-09-01 13:00"
            },
            timezone: "GMT+2",
            laps: 72,
            distance: "306.587 km"
        },
        {
            id: 16,
            round: "Round 16",
            name: "Italian Grand Prix",
            location: "Monza, Italy",
            circuit: "Autodromo Nazionale di Monza",
            country: "🇮🇹",
            date: "2026-09-06",
            endDate: "2026-09-08",
            type: "regular",
            sessions: {
                fp1: "2026-09-06 11:30",
                fp2: "2026-09-06 15:00",
                fp3: "2026-09-07 10:30",
                qualifying: "2026-09-07 14:00",
                race: "2026-09-08 13:00"
            },
            timezone: "GMT+2",
            laps: 53,
            distance: "306.720 km"
        },
        {
            id: 17,
            round: "Round 17",
            name: "Azerbaijan Grand Prix",
            location: "Baku, Azerbaijan",
            circuit: "Baku City Circuit",
            country: "🇦🇿",
            date: "2026-09-13",
            endDate: "2026-09-15",
            type: "regular",
            sessions: {
                fp1: "2026-09-13 09:30",
                fp2: "2026-09-13 13:00",
                fp3: "2026-09-14 08:30",
                qualifying: "2026-09-14 12:00",
                race: "2026-09-15 11:00"
            },
            timezone: "GMT+4",
            laps: 51,
            distance: "306.049 km"
        },
        {
            id: 18,
            round: "Round 18",
            name: "Singapore Grand Prix",
            location: "Singapore, Singapore",
            circuit: "Marina Bay Street Circuit",
            country: "🇸🇬",
            date: "2026-09-20",
            endDate: "2026-09-22",
            type: "regular",
            sessions: {
                fp1: "2026-09-20 13:30",
                fp2: "2026-09-20 17:00",
                fp3: "2026-09-21 13:30",
                qualifying: "2026-09-21 17:00",
                race: "2026-09-22 17:00"
            },
            timezone: "GMT+8",
            laps: 61,
            distance: "308.828 km"
        },
        {
            id: 19,
            round: "Round 19",
            name: "United States Grand Prix",
            location: "Austin, USA",
            circuit: "Circuit of the Americas",
            country: "🇺🇸",
            date: "2026-10-18",
            endDate: "2026-10-20",
            type: "sprint",
            sessions: {
                fp1: "2026-10-18 18:30",
                qualifying: "2026-10-18 22:00",
                sprint: "2026-10-19 18:30",
                sprintQualifying: "2026-10-19 22:00",
                race: "2026-10-20 19:00"
            },
            timezone: "GMT-5",
            laps: 56,
            distance: "308.405 km"
        },
        {
            id: 20,
            round: "Round 20",
            name: "Mexican Grand Prix",
            location: "Mexico City, Mexico",
            circuit: "Autódromo Hermanos Rodríguez",
            country: "🇲🇽",
            date: "2026-10-25",
            endDate: "2026-10-27",
            type: "regular",
            sessions: {
                fp1: "2026-10-25 18:30",
                fp2: "2026-10-25 22:00",
                fp3: "2026-10-26 17:30",
                qualifying: "2026-10-26 21:00",
                race: "2026-10-27 20:00"
            },
            timezone: "GMT-6",
            laps: 71,
            distance: "305.354 km"
        },
        {
            id: 21,
            round: "Round 21",
            name: "Brazilian Grand Prix",
            location: "São Paulo, Brazil",
            circuit: "Autódromo José Carlos Pace",
            country: "🇧🇷",
            date: "2026-11-01",
            endDate: "2026-11-03",
            type: "sprint",
            sessions: {
                fp1: "2026-11-01 15:30",
                qualifying: "2026-11-01 19:00",
                sprint: "2026-11-02 15:30",
                sprintQualifying: "2026-11-02 19:00",
                race: "2026-11-03 16:00"
            },
            timezone: "GMT-3",
            laps: 71,
            distance: "305.909 km"
        },
        {
            id: 22,
            round: "Round 22",
            name: "Las Vegas Grand Prix",
            location: "Las Vegas, USA",
            circuit: "Las Vegas Strip Circuit",
            country: "🇺🇸",
            date: "2026-11-21",
            endDate: "2026-11-23",
            type: "regular",
            sessions: {
                fp1: "2026-11-22 02:30",
                fp2: "2026-11-22 06:00",
                fp3: "2026-11-23 02:30",
                qualifying: "2026-11-23 06:00",
                race: "2026-11-24 06:00"
            },
            timezone: "GMT-8",
            laps: 50,
            distance: "305.355 km"
        },
        {
            id: 23,
            round: "Round 23",
            name: "Qatar Grand Prix",
            location: "Lusail, Qatar",
            circuit: "Lusail International Circuit",
            country: "🇶🇦",
            date: "2026-11-28",
            endDate: "2026-11-30",
            type: "sprint",
            sessions: {
                fp1: "2026-11-28 13:30",
                qualifying: "2026-11-28 17:00",
                sprint: "2026-11-29 13:30",
                sprintQualifying: "2026-11-29 17:00",
                race: "2026-11-30 16:00"
            },
            timezone: "GMT+3",
            laps: 57,
            distance: "308.611 km"
        },
        {
            id: 24,
            round: "Round 24",
            name: "Abu Dhabi Grand Prix",
            location: "Abu Dhabi, UAE",
            circuit: "Yas Marina Circuit",
            country: "🇦🇪",
            date: "2026-12-05",
            endDate: "2026-12-07",
            type: "regular",
            sessions: {
                fp1: "2026-12-05 09:30",
                fp2: "2026-12-05 13:00",
                fp3: "2026-12-06 10:00",
                qualifying: "2026-12-06 13:00",
                race: "2026-12-07 13:00"
            },
            timezone: "GMT+4",
            laps: 58,
            distance: "307.574 km"
        }
    ],
    teams: [
        {
            id: 1,
            name: "Red Bull Racing",
            fullName: "Oracle Red Bull Racing",
            country: "Austria",
            flag: "🇦🇹",
            teamKey: "red-bull",
            base: "Milton Keynes, Reino Unido",
            teamPrincipal: "Christian Horner",
            chassis: "RB22",
            powerUnit: "Honda RBPT",
            firstEntry: 2005,
            worldChampionships: 6,
            drivers: [
                { name: "Max Verstappen", number: 1, country: "🇳🇱" },
                { name: "Sergio Pérez", number: 11, country: "🇲🇽" }
            ],
            description: "A equipe dominante dos últimos anos, conhecida por sua inovação técnica e estratégia agressiva. Com Max Verstappen como piloto principal, conquistou múltiplos títulos consecutivos."
        },
        {
            id: 2,
            name: "Mercedes-AMG Petronas",
            fullName: "Mercedes-AMG Petronas F1 Team",
            country: "Germany",
            flag: "🇩🇪",
            teamKey: "mercedes",
            base: "Brackley, Reino Unido",
            teamPrincipal: "Toto Wolff",
            chassis: "W17",
            powerUnit: "Mercedes",
            firstEntry: 2010,
            worldChampionships: 8,
            drivers: [
                { name: "George Russell", number: 63, country: "🇬🇧" },
                { name: "Lewis Hamilton", number: 44, country: "🇬🇧" }
            ],
            description: "A equipe das flechas de prata, dominante na era híbrida da F1. Conhecida por sua excelência técnica e pela parceria histórica com Lewis Hamilton."
        },
        {
            id: 3,
            name: "Scuderia Ferrari",
            fullName: "Scuderia Ferrari",
            country: "Italy",
            flag: "🇮🇹",
            teamKey: "ferrari",
            base: "Maranello, Itália",
            teamPrincipal: "Frédéric Vasseur",
            chassis: "SF-26",
            powerUnit: "Ferrari",
            firstEntry: 1950,
            worldChampionships: 16,
            drivers: [
                { name: "Charles Leclerc", number: 16, country: "🇲🇨" },
                { name: "Carlos Sainz Jr.", number: 55, country: "🇪🇸" }
            ],
            description: "A equipe mais histórica da F1, com tradição italiana e paixão incomparável. A Scuderia Ferrari é sinônimo de velocidade, elegância e história no automobilismo."
        },
        {
            id: 4,
            name: "McLaren F1 Team",
            fullName: "McLaren F1 Team",
            country: "United Kingdom",
            flag: "🇬🇧",
            teamKey: "mclaren",
            base: "Woking, Reino Unido",
            teamPrincipal: "Andrea Stella",
            chassis: "MCL38",
            powerUnit: "Mercedes",
            firstEntry: 1966,
            worldChampionships: 8,
            drivers: [
                { name: "Lando Norris", number: 4, country: "🇬🇧" },
                { name: "Oscar Piastri", number: 81, country: "🇦🇺" }
            ],
            description: "Equipe britânica com rica história e cores icônicas laranja. Conhecida por sua inovação tecnológica e por revelar grandes talentos do automobilismo mundial."
        },
        {
            id: 5,
            name: "Aston Martin F1 Team",
            fullName: "Aston Martin Aramco Cognizant F1 Team",
            country: "United Kingdom",
            flag: "🇬🇧",
            teamKey: "aston-martin",
            base: "Silverstone, Reino Unido",
            teamPrincipal: "Mike Krack",
            chassis: "AMR26",
            powerUnit: "Mercedes",
            firstEntry: 2021,
            worldChampionships: 0,
            drivers: [
                { name: "Fernando Alonso", number: 14, country: "🇪🇸" },
                { name: "Lance Stroll", number: 18, country: "🇨🇦" }
            ],
            description: "A marca britânica de luxo na F1, com investimentos massivos e ambições de título. Verde racing tradicional e tecnologia de ponta definem esta equipe em ascensão."
        },
        {
            id: 6,
            name: "BWT Alpine F1 Team",
            fullName: "BWT Alpine F1 Team",
            country: "France",
            flag: "🇫🇷",
            teamKey: "alpine",
            base: "Enstone, Reino Unido",
            teamPrincipal: "Bruno Famin",
            chassis: "A526",
            powerUnit: "Renault",
            firstEntry: 2021,
            worldChampionships: 2,
            drivers: [
                { name: "Pierre Gasly", number: 10, country: "🇫🇷" },
                { name: "Esteban Ocon", number: 31, country: "🇫🇷" }
            ],
            description: "A equipe francesa com cores azul e rosa distintivas. Representa a tradição francesa na F1 com tecnologia Renault e pilotos locais talentosos."
        },
        {
            id: 7,
            name: "Williams Racing",
            fullName: "Williams Racing",
            country: "United Kingdom",
            flag: "🇬🇧",
            teamKey: "williams",
            base: "Grove, Reino Unido",
            teamPrincipal: "James Vowles",
            chassis: "FW46",
            powerUnit: "Mercedes",
            firstEntry: 1977,
            worldChampionships: 9,
            drivers: [
                { name: "Alex Albon", number: 23, country: "🇹🇭" },
                { name: "Logan Sargeant", number: 2, country: "🇺🇸" }
            ],
            description: "Equipe histórica britânica em processo de reconstrução. Conhecida por sua tradição de excelência e por ser berço de grandes campeões da F1."
        },
        {
            id: 8,
            name: "Visa Cash App RB F1 Team",
            fullName: "Visa Cash App RB F1 Team",
            country: "Italy",
            flag: "🇮🇹",
            teamKey: "alphatauri",
            base: "Faenza, Itália",
            teamPrincipal: "Laurent Mekies",
            chassis: "VCARB 01",
            powerUnit: "Honda RBPT",
            firstEntry: 2006,
            worldChampionships: 0,
            drivers: [
                { name: "Yuki Tsunoda", number: 22, country: "🇯🇵" },
                { name: "Daniel Ricciardo", number: 3, country: "🇦🇺" }
            ],
            description: "Equipe irmã da Red Bull, focada no desenvolvimento de jovens talentos. Base italiana com tecnologia Red Bull e cores distintivas azul escuro."
        },
        {
            id: 9,
            name: "Kick Sauber F1 Team",
            fullName: "Kick Sauber F1 Team",
            country: "Switzerland",
            flag: "🇨🇭",
            teamKey: "alfa-romeo",
            base: "Hinwil, Suíça",
            teamPrincipal: "Alessandro Alunni Bravi",
            chassis: "C44",
            powerUnit: "Ferrari",
            firstEntry: 1993,
            worldChampionships: 0,
            drivers: [
                { name: "Valtteri Bottas", number: 77, country: "🇫🇮" },
                { name: "Zhou Guanyu", number: 24, country: "🇨🇳" }
            ],
            description: "Equipe suíça com longa tradição na F1. Conhecida por sua engenharia precisa e por ser uma excelente escola para pilotos em desenvolvimento."
        },
        {
            id: 10,
            name: "MoneyGram Haas F1 Team",
            fullName: "MoneyGram Haas F1 Team",
            country: "United States",
            flag: "🇺🇸",
            teamKey: "haas",
            base: "Kannapolis, EUA",
            teamPrincipal: "Ayao Komatsu",
            chassis: "VF-24",
            powerUnit: "Ferrari",
            firstEntry: 2016,
            worldChampionships: 0,
            drivers: [
                { name: "Kevin Magnussen", number: 20, country: "🇩🇰" },
                { name: "Nico Hülkenberg", number: 27, country: "🇩🇪" }
            ],
            description: "A única equipe americana na F1, conhecida por sua abordagem inovadora e parceria técnica com a Ferrari. Representa o crescimento da F1 nos Estados Unidos."
        }
    ]
};

// Estado da aplicação
let appState = {
    currentSection: 'calendar',
    favorites: JSON.parse(localStorage.getItem('f1-favorites') || '[]'),
    filteredEvents: [...f1Data.events],
    filters: {
        month: '',
        type: '',
        search: ''
    }
};

// Inicialização da aplicação
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Simular loading
    setTimeout(() => {
        document.getElementById('loading').classList.add('hidden');
        setupEventListeners();
        renderCalendar();
        renderTeams();
        renderFavorites();
        updateStats();
    }, 1500);
}

function setupEventListeners() {
    // Navegação
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const section = e.currentTarget.dataset.section;
            switchSection(section);
        });
    });

    // Filtros
    document.getElementById('monthFilter').addEventListener('change', applyFilters);
    document.getElementById('typeFilter').addEventListener('change', applyFilters);
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('clearFilters').addEventListener('click', clearFilters);

    // Modal
    document.getElementById('closeModal').addEventListener('click', closeModal);
    document.getElementById('eventModal').addEventListener('click', (e) => {
        if (e.target.id === 'eventModal') closeModal();
    });

    // Escape key para fechar modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

function switchSection(section) {
    // Atualizar navegação
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-section="${section}"]`).classList.add('active');

    // Atualizar seções
    document.querySelectorAll('.content-section').forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');

    appState.currentSection = section;
}

function applyFilters() {
    const monthFilter = document.getElementById('monthFilter').value;
    const typeFilter = document.getElementById('typeFilter').value;
    const searchFilter = document.getElementById('searchInput').value.toLowerCase();

    appState.filters = {
        month: monthFilter,
        type: typeFilter,
        search: searchFilter
    };

    appState.filteredEvents = f1Data.events.filter(event => {
        const eventDate = new Date(event.date);
        const eventMonth = eventDate.getMonth() + 1;

        const matchesMonth = !monthFilter || eventMonth.toString() === monthFilter;
        const matchesType = !typeFilter || event.type === typeFilter;
        const matchesSearch = !searchFilter || 
            event.name.toLowerCase().includes(searchFilter) ||
            event.location.toLowerCase().includes(searchFilter) ||
            event.circuit.toLowerCase().includes(searchFilter);

        return matchesMonth && matchesType && matchesSearch;
    });

    renderCalendar();
    updateStats();
}

function clearFilters() {
    document.getElementById('monthFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('searchInput').value = '';
    
    appState.filters = { month: '', type: '', search: '' };
    appState.filteredEvents = [...f1Data.events];
    
    renderCalendar();
    updateStats();
}

function renderCalendar() {
    const grid = document.getElementById('eventsGrid');
    
    if (appState.filteredEvents.length === 0) {
        grid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <h3>Nenhum evento encontrado</h3>
                <p>Tente ajustar os filtros para encontrar eventos</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = appState.filteredEvents.map(event => {
        const isFavorite = appState.favorites.includes(event.id);
        const eventDate = new Date(event.date);
        const endDate = new Date(event.endDate);
        
        return `
            <div class="event-card" onclick="openEventModal(${event.id})">
                <div class="event-header">
                    <span class="event-round">${event.round}</span>
                    <button class="favorite-btn ${isFavorite ? 'active' : ''}" 
                            onclick="event.stopPropagation(); toggleFavorite(${event.id})">
                        <i class="fas fa-heart"></i>
                    </button>
                </div>
                <h3 class="event-title">${event.name}</h3>
                <div class="event-location">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${event.country} ${event.location}</span>
                </div>
                <div class="event-date">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDateRange(eventDate, endDate)}</span>
                </div>
                <span class="event-type ${event.type}">${event.type === 'sprint' ? 'Sprint Weekend' : 'Weekend Regular'}</span>
            </div>
        `;
    }).join('');
}

function renderTeams() {
    const grid = document.getElementById('teamsGrid');
    
    grid.innerHTML = f1Data.teams.map(team => `
        <div class="team-card" data-team="${team.teamKey}">
            <div class="team-header">
                <div class="team-logo">${team.name.charAt(0)}</div>
                <div>
                    <h3 class="team-name">${team.name}</h3>
                    <p class="team-country">${team.flag} ${team.country}</p>
                </div>
            </div>
            <div class="team-info">
                <p><strong>Base:</strong> ${team.base}</p>
                <p><strong>Chefe:</strong> ${team.teamPrincipal}</p>
                <p><strong>Motor:</strong> ${team.powerUnit}</p>
                <p><strong>Títulos:</strong> ${team.worldChampionships}</p>
            </div>
            <div class="team-drivers">
                ${team.drivers.map(driver => `
                    <div class="driver">
                        <div class="driver-number">${driver.number}</div>
                        <span>${driver.country} ${driver.name}</span>
                    </div>
                `).join('')}
            </div>
            <p class="team-description">${team.description}</p>
        </div>
    `).join('');
}

function renderFavorites() {
    const container = document.getElementById('favoritesContainer');
    const favoriteEvents = f1Data.events.filter(event => appState.favorites.includes(event.id));
    
    if (favoriteEvents.length === 0) {
        container.innerHTML = `
            <div class="empty-favorites">
                <i class="fas fa-heart-broken"></i>
                <h3>Nenhum favorito ainda</h3>
                <p>Clique no coração dos eventos para adicioná-los aos favoritos</p>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="events-grid">
            ${favoriteEvents.map(event => {
                const eventDate = new Date(event.date);
                const endDate = new Date(event.endDate);
                
                return `
                    <div class="event-card" onclick="openEventModal(${event.id})">
                        <div class="event-header">
                            <span class="event-round">${event.round}</span>
                            <button class="favorite-btn active" 
                                    onclick="event.stopPropagation(); toggleFavorite(${event.id})">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                        <h3 class="event-title">${event.name}</h3>
                        <div class="event-location">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${event.country} ${event.location}</span>
                        </div>
                        <div class="event-date">
                            <i class="fas fa-calendar"></i>
                            <span>${formatDateRange(eventDate, endDate)}</span>
                        </div>
                        <span class="event-type ${event.type}">${event.type === 'sprint' ? 'Sprint Weekend' : 'Weekend Regular'}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
}

function toggleFavorite(eventId) {
    const index = appState.favorites.indexOf(eventId);
    
    if (index > -1) {
        appState.favorites.splice(index, 1);
    } else {
        appState.favorites.push(eventId);
    }
    
    localStorage.setItem('f1-favorites', JSON.stringify(appState.favorites));
    
    // Re-render seções afetadas
    renderCalendar();
    renderFavorites();
}

function openEventModal(eventId) {
    const event = f1Data.events.find(e => e.id === eventId);
    if (!event) return;

    const modal = document.getElementById('eventModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = event.name;
    
    const eventDate = new Date(event.date);
    const endDate = new Date(event.endDate);
    
    modalBody.innerHTML = `
        <div class="modal-detail">
            <i class="fas fa-map-marker-alt"></i>
            <div class="modal-detail-content">
                <h4>Localização</h4>
                <p>${event.country} ${event.location}</p>
                <p><strong>Circuito:</strong> ${event.circuit}</p>
            </div>
        </div>
        
        <div class="modal-detail">
            <i class="fas fa-calendar-alt"></i>
            <div class="modal-detail-content">
                <h4>Data do Evento</h4>
                <p>${formatDateRange(eventDate, endDate)}</p>
                <p><strong>Fuso Horário:</strong> ${event.timezone}</p>
            </div>
        </div>
        
        <div class="modal-detail">
            <i class="fas fa-flag-checkered"></i>
            <div class="modal-detail-content">
                <h4>Detalhes da Corrida</h4>
                <p><strong>Voltas:</strong> ${event.laps}</p>
                <p><strong>Distância:</strong> ${event.distance}</p>
                <p><strong>Tipo:</strong> ${event.type === 'sprint' ? 'Sprint Weekend' : 'Weekend Regular'}</p>
            </div>
        </div>
        
        <div class="modal-detail">
            <i class="fas fa-clock"></i>
            <div class="modal-detail-content">
                <h4>Horários das Sessões</h4>
                ${Object.entries(event.sessions).map(([session, time]) => {
                    const sessionNames = {
                        fp1: 'Treino Livre 1',
                        fp2: 'Treino Livre 2',
                        fp3: 'Treino Livre 3',
                        qualifying: 'Classificação',
                        race: 'Corrida',
                        sprint: 'Corrida Sprint',
                        sprintQualifying: 'Classificação Sprint'
                    };
                    
                    const sessionDate = new Date(time);
                    return `<p><strong>${sessionNames[session]}:</strong> ${formatDateTime(sessionDate)}</p>`;
                }).join('')}
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('eventModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function updateStats() {
    const totalRaces = appState.filteredEvents.length;
    const totalCountries = new Set(appState.filteredEvents.map(event => event.location.split(', ')[1])).size;
    
    document.getElementById('totalRaces').textContent = totalRaces;
    document.getElementById('totalCountries').textContent = totalCountries;
}

// Funções utilitárias
function formatDateRange(startDate, endDate) {
    const options = { 
        day: '2-digit', 
        month: 'short',
        year: 'numeric'
    };
    
    if (startDate.toDateString() === endDate.toDateString()) {
        return startDate.toLocaleDateString('pt-BR', options);
    }
    
    const start = startDate.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
    const end = endDate.toLocaleDateString('pt-BR', options);
    
    return `${start} - ${end}`;
}

function formatDateTime(date) {
    return date.toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Adicionar estilos CSS para elementos que podem estar faltando
const additionalStyles = `
    .no-results {
        grid-column: 1 / -1;
        text-align: center;
        padding: 60px 20px;
        color: var(--light-gray);
    }
    
    .no-results i {
        font-size: 64px;
        margin-bottom: 20px;
        color: var(--border-gray);
    }
    
    .no-results h3 {
        font-size: 24px;
        margin-bottom: 10px;
        color: var(--fia-white);
    }
    
    .team-description {
        margin-top: 15px;
        font-size: 14px;
        line-height: 1.5;
        color: var(--light-gray);
    }
`;

// Adicionar estilos ao head
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);