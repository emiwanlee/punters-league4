// ==================== DATA.JS - COMPLETE REFACTORED ====================
// All league data with normalized team names for consistency

// ==================== TEAM NAME MAPPING ====================

const TEAM_NAME_MAPPING = {
    // === English Premier League ===
    "Manchester City": "Man City",
    "Manchester United": "Man United",
    "Nottingham Forest": "Nottm Forest",
    "Crystal Palace": "Palace",
    "Tottenham Hotspur": "Spurs",
    "Newcastle United": "Newcastle",
    "Brighton & Hove Albion": "Brighton",
    "West Ham United": "West Ham",
    "Wolverhampton Wanderers": "Wolves",
    "Ipswich Town": "Ipswich",
    "Leicester City": "Leicester",
    "Southampton": "Southampton",
    "AFC Bournemouth": "Bournemouth",
    "Brentford": "Brentford",
    "Fulham": "Fulham",
    "Everton": "Everton",
    "Leeds United": "Leeds",
    "Sunderland": "Sunderland",
    "Aston Villa": "Aston Villa",
    "Chelsea": "Chelsea",
    "Liverpool": "Liverpool",
    "Arsenal": "Arsenal",

    // === Argentina Liga Profesional ===
    "Estudiantes de La Plata": "Estudiantes",
    "Boca Juniors": "Boca",
    "Vélez Sarsfield": "Vélez Sársfield",
    "Talleres de Córdoba": "Talleres",
    "Independiente": "Independiente",
    "Lanús": "Lanús",
    "San Lorenzo": "San Lorenzo",
    "Unión de Santa Fe": "Unión",
    "Instituto": "Instituto",
    "Defensa y Justicia": "Defensa y Justicia",
    "Gimnasia y Esgrima (Mendoza)": "Gimnasia y Esgirma",
    "Platense": "Platense",
    "Central Córdoba (SdE)": "Central Córdoba",
    "Newell's Old Boys": "Newell's",
    "Deportivo Riestra": "Deportivo Riestra",
    "Independiente Rivadavia": "Independiente Rivadavia",
    "River Plate": "River Plate",
    "Argentinos Juniors": "Argentinos Juniors",
    "Rosario Central": "Central",
    "Belgrano": "Belgrano",
    "Gimnasia La Plata": "Gimnasia LP",
    "Huracán": "Huracán",
    "Racing Club": "Racing Club",
    "Barracas Central": "Barracas Central",
    "Tigre": "Tigre",
    "Sarmiento (Junín)": "Sarmiento",
    "Banfield": "Banfield",
    "Atlético Tucumán": "Atlético Tucumán",
    "Aldosivi": "Aldosivi",
    "Estudiantes de Río Cuarto": "Estudiantes de Río Cuarto",
    "Central Córdoba": "Central Córdoba",
    "Gimnasia Mendoza": "Gimnasia y Esgirma",

    // === Brazil Serie A ===
    "Athletico Paranaense": "Athletico-PR",
    "Atlético Mineiro": "Atlético Mineiro",
    "Red Bull Bragantino": "Bragantino",
    "Fortaleza": "Fortaleza",
    "Chapecoense": "Chapecoense",
    "Internacional": "Internacional",
    "Coritiba": "Coritiba",
    "Mirassol": "Mirassol",
    "Remo": "Remo",
    "Vasco da Gama": "Vasco",

    // === Germany Bundesliga ===
    "Hamburger SV": "Hamburg",
    "Borussia Mönchengladbach": "Mönchengladbach",
    "1. FC Köln": "Köln",
    "Eintracht Frankfurt": "Frankfurt",
    "FC Bayern München": "Bayern",
    "Borussia Dortmund": "Dortmund",
    "RB Leipzig": "RB Leipzig",
    "VfB Stuttgart": "Stuttgart",
    "TSG Hoffenheim": "Hoffenheim",
    "Bayer Leverkusen": "Leverkusen",
    "SC Freiburg": "Freiburg",
    "FC Augsburg": "Augsburg",
    "1. FSV Mainz 05": "Mainz",
    "Union Berlin": "Union Berlin",
    "SV Werder Bremen": "Werder",
    "VfL Wolfsburg": "Wolfsburg",
    "1. FC Heidenheim": "Heidenheim",
    "FC St. Pauli": "St. Pauli",

    // === Japan J1 League ===
    "JEF United Chiba": "JEF",
    "Kashima Antlers": "Kashima Antlers",
    "FC Tokyo": "FC Tokyo",
    "Tokyo Verdy": "Tokyo Verdy",
    "Vissel Kobe": "Vissel Kobe",
    "Yokohama F. Marinos": "Yokohama FM",
    "Nagoya Grampus": "Nagoya",
    "Cerezo Osaka": "Cerezo Osaka",
    "Gamba Osaka": "Gamba Osaka",
    "Sanfrecce Hiroshima": "Sanfrecce",
    "Shimizu S-Pulse": "Shimizu",
    "Kyoto Sanga": "Kyoto",
    "Avispa Fukuoka": "Avispa",
    "Fagiano Okayama": "Okayama",
    "V-Varen Nagasaki": "Nagasaki",
    "Kashiwa Reysol": "Kashiwa",
    "Urawa Red Diamonds": "Urawa Reds",
    "Kawasaki Frontale": "Kawasaki",
    "Mito HollyHock": "Mito",
    "Machida Zelvia": "Machida",
    "Albirex Niigata": "Niigata",

    // === Netherlands Eredivisie ===
    "PSV Eindhoven": "PSV",
    "Feyenoord": "Feyenoord",
    "NEC Nijmegen": "NEC",
    "FC Twente": "Twente",
    "Ajax": "Ajax",
    "FC Utrecht": "Utrecht",
    "AZ Alkmaar": "AZ",
    "SC Heerenveen": "Heerenveen",
    "FC Groningen": "Groningen",
    "Sparta Rotterdam": "Sparta Rotterdam",
    "Fortuna Sittard": "Fortuna Sittard",
    "Go Ahead Eagles": "Go Ahead Eagles",
    "Excelsior": "Excelsior",
    "Telstar": "Telstar",
    "PEC Zwolle": "PEC Zwolle",
    "FC Volendam": "Volendam",
    "NAC Breda": "NAC",
    "Heracles Almelo": "Heracles",
    "SC Cambuur": "Cambuur",
    "ADO Den Haag": "Den Haag",
    "Willem II": "Willem II",
    "FC Dordrecht": "Dordrecht",
    "FC Emmen": "Emmen",
    "Vitesse": "Vitesse",

    // === Portugal Primeira Liga ===
    "FC Porto": "Porto",
    "Sporting CP": "SCP",
    "Benfica": "Benfica",
    "SC Braga": "Braga",
    "Famalicão": "Famalicão",
    "Gil Vicente": "Gil Vicente",
    "Moreirense": "Moreirense",
    "Arouca": "Arouca",
    "Vitória SC": "Vitória SC",
    "Estoril": "Estoril",
    "Rio Ave": "Rio Ave",
    "Santa Clara": "Santa Clara",
    "Nacional": "Nacional",
    "Estrela Amadora": "Estrela Amadora",
    "Casa Pia": "Casa Pia",
    "Tondela": "Tondela",
    "AVS": "AVS",

    // === Belgium Pro League ===
    "Union Saint-Gilloise": "Union",
    "Club Brugge": "Club Brugge",
    "Sint-Truiden": "STVV",
    "KAA Gent": "Gent",
    "KV Mechelen": "Mechelen",
    "RSC Anderlecht": "Anderlecht",
    "KRC Genk": "Genk",
    "Standard Liège": "Standard",
    "KVC Westerlo": "Westerlo",
    "Royal Antwerp": "Antwerp",
    "Charleroi": "Charleroi",
    "OH Leuven": "OH Leuven",
    "Zulte Waregem": "Zulte Waregem",
    "Cercle Brugge": "Cercle Brugge",
    "La Louvière": "La Louvière",
    "Dender": "Dender",

    // === France Ligue 1 ===
    "Paris Saint-Germain": "PSG",
    "RC Lens": "Lens",
    "LOSC Lille": "LOSC",
    "Olympique Lyonnais": "OL",
    "Olympique Marseille": "Marseille",
    "Stade Rennais": "Rennes",
    "AS Monaco": "Monaco",
    "RC Strasbourg": "Strasbourg",
    "Toulouse": "Toulouse",
    "FC Lorient": "Lorient",
    "Paris FC": "Paris FC",
    "Stade Brestois": "Brest",
    "Angers SCO": "Angers",
    "Le Havre": "Le Havre",
    "Auxerre": "Auxerre",
    "OGC Nice": "Nice",
    "FC Nantes": "Nantes",
    "FC Metz": "Metz",

    // === Italy Serie A ===
    "Inter Milan": "Inter",
    "Napoli": "Napoli",
    "AS Roma": "Roma",
    "Como": "Como",
    "AC Milan": "Milan",
    "Juventus": "Juventus",
    "Atalanta": "Atalanta",
    "Bologna": "Bologna",
    "Lazio": "Lazio",
    "Udinese": "Udinese",
    "Sassuolo": "Sassuolo",
    "Torino": "Torino",
    "Parma": "Parma",
    "Cagliari": "Cagliari",
    "Fiorentina": "Fiorentina",
    "Genoa": "Genoa",
    "Lecce": "Lecce",
    "Cremonese": "Cremonese",
    "Verona": "Verona",
    "Pisa": "Pisa",

    // === Chile Primera A ===
    "Colo-Colo": "Colo Colo",
    "Universidad de Chile": "U. De Chile",
    "Palestino": "Palestino",
    "Ñublense": "Nublense",
    "Universidad Católica": "U. Catolica",
    "Deportes Limache": "Limache",
    "Everton": "Everton",
    "Deportes Concepción": "D. Concepcion",
    "Coquimbo Unido": "Coquimbo",
    "La Serena": "La Serena",
    "O'Higgins": "O'Higgins",
    "Huachipato": "Huachipato",
    "Audax Italiano": "A. Italiano",
    "Universidad de Concepción": "U. De Concepcion",
    "Cobresal": "Cobresal",
    "Unión La Calera": "Union La Calera",

    // === WNBA ===
    "Indiana Fever": "Indiana Fever",
    "Atlanta Dream": "Atlanta Dream",
    "New York Liberty": "New York Liberty",
    "Washington Mystics": "Washington Mystics",
    "Chicago Sky": "Chicago Sky",
    "Portland Fire": "Portland Fire",
    "Toronto Tempo": "Toronto Tempo",
    "Connecticut Sun": "Connecticut Sun",
    "Minnesota Lynx": "Minnesota Lynx",
    "Las Vegas Aces": "Las Vegas Aces",
    "Golden State Valkyries": "Golden State Valkyries",
    "Dallas Wings": "Dallas Wings",
    "Los Angeles Sparks": "Los Angeles Sparks",
    "Phoenix Mercury": "Phoenix Mercury",
    "Seattle Storm": "Seattle Storm"
};

// ==================== TEAM NAME NORMALIZATION ====================

function normalizeTeamName(name) {
    if (!name) return name;
    
    // Trim whitespace
    let clean = name.trim();
    
    // Check if exact mapping exists
    if (TEAM_NAME_MAPPING[clean]) {
        return TEAM_NAME_MAPPING[clean];
    }
    
    // Common patterns to clean
    const patterns = [
        { find: / FC$/g, replace: '' },
        { find: / F\.C\.$/g, replace: '' },
        { find: / SC$/g, replace: '' },
        { find: / S\.C\.$/g, replace: '' },
        { find: / United$/g, replace: 'Utd' },
        { find: / Utd$/g, replace: '' },
        { find: / Athletic$/g, replace: '' },
        { find: / \(C\)$/g, replace: '' },
        { find: / \(A\)$/g, replace: '' },
        { find: / Atlético/g, replace: 'Atl.' },
        { find: / Deportivo/g, replace: 'Dep.' },
        { find: / Universitario/g, replace: 'Univ.' },
        { find: / Independiente/g, replace: 'Ind.' },
        { find: / Deportes/g, replace: 'Dep.' }
    ];
    
    patterns.forEach(p => {
        clean = clean.replace(p.find, p.replace);
    });
    
    // Trim again
    clean = clean.trim();
    
    return clean;
}

// ==================== NORMALIZE ALL TEAMS IN LEAGUES DATA ====================

function normalizeLeaguesData() {
    for (const [leagueName, league] of Object.entries(leaguesData)) {
        if (league.teams) {
            league.teams = league.teams.map(team => ({
                ...team,
                team: normalizeTeamName(team.team)
            }));
        }
        if (league.fixtures) {
            league.fixtures = league.fixtures.map(fixture => ({
                ...fixture,
                home: normalizeTeamName(fixture.home),
                away: normalizeTeamName(fixture.away)
            }));
        }
    }
}

// ==================== COMPLETE LEAGUES DATA ====================

const leaguesData = {

   

    // ============================================================
    //  ENGLAND
    // ============================================================

   "English Premier League": {
    "id": "english-premier-league",
    "logo": "england/premierleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Arsenal", "MP": 38, "MW": 26, "MD": 7, "ML": 5, "GF": 71, "GA": 27, "logo": "england/arsenal.png" },
      { "rank": 2, "team": "Man City", "MP": 38, "MW": 23, "MD": 9, "ML": 6, "GF": 77, "GA": 35, "logo": "england/mancity.png" },
      { "rank": 3, "team": "Man United", "MP": 38, "MW": 20, "MD": 11, "ML": 7, "GF": 69, "GA": 50, "logo": "england/manutd.png" },
      { "rank": 4, "team": "Aston Villa", "MP": 38, "MW": 19, "MD": 8, "ML": 11, "GF": 56, "GA": 49, "logo": "england/astonvilla.png" },
      { "rank": 5, "team": "Liverpool", "MP": 38, "MW": 17, "MD": 9, "ML": 12, "GF": 63, "GA": 53, "logo": "england/liverpool.png" },
      { "rank": 6, "team": "Bournemouth", "MP": 38, "MW": 13, "MD": 18, "ML": 7, "GF": 58, "GA": 54, "logo": "england/bournemouth.png" },
      { "rank": 7, "team": "Sunderland", "MP": 38, "MW": 14, "MD": 12, "ML": 12, "GF": 42, "GA": 48, "logo": "england/sunderland.png" },
      { "rank": 8, "team": "Brighton", "MP": 38, "MW": 14, "MD": 11, "ML": 13, "GF": 52, "GA": 46, "logo": "england/brighton.png" },
      { "rank": 9, "team": "Brentford", "MP": 38, "MW": 14, "MD": 11, "ML": 13, "GF": 55, "GA": 52, "logo": "england/brentford.png" },
      { "rank": 10, "team": "Chelsea", "MP": 38, "MW": 14, "MD": 10, "ML": 14, "GF": 58, "GA": 52, "logo": "england/chelsea.png" },
      { "rank": 11, "team": "Fulham", "MP": 38, "MW": 15, "MD": 7, "ML": 16, "GF": 47, "GA": 51, "logo": "england/fulham.png" },
      { "rank": 12, "team": "Newcastle", "MP": 38, "MW": 14, "MD": 7, "ML": 17, "GF": 53, "GA": 55, "logo": "england/newcastle.png" },
      { "rank": 13, "team": "Everton", "MP": 38, "MW": 13, "MD": 10, "ML": 15, "GF": 47, "GA": 50, "logo": "england/everton.png" },
      { "rank": 14, "team": "Leeds", "MP": 38, "MW": 11, "MD": 14, "ML": 13, "GF": 49, "GA": 56, "logo": "england/leeds.png" },
      { "rank": 15, "team": "Palace", "MP": 38, "MW": 11, "MD": 12, "ML": 15, "GF": 41, "GA": 51, "logo": "england/palace.png" },
      { "rank": 16, "team": "Nottm Forest", "MP": 38, "MW": 11, "MD": 11, "ML": 16, "GF": 48, "GA": 51, "logo": "england/nottmforest.png" },
      { "rank": 17, "team": "Spurs", "MP": 38, "MW": 10, "MD": 11, "ML": 17, "GF": 48, "GA": 57, "logo": "england/spurs.png" },
      { "rank": 18, "team": "West Ham", "MP": 38, "MW": 10, "MD": 9, "ML": 19, "GF": 46, "GA": 65, "logo": "england/westham.png" },
      { "rank": 19, "team": "Burnley", "MP": 38, "MW": 4, "MD": 10, "ML": 24, "GF": 38, "GA": 75, "logo": "england/burnley.png" },
      { "rank": 20, "team": "Wolves", "MP": 38, "MW": 3, "MD": 11, "ML": 24, "GF": 27, "GA": 68, "logo": "england/wolves.png" }
    ],
    "fixtures": [
{ "home": "Brentford", "away": "Newcastle", "date": "2026-12-19" },
      { "home": "Bournemouth", "away": "Coventry", "date": "2026-12-19" },
      { "home": "Leeds", "away": "Fulham", "date": "2026-12-19" },
      { "home": "Man City", "away": "Hull", "date": "2026-12-19" },
      { "home": "Liverpool", "away": "Spurs", "date": "2026-12-19" },
      { "home": "Sunderland", "away": "Palace", "date": "2026-12-20" },
      { "home": "Brighton", "away": "Ipswich Town", "date": "2026-12-20" },
      { "home": "Nottm Forest", "away": "Everton", "date": "2026-12-20" },
      { "home": "Arsenal", "away": "Man Utd", "date": "2026-12-20" },
      { "home": "Chelsea", "away": "Aston Villa", "date": "2026-12-21" },
      { "home": "Aston Villa", "away": "Leeds", "date": "2026-12-26" },
      { "home": "Ipswich Town", "away": "Brentford", "date": "2026-12-26" },
      { "home": "Everton", "away": "Sunderland", "date": "2026-12-26" },
      { "home": "Spurs", "away": "Bournemouth", "date": "2026-12-26" },
      { "home": "Fulham", "away": "Brighton", "date": "2026-12-26" },
      { "home": "Hull", "away": "Liverpool", "date": "2026-12-26" },
      { "home": "Newcastle", "away": "Man City", "date": "2026-12-26" },
      { "home": "Coventry", "away": "Chelsea", "date": "2026-12-27" },
      { "home": "Man Utd", "away": "Nottm Forest", "date": "2026-12-27" },
      { "home": "Palace", "away": "Arsenal", "date": "2026-12-27" },
      { "home": "Hull", "away": "Leeds", "date": "2026-12-29" },
      { "home": "Spurs", "away": "Brighton", "date": "2026-12-29" },
      { "home": "Everton", "away": "Man City", "date": "2026-12-29" },
      { "home": "Palace", "away": "Bournemouth", "date": "2026-12-30" },
      { "home": "Coventry", "away": "Brentford", "date": "2026-12-30" },
      { "home": "Fulham", "away": "Arsenal", "date": "2026-12-30" },
      { "home": "Man Utd", "away": "Sunderland", "date": "2026-12-30" },
      { "home": "Newcastle", "away": "Nottm Forest", "date": "2026-12-30" },
      { "home": "Aston Villa", "away": "Liverpool", "date": "2026-12-30" },
      { "home": "Ipswich Town", "away": "Chelsea", "date": "2026-12-30" },
      { "home": "Leeds", "away": "Everton", "date": "2027-01-01" },
      { "home": "Brighton", "away": "Man Utd", "date": "2027-01-02" },
      { "home": "Sunderland", "away": "Hull", "date": "2027-01-02" },
      { "home": "Arsenal", "away": "Ipswich Town", "date": "2027-01-02" },
      { "home": "Liverpool", "away": "Coventry", "date": "2027-01-02" },
      { "home": "Brentford", "away": "Palace", "date": "2027-01-02" },
      { "home": "Nottm Forest", "away": "Fulham", "date": "2027-01-02" },
      { "home": "Bournemouth", "away": "Aston Villa", "date": "2027-01-02" },
      { "home": "Chelsea", "away": "Newcastle", "date": "2027-01-03" },
      { "home": "Man City", "away": "Spurs", "date": "2027-01-03" },
      { "home": "Nottm Forest", "away": "Hull", "date": "2027-01-05" },
      { "home": "Arsenal", "away": "Brentford", "date": "2027-01-05" },
      { "home": "Brighton", "away": "Bournemouth", "date": "2027-01-05" },
      { "home": "Everton", "away": "Aston Villa", "date": "2027-01-05" },
      { "home": "Sunderland", "away": "Liverpool", "date": "2027-01-05" },
      { "home": "Ipswich Town", "away": "Coventry", "date": "2027-01-06" },
      { "home": "Fulham", "away": "Spurs", "date": "2027-01-06" },
      { "home": "Palace", "away": "Chelsea", "date": "2027-01-06" },
      { "home": "Leeds", "away": "Man City", "date": "2027-01-06" },
      { "home": "Man Utd", "away": "Newcastle", "date": "2027-01-07" },
      { "home": "Coventry", "away": "Everton", "date": "2027-01-16" },
      { "home": "Liverpool", "away": "Palace", "date": "2027-01-16" },
      { "home": "Newcastle", "away": "Fulham", "date": "2027-01-16" },
      { "home": "Hull", "away": "Arsenal", "date": "2027-01-16" },
      { "home": "Man City", "away": "Nottm Forest", "date": "2027-01-16" },
      { "home": "Chelsea", "away": "Sunderland", "date": "2027-01-16" },
      { "home": "Aston Villa", "away": "Man Utd", "date": "2027-01-16" },
      { "home": "Bournemouth", "away": "Ipswich Town", "date": "2027-01-17" },
      { "home": "Spurs", "away": "Leeds", "date": "2027-01-17" },
      { "home": "Brentford", "away": "Brighton", "date": "2027-01-18" },
      { "home": "Ipswich Town", "away": "Hull", "date": "2027-01-23" },
      { "home": "Fulham", "away": "Aston Villa", "date": "2027-01-23" },
      { "home": "Arsenal", "away": "Newcastle", "date": "2027-01-23" },
      { "home": "Brighton", "away": "Man City", "date": "2027-01-23" },
      { "home": "Palace", "away": "Spurs", "date": "2027-01-24" },
      { "home": "Sunderland", "away": "Coventry", "date": "2027-01-24" },
      { "home": "Everton", "away": "Brentford", "date": "2027-01-24" },
      { "home": "Nottm Forest", "away": "Bournemouth", "date": "2027-01-24" },
      { "home": "Man Utd", "away": "Liverpool", "date": "2027-01-24" },
      { "home": "Leeds", "away": "Chelsea", "date": "2027-01-25" },
      { "home": "Liverpool", "away": "Everton", "date": "2027-01-30" },
      { "home": "Newcastle", "away": "Brighton", "date": "2027-01-30" },
      { "home": "Aston Villa", "away": "Ipswich Town", "date": "2027-01-30" },
      { "home": "Chelsea", "away": "Nottm Forest", "date": "2027-01-30" },
      { "home": "Spurs", "away": "Sunderland", "date": "2027-01-31" },
      { "home": "Hull", "away": "Palace", "date": "2027-01-31" },
      { "home": "Coventry", "away": "Leeds", "date": "2027-01-31" },
      { "home": "Bournemouth", "away": "Fulham", "date": "2027-01-31" },
      { "home": "Man City", "away": "Arsenal", "date": "2027-01-31" },
      { "home": "Brentford", "away": "Man Utd", "date": "2027-02-01" }
    ]
  },
	
	 // ============================================================
    //  Spain
    // ============================================================

    "Spanish La Liga": {
    "id": "spanish-la-liga",
    "logo": "spain/laliga.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Barcelona", "MP": 38, "MW": 31, "MD": 1, "ML": 6, "GF": 95, "GA": 36, "logo": "spain/barcelona.png" },
      { "rank": 2, "team": "Real Madrid", "MP": 38, "MW": 27, "MD": 5, "ML": 6, "GF": 77, "GA": 35, "logo": "spain/realmadrid.png" },
      { "rank": 3, "team": "Villarreal", "MP": 38, "MW": 22, "MD": 6, "ML": 10, "GF": 72, "GA": 46, "logo": "spain/villarreal.png" },
      { "rank": 4, "team": "Atlético Madrid", "MP": 38, "MW": 21, "MD": 6, "ML": 11, "GF": 62, "GA": 44, "logo": "spain/atleticomadrid.png" },
      { "rank": 5, "team": "Betis", "MP": 38, "MW": 15, "MD": 15, "ML": 8, "GF": 59, "GA": 48, "logo": "spain/betis.png" },
      { "rank": 6, "team": "Celta", "MP": 38, "MW": 14, "MD": 12, "ML": 12, "GF": 53, "GA": 48, "logo": "spain/celta.png" },
      { "rank": 7, "team": "Getafe", "MP": 38, "MW": 15, "MD": 6, "ML": 17, "GF": 32, "GA": 38, "logo": "spain/getafe.png" },
      { "rank": 8, "team": "Rayo Vallecano", "MP": 38, "MW": 12, "MD": 14, "ML": 12, "GF": 41, "GA": 44, "logo": "spain/rayovallecano.png" },
      { "rank": 9, "team": "Valencia", "MP": 38, "MW": 13, "MD": 10, "ML": 15, "GF": 46, "GA": 55, "logo": "spain/valencia.png" },
      { "rank": 10, "team": "Real Sociedad", "MP": 38, "MW": 11, "MD": 13, "ML": 14, "GF": 59, "GA": 61, "logo": "spain/realsociedad.png" },
      { "rank": 11, "team": "Espanyol", "MP": 38, "MW": 12, "MD": 10, "ML": 16, "GF": 43, "GA": 55, "logo": "spain/espanyol.png" },
      { "rank": 12, "team": "Athletic", "MP": 38, "MW": 13, "MD": 6, "ML": 19, "GF": 43, "GA": 58, "logo": "spain/athletic.png" },
      { "rank": 13, "team": "Sevilla", "MP": 38, "MW": 12, "MD": 7, "ML": 19, "GF": 46, "GA": 60, "logo": "spain/sevilla.png" },
      { "rank": 14, "team": "Alavés", "MP": 38, "MW": 11, "MD": 10, "ML": 17, "GF": 44, "GA": 56, "logo": "spain/alaves.png" },
      { "rank": 15, "team": "Elche", "MP": 38, "MW": 10, "MD": 13, "ML": 15, "GF": 49, "GA": 57, "logo": "spain/elche.png" },
      { "rank": 16, "team": "Levante", "MP": 38, "MW": 11, "MD": 9, "ML": 18, "GF": 47, "GA": 61, "logo": "spain/levante.png" },
      { "rank": 17, "team": "Osasuna", "MP": 38, "MW": 11, "MD": 9, "ML": 18, "GF": 44, "GA": 50, "logo": "spain/osasuna.png" },
      { "rank": 18, "team": "Mallorca", "MP": 38, "MW": 11, "MD": 9, "ML": 18, "GF": 47, "GA": 57, "logo": "spain/mallorca.png" },
      { "rank": 19, "team": "Girona", "MP": 38, "MW": 9, "MD": 14, "ML": 15, "GF": 39, "GA": 55, "logo": "spain/girona.png" },
      { "rank": 20, "team": "Real Oviedo", "MP": 38, "MW": 6, "MD": 11, "ML": 21, "GF": 26, "GA": 60, "logo": "spain/realoviedo.png" }
    ],
    "fixtures": [
      { "home": "Valencia", "away": "Espanyol", "date": "2026-12-20" },
      { "home": "Barcelona", "away": "Real Sociedad", "date": "2026-12-20" },
      { "home": "Rayo Vallecano", "away": "Málaga", "date": "2026-12-20" },
      { "home": "Deportivo", "away": "Real Madrid", "date": "2026-12-20" },
      { "home": "Alavés", "away": "Elche", "date": "2026-12-20" },
      { "home": "Celta", "away": "Atlético Madrid", "date": "2026-12-20" },
      { "home": "Getafe", "away": "Levante", "date": "2026-12-20" },
      { "home": "Osasuna", "away": "Villarreal", "date": "2026-12-20" },
      { "home": "Athletic", "away": "Betis", "date": "2026-12-20" },
      { "home": "Sevilla", "away": "Racing Santander", "date": "2026-12-20" }
    ]
  },
    // ============================================================
    //  GERMANY
    // ============================================================

   "German Bundesliga": {
    "id": "german-bundesliga",
    "logo": "germany/bundesliga.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Bayern", "MP": 34, "MW": 28, "MD": 5, "ML": 1, "GF": 122, "GA": 36, "logo": "germany/bayern.png" },
      { "rank": 2, "team": "Dortmund", "MP": 34, "MW": 22, "MD": 7, "ML": 5, "GF": 70, "GA": 34, "logo": "germany/dortmund.png" },
      { "rank": 3, "team": "RB Leipzig", "MP": 34, "MW": 20, "MD": 5, "ML": 9, "GF": 66, "GA": 47, "logo": "germany/rbleipzig.png" },
      { "rank": 4, "team": "VfB Stuttgart", "MP": 34, "MW": 18, "MD": 8, "ML": 8, "GF": 71, "GA": 49, "logo": "germany/stuttgart.png" },
      { "rank": 5, "team": "Hoffenheim", "MP": 34, "MW": 18, "MD": 7, "ML": 9, "GF": 65, "GA": 52, "logo": "germany/hoffenheim.png" },
      { "rank": 6, "team": "Leverkusen", "MP": 34, "MW": 17, "MD": 8, "ML": 9, "GF": 68, "GA": 47, "logo": "germany/leverkusen.png" },
      { "rank": 7, "team": "Freiburg", "MP": 34, "MW": 13, "MD": 8, "ML": 13, "GF": 51, "GA": 57, "logo": "germany/freiburg.png" },
      { "rank": 8, "team": "Eintracht Frankfurt", "MP": 34, "MW": 11, "MD": 11, "ML": 12, "GF": 61, "GA": 65, "logo": "germany/eintrachtfrankfurt.png" },
      { "rank": 9, "team": "Augsburg", "MP": 34, "MW": 12, "MD": 7, "ML": 15, "GF": 45, "GA": 61, "logo": "germany/augsburg.png" },
      { "rank": 10, "team": "Mainz", "MP": 34, "MW": 10, "MD": 10, "ML": 14, "GF": 44, "GA": 53, "logo": "germany/mainz.png" },
      { "rank": 11, "team": "Union Berlin", "MP": 34, "MW": 10, "MD": 9, "ML": 15, "GF": 44, "GA": 58, "logo": "germany/unionberlin.png" },
      { "rank": 12, "team": "Mönchengladbach", "MP": 34, "MW": 9, "MD": 11, "ML": 14, "GF": 42, "GA": 53, "logo": "germany/monchengladbach.png" },
      { "rank": 13, "team": "Hamburg", "MP": 34, "MW": 9, "MD": 11, "ML": 14, "GF": 40, "GA": 54, "logo": "germany/hamburg.png" },
      { "rank": 14, "team": "Köln", "MP": 34, "MW": 7, "MD": 11, "ML": 16, "GF": 49, "GA": 63, "logo": "germany/koln.png" },
      { "rank": 15, "team": "Werder", "MP": 34, "MW": 8, "MD": 8, "ML": 18, "GF": 37, "GA": 60, "logo": "germany/werder.png" },
      { "rank": 16, "team": "Wolfsburg", "MP": 34, "MW": 7, "MD": 8, "ML": 19, "GF": 45, "GA": 69, "logo": "germany/wolfsburg.png" },
      { "rank": 17, "team": "Heidenheim", "MP": 34, "MW": 6, "MD": 8, "ML": 20, "GF": 41, "GA": 72, "logo": "germany/heidenheim.png" },
      { "rank": 18, "team": "St. Pauli", "MP": 34, "MW": 6, "MD": 8, "ML": 20, "GF": 29, "GA": 60, "logo": "germany/stpauli.png" }
    ],
    "fixtures": [
      { "home": "Leverkusen", "away": "Eintracht Frankfurt", "date": "2026-12-19" },
      { "home": "Mainz", "away": "Köln", "date": "2026-12-19" },
      { "home": "Augsburg", "away": "Paderborn", "date": "2026-12-19" },
      { "home": "SV Elversberg", "away": "Hamburg", "date": "2026-12-19" },
      { "home": "RB Leipzig", "away": "Dortmund", "date": "2026-12-19" },
      { "home": "Freiburg", "away": "VfB Stuttgart", "date": "2026-12-20" },
      { "home": "Union Berlin", "away": "Hoffenheim", "date": "2026-12-20" },
      { "home": "Schalke", "away": "Mönchengladbach", "date": "2026-12-20" },
      { "home": "Dortmund", "away": "Mainz", "date": "2027-01-08" },
      { "home": "Hoffenheim", "away": "SV Elversberg", "date": "2027-01-09" },
      { "home": "Paderborn", "away": "RB Leipzig", "date": "2027-01-09" },
      { "home": "Eintracht Frankfurt", "away": "Schalke", "date": "2027-01-09" },
      { "home": "Köln", "away": "Freiburg", "date": "2027-01-09" },
      { "home": "VfB Stuttgart", "away": "Augsburg", "date": "2027-01-09" },
      { "home": "Mönchengladbach", "away": "Bayern", "date": "2027-01-09" },
      { "home": "Werder", "away": "Union Berlin", "date": "2027-01-10" },
      { "home": "Hamburg", "away": "Leverkusen", "date": "2027-01-10" },
      { "home": "RB Leipzig", "away": "VfB Stuttgart", "date": "2027-01-12" },
      { "home": "Mainz", "away": "Hoffenheim", "date": "2027-01-12" },
      { "home": "Köln", "away": "Dortmund", "date": "2027-01-12" },
      { "home": "Augsburg", "away": "Mönchengladbach", "date": "2027-01-12" },
      { "home": "SV Elversberg", "away": "Eintracht Frankfurt", "date": "2027-01-13" },
      { "home": "Union Berlin", "away": "Paderborn", "date": "2027-01-13" },
      { "home": "Freiburg", "away": "Hamburg", "date": "2027-01-13" },
      { "home": "Bayern", "away": "Leverkusen", "date": "2027-01-13" },
      { "home": "Schalke", "away": "Werder", "date": "2027-01-14" },
      { "home": "VfB Stuttgart", "away": "Mainz", "date": "2027-01-15" },
      { "home": "Hamburg", "away": "Augsburg", "date": "2027-01-16" },
      { "home": "Mönchengladbach", "away": "Union Berlin", "date": "2027-01-16" },
      { "home": "Dortmund", "away": "Freiburg", "date": "2027-01-16" },
      { "home": "Hoffenheim", "away": "RB Leipzig", "date": "2027-01-16" },
      { "home": "Paderborn", "away": "Köln", "date": "2027-01-16" },
      { "home": "Eintracht Frankfurt", "away": "Bayern", "date": "2027-01-16" },
      { "home": "Werder", "away": "SV Elversberg", "date": "2027-01-17" },
      { "home": "Leverkusen", "away": "Schalke", "date": "2027-01-17" }
    ]
  },

    // ============================================================
    //  ITALY
    // ============================================================

   "Italian Serie A": {
    "id": "italian-serie-a",
    "logo": "italy/seriea.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Inter", "MP": 38, "MW": 27, "MD": 6, "ML": 5, "GF": 89, "GA": 35, "logo": "italy/inter.png" },
      { "rank": 2, "team": "Napoli", "MP": 38, "MW": 23, "MD": 7, "ML": 8, "GF": 58, "GA": 36, "logo": "italy/napoli.png" },
      { "rank": 3, "team": "Roma", "MP": 38, "MW": 23, "MD": 4, "ML": 11, "GF": 59, "GA": 31, "logo": "italy/roma.png" },
      { "rank": 4, "team": "Como", "MP": 38, "MW": 20, "MD": 11, "ML": 7, "GF": 65, "GA": 29, "logo": "italy/como.png" },
      { "rank": 5, "team": "Milan", "MP": 38, "MW": 20, "MD": 10, "ML": 8, "GF": 53, "GA": 35, "logo": "italy/milan.png" },
      { "rank": 6, "team": "Juventus", "MP": 38, "MW": 19, "MD": 12, "ML": 7, "GF": 61, "GA": 34, "logo": "italy/juventus.png" },
      { "rank": 7, "team": "Atalanta", "MP": 38, "MW": 15, "MD": 14, "ML": 9, "GF": 51, "GA": 36, "logo": "italy/atalanta.png" },
      { "rank": 8, "team": "Bologna", "MP": 38, "MW": 16, "MD": 8, "ML": 14, "GF": 49, "GA": 46, "logo": "italy/bologna.png" },
      { "rank": 9, "team": "Lazio", "MP": 38, "MW": 14, "MD": 12, "ML": 12, "GF": 41, "GA": 40, "logo": "italy/lazio.png" },
      { "rank": 10, "team": "Udinese", "MP": 38, "MW": 14, "MD": 8, "ML": 16, "GF": 45, "GA": 48, "logo": "italy/udinese.png" },
      { "rank": 11, "team": "Sassuolo", "MP": 38, "MW": 14, "MD": 7, "ML": 17, "GF": 46, "GA": 50, "logo": "italy/sassuolo.png" },
      { "rank": 12, "team": "Torino", "MP": 38, "MW": 12, "MD": 9, "ML": 17, "GF": 44, "GA": 63, "logo": "italy/torino.png" },
      { "rank": 13, "team": "Parma", "MP": 38, "MW": 11, "MD": 12, "ML": 15, "GF": 28, "GA": 46, "logo": "italy/parma.png" },
      { "rank": 14, "team": "Cagliari", "MP": 38, "MW": 11, "MD": 10, "ML": 17, "GF": 40, "GA": 53, "logo": "italy/cagliari.png" },
      { "rank": 15, "team": "Fiorentina", "MP": 38, "MW": 9, "MD": 15, "ML": 14, "GF": 41, "GA": 50, "logo": "italy/fiorentina.png" },
      { "rank": 16, "team": "Genoa", "MP": 38, "MW": 10, "MD": 11, "ML": 17, "GF": 41, "GA": 51, "logo": "italy/genoa.png" },
      { "rank": 17, "team": "Lecce", "MP": 38, "MW": 10, "MD": 8, "ML": 20, "GF": 28, "GA": 50, "logo": "italy/lecce.png" },
      { "rank": 18, "team": "Cremonese", "MP": 38, "MW": 8, "MD": 10, "ML": 20, "GF": 32, "GA": 57, "logo": "italy/cremonese.png" },
      { "rank": 19, "team": "Verona", "MP": 38, "MW": 3, "MD": 12, "ML": 23, "GF": 25, "GA": 61, "logo": "italy/verona.png" },
      { "rank": 20, "team": "Pisa", "MP": 38, "MW": 2, "MD": 12, "ML": 24, "GF": 26, "GA": 71, "logo": "italy/pisa.png" }
    ],
    "fixtures": [
      { "home": "Sassuolo", "away": "Parma", "date": "2026-12-19" },
      { "home": "Milan", "away": "Como", "date": "2026-12-19" },
      { "home": "Roma", "away": "Juventus", "date": "2026-12-19" },
      { "home": "Fiorentina", "away": "Bologna", "date": "2026-12-20" },
      { "home": "Venezia", "away": "Monza", "date": "2026-12-20" },
      { "home": "Torino", "away": "Cagliari", "date": "2026-12-20" },
      { "home": "Genoa", "away": "Udinese", "date": "2026-12-20" },
      { "home": "Atalanta", "away": "Napoli", "date": "2026-12-20" },
      { "home": "Cagliari", "away": "Genoa", "date": "2027-01-02" },
      { "home": "Torino", "away": "Venezia", "date": "2027-01-02" },
      { "home": "Fiorentina", "away": "Lazio", "date": "2027-01-02" },
      { "home": "Roma", "away": "Frosinone", "date": "2027-01-02" },
      { "home": "Monza", "away": "Milan", "date": "2027-01-02" },
      { "home": "Inter", "away": "Sassuolo", "date": "2027-01-03" },
      { "home": "Como", "away": "Lecce", "date": "2027-01-03" },
      { "home": "Udinese", "away": "Atalanta", "date": "2027-01-03" },
      { "home": "Parma", "away": "Napoli", "date": "2027-01-03" },
      { "home": "Bologna", "away": "Juventus", "date": "2027-01-03" },
      { "home": "Genoa", "away": "Monza", "date": "2027-01-05" },
      { "home": "Venezia", "away": "Roma", "date": "2027-01-05" },
      { "home": "Milan", "away": "Fiorentina", "date": "2027-01-05" },
      { "home": "Juventus", "away": "Torino", "date": "2027-01-06" },
      { "home": "Frosinone", "away": "Bologna", "date": "2027-01-06" },
      { "home": "Lecce", "away": "Parma", "date": "2027-01-06" },
      { "home": "Atalanta", "away": "Como", "date": "2027-01-06" },
      { "home": "Lazio", "away": "Inter", "date": "2027-01-06" },
      { "home": "Sassuolo", "away": "Udinese", "date": "2027-01-07" },
      { "home": "Napoli", "away": "Cagliari", "date": "2027-01-07" },
      { "home": "Monza", "away": "Frosinone", "date": "2027-01-09" },
      { "home": "Roma", "away": "Milan", "date": "2027-01-09" },
      { "home": "Bologna", "away": "Genoa", "date": "2027-01-09" },
      { "home": "Como", "away": "Lazio", "date": "2027-01-10" },
      { "home": "Parma", "away": "Venezia", "date": "2027-01-10" },
      { "home": "Fiorentina", "away": "Lecce", "date": "2027-01-10" },
      { "home": "Torino", "away": "Atalanta", "date": "2027-01-10" },
      { "home": "Inter", "away": "Juventus", "date": "2027-01-10" },
      { "home": "Cagliari", "away": "Sassuolo", "date": "2027-01-11" },
      { "home": "Udinese", "away": "Napoli", "date": "2027-01-11" },
      { "home": "Lecce", "away": "Udinese", "date": "2027-01-17" },
      { "home": "Juventus", "away": "Genoa", "date": "2027-01-17" },
      { "home": "Milan", "away": "Torino", "date": "2027-01-17" },
      { "home": "Parma", "away": "Inter", "date": "2027-01-17" },
      { "home": "Napoli", "away": "Fiorentina", "date": "2027-01-17" },
      { "home": "Cagliari", "away": "Como", "date": "2027-01-17" },
      { "home": "Lazio", "away": "Bologna", "date": "2027-01-17" },
      { "home": "Atalanta", "away": "Roma", "date": "2027-01-17" },
      { "home": "Venezia", "away": "Frosinone", "date": "2027-01-17" },
      { "home": "Sassuolo", "away": "Monza", "date": "2027-01-17" }
    ]
  },

    // ============================================================
    //  FRANCE
    // ============================================================

   "French Ligue 1": {
    "id": "french-ligue-1",
    "logo": "france/ligue1.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "PSG", "MP": 34, "MW": 24, "MD": 4, "ML": 6, "GF": 74, "GA": 29, "logo": "france/psg.png" },
      { "rank": 2, "team": "Lens", "MP": 34, "MW": 22, "MD": 4, "ML": 8, "GF": 66, "GA": 35, "logo": "france/lens.png" },
      { "rank": 3, "team": "LOSC", "MP": 34, "MW": 18, "MD": 7, "ML": 9, "GF": 52, "GA": 37, "logo": "france/losc.png" },
      { "rank": 4, "team": "OL", "MP": 34, "MW": 18, "MD": 6, "ML": 10, "GF": 53, "GA": 40, "logo": "france/ol.png" },
      { "rank": 5, "team": "Marseille", "MP": 34, "MW": 18, "MD": 5, "ML": 11, "GF": 63, "GA": 45, "logo": "france/marseille.png" },
      { "rank": 6, "team": "Rennes", "MP": 34, "MW": 17, "MD": 8, "ML": 9, "GF": 59, "GA": 50, "logo": "france/rennes.png" },
      { "rank": 7, "team": "Monaco", "MP": 34, "MW": 16, "MD": 6, "ML": 12, "GF": 60, "GA": 54, "logo": "france/monaco.png" },
      { "rank": 8, "team": "Strasbourg", "MP": 34, "MW": 15, "MD": 8, "ML": 11, "GF": 58, "GA": 47, "logo": "france/strasbourg.png" },
      { "rank": 9, "team": "Toulouse", "MP": 34, "MW": 12, "MD": 9, "ML": 13, "GF": 47, "GA": 46, "logo": "france/toulouse.png" },
      { "rank": 10, "team": "Lorient", "MP": 34, "MW": 11, "MD": 12, "ML": 11, "GF": 48, "GA": 51, "logo": "france/lorient.png" },
      { "rank": 11, "team": "Paris FC", "MP": 34, "MW": 11, "MD": 11, "ML": 12, "GF": 47, "GA": 50, "logo": "france/parisfc.png" },
      { "rank": 12, "team": "Brest", "MP": 34, "MW": 10, "MD": 9, "ML": 15, "GF": 43, "GA": 55, "logo": "france/brest.png" },
      { "rank": 13, "team": "Angers", "MP": 34, "MW": 9, "MD": 9, "ML": 16, "GF": 29, "GA": 48, "logo": "france/angers.png" },
      { "rank": 14, "team": "Le Havre", "MP": 34, "MW": 7, "MD": 14, "ML": 13, "GF": 32, "GA": 44, "logo": "france/lehavre.png" },
      { "rank": 15, "team": "Auxerre", "MP": 34, "MW": 8, "MD": 10, "ML": 16, "GF": 34, "GA": 44, "logo": "france/auxerre.png" },
      { "rank": 16, "team": "Nice", "MP": 34, "MW": 7, "MD": 11, "ML": 16, "GF": 37, "GA": 60, "logo": "france/nice.png" },
      { "rank": 17, "team": "Nantes", "MP": 34, "MW": 5, "MD": 9, "ML": 20, "GF": 29, "GA": 52, "logo": "france/nantes.png" },
      { "rank": 18, "team": "Metz", "MP": 34, "MW": 3, "MD": 8, "ML": 23, "GF": 32, "GA": 76, "logo": "france/metz.png" }
    ],
    "fixtures":[
    { "home": "Brest", "away": "Marseille", "date": "2027-01-02" },
      { "home": "Troyes", "away": "Rennes", "date": "2027-01-02" },
      { "home": "Lorient", "away": "Auxerre", "date": "2027-01-02" },
      { "home": "Toulouse", "away": "Angers", "date": "2027-01-02" },
      { "home": "Monaco", "away": "Nice", "date": "2027-01-02" },
      { "home": "Le Mans", "away": "OL", "date": "2027-01-03" },
      { "home": "Paris FC", "away": "Le Havre", "date": "2027-01-03" },
      { "home": "LOSC", "away": "Strasbourg", "date": "2027-01-03" },
      { "home": "Lens", "away": "PSG", "date": "2027-01-03" },
      { "home": "Marseille", "away": "LOSC", "date": "2027-01-15" },
      { "home": "Angers", "away": "PSG", "date": "2027-01-16" },
      { "home": "Auxerre", "away": "Troyes", "date": "2027-01-16" },
      { "home": "Strasbourg", "away": "Le Mans", "date": "2027-01-16" },
      { "home": "Rennes", "away": "Lens", "date": "2027-01-16" },
      { "home": "Nice", "away": "Le Havre", "date": "2027-01-16" },
      { "home": "Paris FC", "away": "Toulouse", "date": "2027-01-17" },
      { "home": "Monaco", "away": "Brest", "date": "2027-01-17" },
      { "home": "OL", "away": "Lorient", "date": "2027-01-17" },
      { "home": "Troyes", "away": "Monaco", "date": "2027-01-22" },
      { "home": "LOSC", "away": "Paris FC", "date": "2027-01-23" },
      { "home": "PSG", "away": "Auxerre", "date": "2027-01-23" },
      { "home": "Toulouse", "away": "Nice", "date": "2027-01-23" },
      { "home": "Le Mans", "away": "Angers", "date": "2027-01-23" },
      { "home": "Lens", "away": "Brest", "date": "2027-01-23" },
      { "home": "Le Havre", "away": "Rennes", "date": "2027-01-24" },
      { "home": "Lorient", "away": "Marseille", "date": "2027-01-24" },
      { "home": "Strasbourg", "away": "OL", "date": "2027-01-24" },
      { "home": "Brest", "away": "Strasbourg", "date": "2027-01-29" },
      { "home": "Monaco", "away": "PSG", "date": "2027-01-30" },
      { "home": "Toulouse", "away": "Lens", "date": "2027-01-30" },
      { "home": "Le Mans", "away": "Nice", "date": "2027-01-30" },
      { "home": "Angers", "away": "Le Havre", "date": "2027-01-30" },
      { "home": "Paris FC", "away": "Auxerre", "date": "2027-01-30" },
      { "home": "Rennes", "away": "Lorient", "date": "2027-01-31" },
      { "home": "Marseille", "away": "Troyes", "date": "2027-01-31" },
      { "home": "OL", "away": "LOSC", "date": "2027-01-31" }
	  ]
  },
  

  
    // ============================================================
    //  NETHERLANDS - EREDIVISIE
    // ============================================================

  "Netherlands Eredivisie": {
    "id": "netherlands-eredivisie",
    "logo": "netherlands/eredivisie.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "PSV", "MP": 34, "MW": 27, "MD": 3, "ML": 4, "GF": 101, "GA": 45, "logo": "netherlands/psv.png" },
      { "rank": 2, "team": "Feyenoord", "MP": 34, "MW": 19, "MD": 8, "ML": 7, "GF": 70, "GA": 44, "logo": "netherlands/feyenoord.png" },
      { "rank": 3, "team": "NEC", "MP": 34, "MW": 16, "MD": 11, "ML": 7, "GF": 77, "GA": 53, "logo": "netherlands/nec.png" },
      { "rank": 4, "team": "Twente", "MP": 34, "MW": 15, "MD": 13, "ML": 6, "GF": 59, "GA": 40, "logo": "netherlands/twente.png" },
      { "rank": 5, "team": "Ajax", "MP": 34, "MW": 14, "MD": 14, "ML": 6, "GF": 62, "GA": 41, "logo": "netherlands/ajax.png" },
      { "rank": 6, "team": "Utrecht", "MP": 34, "MW": 15, "MD": 8, "ML": 11, "GF": 55, "GA": 42, "logo": "netherlands/utrecht.png" },
      { "rank": 7, "team": "AZ Alkmaar", "MP": 34, "MW": 14, "MD": 10, "ML": 10, "GF": 58, "GA": 51, "logo": "netherlands/azalkmaar.png" },
      { "rank": 8, "team": "Heerenveen", "MP": 34, "MW": 14, "MD": 9, "ML": 11, "GF": 57, "GA": 53, "logo": "netherlands/heerenveen.png" },
      { "rank": 9, "team": "Groningen", "MP": 34, "MW": 14, "MD": 6, "ML": 14, "GF": 49, "GA": 45, "logo": "netherlands/groningen.png" },
      { "rank": 10, "team": "Sparta Rotterdam", "MP": 34, "MW": 12, "MD": 7, "ML": 15, "GF": 40, "GA": 62, "logo": "netherlands/spartarotterdam.png" },
      { "rank": 11, "team": "Fortuna Sittard", "MP": 34, "MW": 11, "MD": 6, "ML": 17, "GF": 49, "GA": 63, "logo": "netherlands/fortunasittard.png" },
      { "rank": 12, "team": "Go Ahead Eagles", "MP": 34, "MW": 8, "MD": 14, "ML": 12, "GF": 54, "GA": 53, "logo": "netherlands/goahead.png" },
      { "rank": 13, "team": "Excelsior", "MP": 34, "MW": 10, "MD": 8, "ML": 16, "GF": 43, "GA": 56, "logo": "netherlands/excelsior.png" },
      { "rank": 14, "team": "Telstar", "MP": 34, "MW": 9, "MD": 10, "ML": 15, "GF": 49, "GA": 55, "logo": "netherlands/telstar.png" },
      { "rank": 15, "team": "PEC Zwolle", "MP": 34, "MW": 9, "MD": 10, "ML": 15, "GF": 44, "GA": 71, "logo": "netherlands/peczwolle.png" },
      { "rank": 16, "team": "FC Volendam", "MP": 34, "MW": 8, "MD": 8, "ML": 18, "GF": 35, "GA": 55, "logo": "netherlands/fcvolendam.png" },
      { "rank": 17, "team": "NAC", "MP": 34, "MW": 6, "MD": 11, "ML": 17, "GF": 35, "GA": 58, "logo": "netherlands/nac.png" },
      { "rank": 18, "team": "Heracles", "MP": 34, "MW": 5, "MD": 4, "ML": 25, "GF": 35, "GA": 85, "logo": "netherlands/heracles.png" }
    ],
    "fixtures": [
      { "home": "Excelsior", "away": "AZ Alkmaar", "date": "2026-12-19" },
      { "home": "Fortuna Sittard", "away": "Sparta Rotterdam", "date": "2026-12-19" },
      { "home": "Utrecht", "away": "Heerenveen", "date": "2026-12-19" },
      { "home": "NEC", "away": "Den Haag", "date": "2026-12-20" },
      { "home": "Cambuur", "away": "Groningen", "date": "2026-12-20" },
      { "home": "Feyenoord", "away": "Twente", "date": "2026-12-20" },
      { "home": "Go Ahead Eagles", "away": "Ajax", "date": "2026-12-20" },
      { "home": "PSV", "away": "PEC Zwolle", "date": "2026-12-20" },
      { "home": "Twente", "away": "Fortuna Sittard", "date": "2027-01-08" },
      { "home": "Sparta Rotterdam", "away": "Excelsior", "date": "2027-01-09" },
      { "home": "PEC Zwolle", "away": "Utrecht", "date": "2027-01-09" },
      { "home": "Willem II", "away": "Ajax", "date": "2027-01-09" },
      { "home": "AZ Alkmaar", "away": "Heerenveen", "date": "2027-01-09" },
      { "home": "NEC", "away": "Cambuur", "date": "2027-01-10" },
      { "home": "Feyenoord", "away": "PSV", "date": "2027-01-10" },
      { "home": "Den Haag", "away": "Telstar", "date": "2027-01-10" },
      { "home": "Groningen", "away": "Go Ahead Eagles", "date": "2027-01-10" },
      { "home": "Heerenveen", "away": "Sparta Rotterdam", "date": "2027-01-15" },
      { "home": "Telstar", "away": "NEC", "date": "2027-01-16" },
      { "home": "Excelsior", "away": "Feyenoord", "date": "2027-01-16" },
      { "home": "Den Haag", "away": "PEC Zwolle", "date": "2027-01-16" },
      { "home": "Fortuna Sittard", "away": "PSV", "date": "2027-01-16" },
      { "home": "Utrecht", "away": "Twente", "date": "2027-01-17" },
      { "home": "Go Ahead Eagles", "away": "AZ Alkmaar", "date": "2027-01-17" },
      { "home": "Ajax", "away": "Groningen", "date": "2027-01-17" },
      { "home": "Cambuur", "away": "Willem II", "date": "2027-01-17" },
      { "home": "Excelsior", "away": "Fortuna Sittard", "date": "2027-01-22" },
      { "home": "Ajax", "away": "Telstar", "date": "2027-01-23" },
      { "home": "Feyenoord", "away": "PEC Zwolle", "date": "2027-01-23" },
      { "home": "Twente", "away": "Heerenveen", "date": "2027-01-23" },
      { "home": "PSV", "away": "Den Haag", "date": "2027-01-23" },
      { "home": "Go Ahead Eagles", "away": "Cambuur", "date": "2027-01-24" },
      { "home": "NEC", "away": "Willem II", "date": "2027-01-24" },
      { "home": "Sparta Rotterdam", "away": "Groningen", "date": "2027-01-24" },
      { "home": "AZ Alkmaar", "away": "Utrecht", "date": "2027-01-24" },
      { "home": "Utrecht", "away": "Excelsior", "date": "2027-01-29" },
      { "home": "Sparta Rotterdam", "away": "Telstar", "date": "2027-01-30" },
      { "home": "Den Haag", "away": "Go Ahead Eagles", "date": "2027-01-30" },
      { "home": "Willem II", "away": "PSV", "date": "2027-01-30" },
      { "home": "PEC Zwolle", "away": "Fortuna Sittard", "date": "2027-01-30" },
      { "home": "Heerenveen", "away": "Ajax", "date": "2027-01-31" },
      { "home": "AZ Alkmaar", "away": "Feyenoord", "date": "2027-01-31" },
      { "home": "Twente", "away": "Cambuur", "date": "2027-01-31" },
      { "home": "Groningen", "away": "NEC", "date": "2027-01-31" }
    ]
  },

    // ============================================================
    //  PORTUGAL - PRIMEIRA LIGA
    // ============================================================

   "Portuguese Primeira Liga": {
    "id": "portuguese-primeira-liga",
    "logo": "portugal/primeiraliga.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Porto", "MP": 34, "MW": 28, "MD": 4, "ML": 2, "GF": 66, "GA": 18, "logo": "portugal/porto.png" },
      { "rank": 2, "team": "Sporting", "MP": 34, "MW": 25, "MD": 7, "ML": 2, "GF": 89, "GA": 24, "logo": "portugal/scp.png" },
      { "rank": 3, "team": "Benfica", "MP": 34, "MW": 23, "MD": 11, "ML": 0, "GF": 74, "GA": 25, "logo": "portugal/benfica.png" },
      { "rank": 4, "team": "Braga", "MP": 34, "MW": 16, "MD": 11, "ML": 7, "GF": 64, "GA": 36, "logo": "portugal/braga.png" },
      { "rank": 5, "team": "Famalicão", "MP": 34, "MW": 15, "MD": 11, "ML": 8, "GF": 42, "GA": 29, "logo": "portugal/famalicao.png" },
      { "rank": 6, "team": "Gil Vicente", "MP": 34, "MW": 13, "MD": 11, "ML": 10, "GF": 47, "GA": 38, "logo": "portugal/gilvicente.png" },
      { "rank": 7, "team": "Moreirense", "MP": 34, "MW": 12, "MD": 7, "ML": 15, "GF": 37, "GA": 49, "logo": "portugal/moreirense.png" },
      { "rank": 8, "team": "Arouca", "MP": 34, "MW": 12, "MD": 6, "ML": 16, "GF": 47, "GA": 64, "logo": "portugal/arouca.png" },
      { "rank": 9, "team": "Vitória SC", "MP": 34, "MW": 12, "MD": 6, "ML": 16, "GF": 39, "GA": 51, "logo": "portugal/vitoriasc.png" },
      { "rank": 10, "team": "Estoril", "MP": 34, "MW": 10, "MD": 9, "ML": 15, "GF": 54, "GA": 57, "logo": "portugal/estoril.png" },
      { "rank": 11, "team": "Alverca", "MP": 34, "MW": 10, "MD": 9, "ML": 15, "GF": 35, "GA": 52, "logo": "portugal/alverca.png" },
      { "rank": 12, "team": "Rio Ave", "MP": 34, "MW": 8, "MD": 12, "ML": 14, "GF": 35, "GA": 57, "logo": "portugal/rioave.png" },
      { "rank": 13, "team": "Santa Clara", "MP": 34, "MW": 9, "MD": 9, "ML": 16, "GF": 32, "GA": 41, "logo": "portugal/santaclara.png" },
      { "rank": 14, "team": "Nacional", "MP": 34, "MW": 9, "MD": 7, "ML": 18, "GF": 37, "GA": 45, "logo": "portugal/nacional.png" },
      { "rank": 15, "team": "Estrela Amadora", "MP": 34, "MW": 6, "MD": 12, "ML": 16, "GF": 38, "GA": 56, "logo": "portugal/estrelaamadora.png" },
      { "rank": 16, "team": "Casa Pia", "MP": 34, "MW": 6, "MD": 12, "ML": 16, "GF": 31, "GA": 57, "logo": "portugal/casapia.png" },
      { "rank": 17, "team": "Tondela", "MP": 34, "MW": 6, "MD": 10, "ML": 18, "GF": 27, "GA": 55, "logo": "portugal/tondela.png" },
      { "rank": 18, "team": "AVS", "MP": 34, "MW": 3, "MD": 12, "ML": 19, "GF": 27, "GA": 67, "logo": "portugal/avs.png" }
    ],
	"fixtures":[
      { "home": "Sporting", "away": "Estoril", "date": "2026-12-20" },
      { "home": "Nacional", "away": "Moreirense", "date": "2026-12-20" },
      { "home": "Estrela Amadora", "away": "Marítimo", "date": "2026-12-20" },
      { "home": "Arouca", "away": "Casa Pia", "date": "2026-12-20" },
      { "home": "Famalicão", "away": "Porto", "date": "2026-12-20" },
      { "home": "Braga", "away": "Académico de Viseu", "date": "2026-12-20" },
      { "home": "Santa Clara", "away": "Vitória SC", "date": "2026-12-20" },
      { "home": "Rio Ave", "away": "Benfica", "date": "2026-12-20" },
      { "home": "Alverca", "away": "Gil Vicente", "date": "2026-12-20" },
      { "home": "Benfica", "away": "Sporting", "date": "2026-12-27" },
      { "home": "Vitória SC", "away": "Rio Ave", "date": "2026-12-27" },
      { "home": "Casa Pia", "away": "Famalicão", "date": "2026-12-27" },
      { "home": "Moreirense", "away": "Académico de Viseu", "date": "2026-12-27" },
      { "home": "Estoril", "away": "Alverca", "date": "2026-12-27" },
      { "home": "Gil Vicente", "away": "Arouca", "date": "2026-12-27" },
      { "home": "Marítimo", "away": "Braga", "date": "2026-12-27" },
      { "home": "Porto", "away": "Nacional", "date": "2026-12-27" },
      { "home": "Santa Clara", "away": "Estrela Amadora", "date": "2026-12-27" }
    ]
  },

    // ============================================================
    //  BELGIUM - PRO LEAGUE
    // ============================================================

    "Belgian Pro League": {
    "id": "belgian-pro-league",
    "logo": "belgium/proleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Union", "MP": 30, "MW": 19, "MD": 9, "ML": 2, "GF": 50, "GA": 17, "logo": "belgium/union.png" },
      { "rank": 2, "team": "Club Brugge", "MP": 30, "MW": 20, "MD": 3, "ML": 7, "GF": 59, "GA": 36, "logo": "belgium/clubbrugge.png" },
      { "rank": 3, "team": "STVV", "MP": 30, "MW": 18, "MD": 3, "ML": 9, "GF": 47, "GA": 35, "logo": "belgium/stvv.png" },
      { "rank": 4, "team": "Gent", "MP": 30, "MW": 13, "MD": 6, "ML": 11, "GF": 49, "GA": 43, "logo": "belgium/gent.png" },
      { "rank": 5, "team": "Mechelen", "MP": 30, "MW": 12, "MD": 9, "ML": 9, "GF": 39, "GA": 37, "logo": "belgium/mechelen.png" },
      { "rank": 6, "team": "Anderlecht", "MP": 30, "MW": 12, "MD": 8, "ML": 10, "GF": 43, "GA": 39, "logo": "belgium/anderlecht.png" },
      { "rank": 7, "team": "Genk", "MP": 30, "MW": 11, "MD": 9, "ML": 10, "GF": 46, "GA": 47, "logo": "belgium/genk.png" },
      { "rank": 8, "team": "Standard", "MP": 30, "MW": 11, "MD": 7, "ML": 12, "GF": 27, "GA": 35, "logo": "belgium/standard.png" },
      { "rank": 9, "team": "Westerlo", "MP": 30, "MW": 10, "MD": 9, "ML": 11, "GF": 36, "GA": 40, "logo": "belgium/westerlo.png" },
      { "rank": 10, "team": "Antwerp", "MP": 30, "MW": 9, "MD": 8, "ML": 13, "GF": 31, "GA": 32, "logo": "belgium/antwerp.png" },
      { "rank": 11, "team": "Charleroi", "MP": 30, "MW": 9, "MD": 7, "ML": 14, "GF": 38, "GA": 42, "logo": "belgium/charleroi.png" },
      { "rank": 12, "team": "OH Leuven", "MP": 30, "MW": 9, "MD": 7, "ML": 14, "GF": 32, "GA": 43, "logo": "belgium/ohleuven.png" },
      { "rank": 13, "team": "Zulte Waregem", "MP": 30, "MW": 8, "MD": 8, "ML": 14, "GF": 38, "GA": 47, "logo": "belgium/zultewaregem.png" },
      { "rank": 14, "team": "Cercle Brugge", "MP": 30, "MW": 7, "MD": 10, "ML": 13, "GF": 39, "GA": 47, "logo": "belgium/cerclebrugge.png" },
      { "rank": 15, "team": "La Louvière", "MP": 30, "MW": 6, "MD": 13, "ML": 11, "GF": 30, "GA": 37, "logo": "belgium/lalouviere.png" },
      { "rank": 16, "team": "Dender", "MP": 30, "MW": 3, "MD": 10, "ML": 17, "GF": 24, "GA": 51, "logo": "belgium/dender.png" }
    ],
    "fixtures": [
      { "home": "Beveren", "away": "Mechelen", "date": "2026-12-19" },
      { "home": "Cercle Brugge", "away": "Zulte Waregem", "date": "2026-12-19" },
      { "home": "Charleroi", "away": "Genk", "date": "2026-12-19" },
      { "home": "Lommel", "away": "La Louvière", "date": "2026-12-19" },
      { "home": "Standard", "away": "Anderlecht", "date": "2026-12-20" },
      { "home": "STVV", "away": "Kortrijk", "date": "2026-12-20" },
      { "home": "Union", "away": "Club Brugge", "date": "2026-12-20" },
      { "home": "Westerlo", "away": "Gent", "date": "2026-12-20" },
      { "home": "Club Brugge", "away": "Charleroi", "date": "2026-12-26" },
      { "home": "Kortrijk", "away": "Cercle Brugge", "date": "2026-12-26" },
      { "home": "OH Leuven", "away": "Westerlo", "date": "2026-12-26" },
      { "home": "La Louvière", "away": "Beveren", "date": "2026-12-26" },
      { "home": "Standard", "away": "Union", "date": "2026-12-26" },
      { "home": "Anderlecht", "away": "STVV", "date": "2026-12-27" },
      { "home": "Genk", "away": "Lommel", "date": "2026-12-27" },
      { "home": "Gent", "away": "Antwerp", "date": "2026-12-27" },
      { "home": "Mechelen", "away": "Zulte Waregem", "date": "2026-12-27" }
    ]
  },
     // ============================================================
//  SWEDEN - ALLSVENSKAN
// ============================================================
/*
"Sweden Allsvenskan": {
    "id": "sweden-allsvenskan",
    "logo": "sweden/allsvenskan.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Mjällby", "MP": 30, "MW": 20, "MD": 5, "ML": 5, "GF": 55, "GA": 28, "logo": "sweden/mjallby.png" },
      { "rank": 2, "team": "Häcken", "MP": 30, "MW": 18, "MD": 7, "ML": 5, "GF": 62, "GA": 34, "logo": "sweden/hacken.png" },
      { "rank": 3, "team": "AIK", "MP": 30, "MW": 17, "MD": 8, "ML": 5, "GF": 48, "GA": 25, "logo": "sweden/aik.png" },
      { "rank": 4, "team": "Djurgården", "MP": 30, "MW": 16, "MD": 7, "ML": 7, "GF": 51, "GA": 32, "logo": "sweden/djurgarden.png" },
      { "rank": 5, "team": "Malmö", "MP": 30, "MW": 15, "MD": 8, "ML": 7, "GF": 53, "GA": 36, "logo": "sweden/malmo.png" },
      { "rank": 6, "team": "Hammarby", "MP": 30, "MW": 14, "MD": 9, "ML": 7, "GF": 49, "GA": 34, "logo": "sweden/hammarby.png" },
      { "rank": 7, "team": "IF Elfsborg", "MP": 30, "MW": 14, "MD": 6, "ML": 10, "GF": 52, "GA": 41, "logo": "sweden/elfsborg.png" },
      { "rank": 8, "team": "Göteborg", "MP": 30, "MW": 12, "MD": 9, "ML": 9, "GF": 41, "GA": 37, "logo": "sweden/goteborg.png" },
      { "rank": 9, "team": "GAIS", "MP": 30, "MW": 11, "MD": 10, "ML": 9, "GF": 38, "GA": 35, "logo": "sweden/gais.png" },
      { "rank": 10, "team": "Kalmar", "MP": 30, "MW": 10, "MD": 10, "ML": 10, "GF": 36, "GA": 38, "logo": "sweden/kalmar.png" },
      { "rank": 11, "team": "Halmstad", "MP": 30, "MW": 9, "MD": 10, "ML": 11, "GF": 32, "GA": 39, "logo": "sweden/halmstad.png" },
      { "rank": 12, "team": "Sirius", "MP": 30, "MW": 9, "MD": 8, "ML": 13, "GF": 37, "GA": 45, "logo": "sweden/sirius.png" },
      { "rank": 13, "team": "IF Brommapojkarna", "MP": 30, "MW": 8, "MD": 9, "ML": 13, "GF": 35, "GA": 46, "logo": "sweden/brommapojkarna.png" },
      { "rank": 14, "team": "ÖIS", "MP": 30, "MW": 7, "MD": 10, "ML": 13, "GF": 31, "GA": 44, "logo": "sweden/ois.png" },
      { "rank": 15, "team": "Degerfors", "MP": 30, "MW": 6, "MD": 9, "ML": 15, "GF": 28, "GA": 49, "logo": "sweden/degerfors.png" },
      { "rank": 16, "team": "Västerås", "MP": 30, "MW": 4, "MD": 7, "ML": 19, "GF": 24, "GA": 58, "logo": "sweden/vasteras.png" }
    ],
    "fixtures": [
	
    ]
  },
  */
   // ============================================================
    //  CYPRUS FIRST LEAGUE
    // ============================================================
  "Cyprus First League": {
    "id": "cyprus-first-league",
    "logo": "cyprus/firstleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Omonoia", "MP": 26, "MW": 19, "MD": 4, "ML": 3, "GF": 63, "GA": 17, "logo": "cyprus/omonoia.png" },
      { "rank": 2, "team": "AEK", "MP": 26, "MW": 16, "MD": 5, "ML": 5, "GF": 49, "GA": 22, "logo": "cyprus/aek.png" },
      { "rank": 3, "team": "Apollon", "MP": 26, "MW": 16, "MD": 5, "ML": 5, "GF": 36, "GA": 22, "logo": "cyprus/apollon.png" },
      { "rank": 4, "team": "Pafos", "MP": 26, "MW": 16, "MD": 3, "ML": 7, "GF": 53, "GA": 24, "logo": "cyprus/pafos.png" },
      { "rank": 5, "team": "APOEL", "MP": 26, "MW": 13, "MD": 6, "ML": 7, "GF": 45, "GA": 27, "logo": "cyprus/apoel.png" },
      { "rank": 6, "team": "Aris Limassol", "MP": 26, "MW": 12, "MD": 7, "ML": 7, "GF": 48, "GA": 26, "logo": "cyprus/arislimassol.png" },
      { "rank": 7, "team": "Omonia Aradippou", "MP": 26, "MW": 10, "MD": 4, "ML": 12, "GF": 23, "GA": 31, "logo": "cyprus/omoniaaradippou.png" },
      { "rank": 8, "team": "AEL", "MP": 26, "MW": 10, "MD": 3, "ML": 13, "GF": 31, "GA": 38, "logo": "cyprus/ael.png" },
      { "rank": 9, "team": "Anorthosis", "MP": 26, "MW": 7, "MD": 11, "ML": 8, "GF": 23, "GA": 33, "logo": "cyprus/anorthosis.png" },
      { "rank": 10, "team": "Digenis Ipsona", "MP": 26, "MW": 8, "MD": 4, "ML": 14, "GF": 26, "GA": 36, "logo": "cyprus/digenis.png" },
      { "rank": 11, "team": "Olympiakos", "MP": 26, "MW": 6, "MD": 10, "ML": 10, "GF": 22, "GA": 37, "logo": "cyprus/olympiakos.png" },
      { "rank": 12, "team": "Akritas Chlorakas", "MP": 26, "MW": 7, "MD": 5, "ML": 14, "GF": 23, "GA": 48, "logo": "cyprus/akritas.png" },
      { "rank": 13, "team": "Ethnikos Achna", "MP": 26, "MW": 7, "MD": 2, "ML": 17, "GF": 25, "GA": 44, "logo": "cyprus/ethnikos.png" },
      { "rank": 14, "team": "Paralimni", "MP": 26, "MW": 0, "MD": 1, "ML": 25, "GF": 5, "GA": 67, "logo": "cyprus/paralimni.png" }
    ],
    "fixtures": [
      { "home": "Karmiotissa", "away": "Omonia 29is Maiou", "date": "2026-12-19" },
      { "home": "Anorthosis", "away": "Apollon", "date": "2026-12-19" },
      { "home": "AEK", "away": "Nea Salamis", "date": "2026-12-20" },
      { "home": "Omonoia", "away": "Aris Limassol", "date": "2026-12-20" },
      { "home": "AEL", "away": "APOEL", "date": "2026-12-20" }
    ]
  },
 // ============================================================
    //  ENGLISH CHAMPIONSHIP
    // ============================================================
"English Championship": {
    "id": "english-championship",
    "logo": "england/championship.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Burnley", "MP": 46, "MW": 29, "MD": 12, "ML": 5, "GF": 87, "GA": 39, "logo": "england/burnley.png" },
      { "rank": 2, "team": "Sheffield United", "MP": 46, "MW": 28, "MD": 9, "ML": 9, "GF": 78, "GA": 42, "logo": "england/sheffieldutd.png" },
      { "rank": 3, "team": "West Brom", "MP": 46, "MW": 25, "MD": 12, "ML": 9, "GF": 72, "GA": 45, "logo": "england/westbrom.png" },
      { "rank": 4, "team": "Southampton", "MP": 46, "MW": 24, "MD": 13, "ML": 9, "GF": 81, "GA": 50, "logo": "england/southampton.png" },
      { "rank": 5, "team": "Norwich City", "MP": 46, "MW": 23, "MD": 11, "ML": 12, "GF": 76, "GA": 52, "logo": "england/norwich.png" },
      { "rank": 6, "team": "Wolves", "MP": 46, "MW": 21, "MD": 13, "ML": 12, "GF": 68, "GA": 48, "logo": "england/wolves.png" },
      { "rank": 7, "team": "Birmingham", "MP": 46, "MW": 20, "MD": 14, "ML": 12, "GF": 63, "GA": 55, "logo": "england/birmingham.png" },
      { "rank": 8, "team": "Middlesbrough", "MP": 46, "MW": 19, "MD": 12, "ML": 15, "GF": 58, "GA": 53, "logo": "england/middlesbrough.png" },
      { "rank": 9, "team": "Blackburn Rovers", "MP": 46, "MW": 18, "MD": 13, "ML": 15, "GF": 62, "GA": 59, "logo": "england/blackburn.png" },
      { "rank": 10, "team": "Watford", "MP": 46, "MW": 17, "MD": 14, "ML": 15, "GF": 55, "GA": 54, "logo": "england/watford.png" },
      { "rank": 11, "team": "Stoke City", "MP": 46, "MW": 16, "MD": 16, "ML": 14, "GF": 51, "GA": 49, "logo": "england/stoke.png" },
      { "rank": 12, "team": "West Ham", "MP": 46, "MW": 16, "MD": 14, "ML": 16, "GF": 60, "GA": 61, "logo": "england/westham.png" },
      { "rank": 13, "team": "Swansea", "MP": 46, "MW": 15, "MD": 15, "ML": 16, "GF": 54, "GA": 57, "logo": "england/swansea.png" },
      { "rank": 14, "team": "Bristol City", "MP": 46, "MW": 14, "MD": 17, "ML": 15, "GF": 48, "GA": 52, "logo": "england/bristolcity.png" },
      { "rank": 15, "team": "Derby County", "MP": 46, "MW": 14, "MD": 14, "ML": 18, "GF": 50, "GA": 57, "logo": "england/derby.png" },
      { "rank": 16, "team": "Cardiff City", "MP": 46, "MW": 13, "MD": 16, "ML": 17, "GF": 47, "GA": 55, "logo": "england/cardiff.png" },
      { "rank": 17, "team": "Bolton", "MP": 46, "MW": 13, "MD": 14, "ML": 19, "GF": 52, "GA": 62, "logo": "england/bolton.png" },
      { "rank": 18, "team": "Preston", "MP": 46, "MW": 12, "MD": 15, "ML": 19, "GF": 44, "GA": 58, "logo": "england/preston.png" },
      { "rank": 19, "team": "QPR", "MP": 46, "MW": 11, "MD": 15, "ML": 20, "GF": 46, "GA": 61, "logo": "england/qpr.png" },
      { "rank": 20, "team": "Charlton", "MP": 46, "MW": 10, "MD": 16, "ML": 20, "GF": 43, "GA": 60, "logo": "england/charlton.png" },
      { "rank": 21, "team": "Portsmouth", "MP": 46, "MW": 9, "MD": 17, "ML": 20, "GF": 40, "GA": 59, "logo": "england/portsmouth.png" },
      { "rank": 22, "team": "Wrexham", "MP": 46, "MW": 9, "MD": 14, "ML": 23, "GF": 42, "GA": 68, "logo": "england/wrexham.png" },
      { "rank": 23, "team": "Millwall", "MP": 46, "MW": 7, "MD": 16, "ML": 23, "GF": 35, "GA": 66, "logo": "england/millwall.png" },
      { "rank": 24, "team": "Lincoln City", "MP": 46, "MW": 6, "MD": 10, "ML": 30, "GF": 30, "GA": 82, "logo": "england/lincoln.png" }
    ],
    "fixtures": [
      { "home": "Swansea", "away": "Preston", "date": "2026-12-19" },
      { "home": "Birmingham", "away": "West Ham", "date": "2026-12-19" },
      { "home": "Bristol City", "away": "Cardiff City", "date": "2026-12-19" },
      { "home": "Watford", "away": "Bolton", "date": "2026-12-19" },
      { "home": "Millwall", "away": "Charlton", "date": "2026-12-19" },
      { "home": "Middlesbrough", "away": "Portsmouth", "date": "2026-12-19" },
      { "home": "Norwich City", "away": "Wolves", "date": "2026-12-19" },
      { "home": "Southampton", "away": "Blackburn Rovers", "date": "2026-12-19" },
      { "home": "Wrexham", "away": "QPR", "date": "2026-12-19" },
      { "home": "Burnley", "away": "Stoke City", "date": "2026-12-19" },
      { "home": "Derby County", "away": "Lincoln City", "date": "2026-12-19" },
      { "home": "Sheffield United", "away": "Middlesbrough", "date": "2026-12-26" },
      { "home": "Bolton", "away": "Burnley", "date": "2026-12-26" },
      { "home": "Lincoln City", "away": "West Brom", "date": "2026-12-26" },
      { "home": "Stoke City", "away": "Wrexham", "date": "2026-12-26" },
      { "home": "QPR", "away": "Bristol City", "date": "2026-12-26" },
      { "home": "Portsmouth", "away": "Watford", "date": "2026-12-26" },
      { "home": "Wolves", "away": "Swansea", "date": "2026-12-26" },
      { "home": "West Ham", "away": "Norwich City", "date": "2026-12-26" },
      { "home": "Cardiff City", "away": "Millwall", "date": "2026-12-26" },
      { "home": "Charlton", "away": "Southampton", "date": "2026-12-26" },
      { "home": "Preston", "away": "Derby County", "date": "2026-12-26" },
      { "home": "Blackburn Rovers", "away": "Birmingham", "date": "2026-12-26" },
      { "home": "Wrexham", "away": "Blackburn Rovers", "date": "2026-12-29" },
      { "home": "Millwall", "away": "Portsmouth", "date": "2026-12-29" },
      { "home": "Burnley", "away": "Lincoln City", "date": "2026-12-29" },
      { "home": "Norwich City", "away": "Charlton", "date": "2026-12-29" },
      { "home": "Watford", "away": "Wolves", "date": "2026-12-29" },
      { "home": "West Brom", "away": "Preston", "date": "2026-12-29" },
      { "home": "Swansea", "away": "QPR", "date": "2026-12-29" },
      { "home": "Middlesbrough", "away": "Bolton", "date": "2026-12-29" },
      { "home": "Bristol City", "away": "Stoke City", "date": "2026-12-29" },
      { "home": "Derby County", "away": "Sheffield United", "date": "2026-12-29" },
      { "home": "Birmingham", "away": "Cardiff City", "date": "2026-12-29" },
      { "home": "Southampton", "away": "West Ham", "date": "2026-12-29" },
      { "home": "Millwall", "away": "Wolves", "date": "2027-01-01" },
      { "home": "Norwich City", "away": "Lincoln City", "date": "2027-01-01" },
      { "home": "Birmingham", "away": "Portsmouth", "date": "2027-01-01" },
      { "home": "Southampton", "away": "Cardiff City", "date": "2027-01-01" },
      { "home": "Swansea", "away": "Charlton", "date": "2027-01-01" },
      { "home": "Wrexham", "away": "Bolton", "date": "2027-01-01" },
      { "home": "Middlesbrough", "away": "Preston", "date": "2027-01-01" },
      { "home": "Watford", "away": "QPR", "date": "2027-01-01" },
      { "home": "West Brom", "away": "Stoke City", "date": "2027-01-01" },
      { "home": "Bristol City", "away": "West Ham", "date": "2027-01-01" },
      { "home": "Derby County", "away": "Blackburn Rovers", "date": "2027-01-01" },
      { "home": "Burnley", "away": "Sheffield United", "date": "2027-01-01" },
      { "home": "West Ham", "away": "Swansea", "date": "2027-01-15" },
      { "home": "QPR", "away": "Birmingham", "date": "2027-01-16" },
      { "home": "Wolves", "away": "Burnley", "date": "2027-01-16" },
      { "home": "Stoke City", "away": "Derby County", "date": "2027-01-16" },
      { "home": "Lincoln City", "away": "Millwall", "date": "2027-01-16" },
      { "home": "Sheffield United", "away": "Bristol City", "date": "2027-01-16" },
      { "home": "Portsmouth", "away": "Norwich City", "date": "2027-01-16" },
      { "home": "Bolton", "away": "Southampton", "date": "2027-01-16" },
      { "home": "Blackburn Rovers", "away": "West Brom", "date": "2027-01-16" },
      { "home": "Preston", "away": "Wrexham", "date": "2027-01-16" },
      { "home": "Cardiff City", "away": "Middlesbrough", "date": "2027-01-16" },
      { "home": "Charlton", "away": "Watford", "date": "2027-01-17" },
      { "home": "Preston", "away": "Stoke City", "date": "2027-01-22" },
      { "home": "Birmingham", "away": "Lincoln City", "date": "2027-01-23" },
      { "home": "QPR", "away": "Southampton", "date": "2027-01-23" },
      { "home": "West Brom", "away": "West Ham", "date": "2027-01-23" },
      { "home": "Blackburn Rovers", "away": "Swansea", "date": "2027-01-23" },
      { "home": "Watford", "away": "Norwich City", "date": "2027-01-23" },
      { "home": "Bristol City", "away": "Bolton", "date": "2027-01-23" },
      { "home": "Derby County", "away": "Millwall", "date": "2027-01-23" },
      { "home": "Portsmouth", "away": "Burnley", "date": "2027-01-23" },
      { "home": "Wrexham", "away": "Sheffield United", "date": "2027-01-23" },
      { "home": "Charlton", "away": "Middlesbrough", "date": "2027-01-23" },
      { "home": "Cardiff City", "away": "Wolves", "date": "2027-01-24" },
      { "home": "Southampton", "away": "West Brom", "date": "2027-01-26" },
      { "home": "Lincoln City", "away": "Watford", "date": "2027-01-26" },
      { "home": "Stoke City", "away": "Blackburn Rovers", "date": "2027-01-26" },
      { "home": "Sheffield United", "away": "Preston", "date": "2027-01-26" },
      { "home": "Millwall", "away": "Birmingham", "date": "2027-01-26" },
      { "home": "Bolton", "away": "Charlton", "date": "2027-01-26" },
      { "home": "Burnley", "away": "QPR", "date": "2027-01-26" },
      { "home": "Norwich City", "away": "Derby County", "date": "2027-01-26" },
      { "home": "West Ham", "away": "Cardiff City", "date": "2027-01-27" },
      { "home": "Middlesbrough", "away": "Wrexham", "date": "2027-01-27" },
      { "home": "Wolves", "away": "Bristol City", "date": "2027-01-27" },
      { "home": "Swansea", "away": "Portsmouth", "date": "2027-01-27" },
      { "home": "Lincoln City", "away": "QPR", "date": "2027-01-29" },
      { "home": "Bolton", "away": "Derby County", "date": "2027-01-30" },
      { "home": "Swansea", "away": "Birmingham", "date": "2027-01-30" },
      { "home": "Wolves", "away": "Wrexham", "date": "2027-01-30" },
      { "home": "Middlesbrough", "away": "Watford", "date": "2027-01-30" },
      { "home": "Millwall", "away": "West Brom", "date": "2027-01-30" },
      { "home": "Stoke City", "away": "Portsmouth", "date": "2027-01-30" },
      { "home": "Burnley", "away": "Cardiff City", "date": "2027-01-30" },
      { "home": "Southampton", "away": "Preston", "date": "2027-01-30" },
      { "home": "Sheffield United", "away": "Charlton", "date": "2027-01-30" },
      { "home": "West Ham", "away": "Blackburn Rovers", "date": "2027-01-30" },
      { "home": "Norwich City", "away": "Bristol City", "date": "2027-01-31" }
    ]
  },
 // ============================================================
    //  ENGLISH LEAGUE ONE
    // ============================================================
  
"English League One": {
    "id": "english-league-one",
    "logo": "england/leagueone.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Birmingham City", "MP": 46, "MW": 28, "MD": 12, "ML": 6, "GF": 82, "GA": 38, "logo": "england/birmingham.png" },
      { "rank": 2, "team": "Bolton", "MP": 46, "MW": 27, "MD": 9, "ML": 10, "GF": 76, "GA": 45, "logo": "england/bolton.png" },
      { "rank": 3, "team": "Peterborough", "MP": 46, "MW": 25, "MD": 12, "ML": 9, "GF": 89, "GA": 61, "logo": "england/peterborough.png" },
      { "rank": 4, "team": "Barnsley", "MP": 46, "MW": 24, "MD": 10, "ML": 12, "GF": 80, "GA": 58, "logo": "england/barnsley.png" },
      { "rank": 5, "team": "Oxford Utd", "MP": 46, "MW": 22, "MD": 11, "ML": 13, "GF": 79, "GA": 56, "logo": "england/oxford.png" },
      { "rank": 6, "team": "Blackpool", "MP": 46, "MW": 21, "MD": 11, "ML": 14, "GF": 65, "GA": 48, "logo": "england/blackpool.png" },
      { "rank": 7, "team": "Leyton Orient", "MP": 46, "MW": 18, "MD": 15, "ML": 13, "GF": 58, "GA": 50, "logo": "england/leytonorient.png" },
      { "rank": 8, "team": "Reading", "MP": 46, "MW": 16, "MD": 16, "ML": 14, "GF": 62, "GA": 58, "logo": "england/reading.png" },
      { "rank": 9, "team": "Leicester City", "MP": 46, "MW": 17, "MD": 12, "ML": 17, "GF": 63, "GA": 63, "logo": "england/leicester.png" },
      { "rank": 10, "team": "Huddersfield", "MP": 46, "MW": 16, "MD": 14, "ML": 16, "GF": 57, "GA": 56, "logo": "england/huddersfield.png" },
      { "rank": 11, "team": "Wycombe", "MP": 46, "MW": 16, "MD": 13, "ML": 17, "GF": 61, "GA": 65, "logo": "england/wycombe.png" },
      { "rank": 12, "team": "Stockport", "MP": 46, "MW": 15, "MD": 14, "ML": 17, "GF": 55, "GA": 57, "logo": "england/stockport.png" },
      { "rank": 13, "team": "Notts County", "MP": 46, "MW": 14, "MD": 13, "ML": 19, "GF": 49, "GA": 60, "logo": "england/nottscounty.png" },
      { "rank": 14, "team": "Bradford City", "MP": 46, "MW": 13, "MD": 15, "ML": 18, "GF": 52, "GA": 63, "logo": "england/bradford.png" },
      { "rank": 15, "team": "Luton Town", "MP": 46, "MW": 14, "MD": 12, "ML": 20, "GF": 55, "GA": 67, "logo": "england/luton.png" },
      { "rank": 16, "team": "Sheffield Wednesday", "MP": 46, "MW": 13, "MD": 14, "ML": 19, "GF": 51, "GA": 63, "logo": "england/sheffieldwed.png" },
      { "rank": 17, "team": "Plymouth", "MP": 46, "MW": 12, "MD": 14, "ML": 20, "GF": 48, "GA": 61, "logo": "england/plymouth.png" },
      { "rank": 18, "team": "Mansfield Town", "MP": 46, "MW": 11, "MD": 16, "ML": 19, "GF": 47, "GA": 58, "logo": "england/mansfield.png" },
      { "rank": 19, "team": "Burton", "MP": 46, "MW": 11, "MD": 15, "ML": 20, "GF": 44, "GA": 62, "logo": "england/burton.png" },
      { "rank": 20, "team": "MK Dons", "MP": 46, "MW": 10, "MD": 17, "ML": 19, "GF": 46, "GA": 60, "logo": "england/mkdons.png" },
      { "rank": 21, "team": "Stevenage", "MP": 46, "MW": 10, "MD": 15, "ML": 21, "GF": 42, "GA": 61, "logo": "england/stevenage.png" },
      { "rank": 22, "team": "Wigan Athletic", "MP": 46, "MW": 10, "MD": 14, "ML": 22, "GF": 38, "GA": 62, "logo": "england/wigan.png" },
      { "rank": 23, "team": "Cambridge United", "MP": 46, "MW": 9, "MD": 14, "ML": 23, "GF": 41, "GA": 71, "logo": "england/cambridge.png" },
      { "rank": 24, "team": "Doncaster", "MP": 46, "MW": 8, "MD": 12, "ML": 26, "GF": 38, "GA": 73, "logo": "england/doncaster.png" }
    ],
    "fixtures": [

    ]
  },


  // ============================================================
    //  ENGLISH LEAGUE TWO
    // ============================================================

"English League Two": {
    "id": "english-league-two",
    "logo": "england/leaguetwo.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Chesterfield", "MP": 46, "MW": 26, "MD": 11, "ML": 9, "GF": 78, "GA": 48, "logo": "england/chesterfield.png" },
      { "rank": 2, "team": "Walsall", "MP": 46, "MW": 24, "MD": 12, "ML": 10, "GF": 72, "GA": 45, "logo": "england/walsall.png" },
      { "rank": 3, "team": "Port Vale", "MP": 46, "MW": 23, "MD": 12, "ML": 11, "GF": 69, "GA": 47, "logo": "england/portvale.png" },
      { "rank": 4, "team": "Rochdale", "MP": 46, "MW": 22, "MD": 13, "ML": 11, "GF": 67, "GA": 49, "logo": "england/rochdale.png" },
      { "rank": 5, "team": "Gillingham", "MP": 46, "MW": 21, "MD": 13, "ML": 12, "GF": 64, "GA": 48, "logo": "england/gillingham.png" },
      { "rank": 6, "team": "Salford City", "MP": 46, "MW": 20, "MD": 14, "ML": 12, "GF": 62, "GA": 47, "logo": "england/salford.png" },
      { "rank": 7, "team": "Swindon Town", "MP": 46, "MW": 19, "MD": 15, "ML": 12, "GF": 61, "GA": 48, "logo": "england/swindon.png" },
      { "rank": 8, "team": "Bristol Rovers", "MP": 46, "MW": 18, "MD": 15, "ML": 13, "GF": 58, "GA": 49, "logo": "england/bristolrovers.png" },
      { "rank": 9, "team": "Grimsby", "MP": 46, "MW": 18, "MD": 13, "ML": 15, "GF": 56, "GA": 52, "logo": "england/grimsby.png" },
      { "rank": 10, "team": "Exeter City", "MP": 46, "MW": 17, "MD": 14, "ML": 15, "GF": 54, "GA": 52, "logo": "england/exeter.png" },
      { "rank": 11, "team": "Barnet", "MP": 46, "MW": 16, "MD": 15, "ML": 15, "GF": 53, "GA": 53, "logo": "england/barnet.png" },
      { "rank": 12, "team": "Colchester", "MP": 46, "MW": 15, "MD": 17, "ML": 14, "GF": 51, "GA": 51, "logo": "england/colchester.png" },
      { "rank": 13, "team": "Crewe", "MP": 46, "MW": 15, "MD": 16, "ML": 15, "GF": 50, "GA": 52, "logo": "england/crewe.png" },
      { "rank": 14, "team": "Tranmere", "MP": 46, "MW": 14, "MD": 16, "ML": 16, "GF": 48, "GA": 53, "logo": "england/tranmere.png" },
      { "rank": 15, "team": "Oldham Athletic", "MP": 46, "MW": 13, "MD": 17, "ML": 16, "GF": 47, "GA": 54, "logo": "england/oldham.png" },
      { "rank": 16, "team": "Fleetwood", "MP": 46, "MW": 13, "MD": 15, "ML": 18, "GF": 46, "GA": 56, "logo": "england/fleetwood.png" },
      { "rank": 17, "team": "Shrewsbury", "MP": 46, "MW": 12, "MD": 16, "ML": 18, "GF": 44, "GA": 56, "logo": "england/shrewsbury.png" },
      { "rank": 18, "team": "Northampton Town", "MP": 46, "MW": 12, "MD": 15, "ML": 19, "GF": 43, "GA": 57, "logo": "england/northampton.png" },
      { "rank": 19, "team": "York City", "MP": 46, "MW": 11, "MD": 16, "ML": 19, "GF": 42, "GA": 58, "logo": "england/york.png" },
      { "rank": 20, "team": "Cheltenham", "MP": 46, "MW": 10, "MD": 17, "ML": 19, "GF": 41, "GA": 58, "logo": "england/cheltenham.png" },
      { "rank": 21, "team": "Crawley Town", "MP": 46, "MW": 10, "MD": 15, "ML": 21, "GF": 40, "GA": 60, "logo": "england/crawley.png" },
      { "rank": 22, "team": "Newport County", "MP": 46, "MW": 9, "MD": 15, "ML": 22, "GF": 38, "GA": 62, "logo": "england/newport.png" },
      { "rank": 23, "team": "Accrington Stanley", "MP": 46, "MW": 8, "MD": 14, "ML": 24, "GF": 36, "GA": 65, "logo": "england/accrington.png" },
      { "rank": 24, "team": "Rotherham", "MP": 46, "MW": 7, "MD": 13, "ML": 26, "GF": 34, "GA": 68, "logo": "england/rotherham.png" }
    ],
    "fixtures": [
      { "home": "Northampton Town", "away": "Exeter City", "date": "2026-12-19" },
      { "home": "Walsall", "away": "Shrewsbury", "date": "2026-12-19" },
      { "home": "Swindon Town", "away": "Tranmere", "date": "2026-12-19" },
      { "home": "Port Vale", "away": "Rotherham", "date": "2026-12-19" },
      { "home": "Gillingham", "away": "Cheltenham", "date": "2026-12-19" },
      { "home": "Accrington Stanley", "away": "Chesterfield", "date": "2026-12-19" },
      { "home": "Rochdale", "away": "Bristol Rovers", "date": "2026-12-19" },
      { "home": "Grimsby", "away": "Barnet", "date": "2026-12-19" },
      { "home": "York City", "away": "Crawley Town", "date": "2026-12-19" },
      { "home": "Newport County", "away": "Oldham Athletic", "date": "2026-12-19" },
      { "home": "Colchester", "away": "Fleetwood", "date": "2026-12-20" }
    ]
  },

// ============================================================
//  SPAIN - LA LIGA 2 (Segunda División)
// ============================================================

"Spanish La Liga 2": {
    "id": "spanish-la-liga-2",
    "logo": "spain/laliga2.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Eibar", "MP": 42, "MW": 24, "MD": 10, "ML": 8, "GF": 62, "GA": 40, "logo": "spain/eibar.png" },
      { "rank": 2, "team": "Girona", "MP": 42, "MW": 23, "MD": 11, "ML": 8, "GF": 68, "GA": 42, "logo": "spain/girona.png" },
      { "rank": 3, "team": "Almería", "MP": 42, "MW": 22, "MD": 12, "ML": 8, "GF": 65, "GA": 41, "logo": "spain/almeria.png" },
      { "rank": 4, "team": "Las Palmas", "MP": 42, "MW": 21, "MD": 12, "ML": 9, "GF": 60, "GA": 42, "logo": "spain/laspalmas.png" },
      { "rank": 5, "team": "Real Oviedo", "MP": 42, "MW": 20, "MD": 13, "ML": 9, "GF": 58, "GA": 41, "logo": "spain/realoviedo.png" },
      { "rank": 6, "team": "Granada", "MP": 42, "MW": 19, "MD": 13, "ML": 10, "GF": 55, "GA": 42, "logo": "spain/granada.png" },
      { "rank": 7, "team": "Valladolid", "MP": 42, "MW": 18, "MD": 14, "ML": 10, "GF": 53, "GA": 43, "logo": "spain/valladolid.png" },
      { "rank": 8, "team": "Sporting Gijón", "MP": 42, "MW": 18, "MD": 12, "ML": 12, "GF": 52, "GA": 44, "logo": "spain/sportinggijon.png" },
      { "rank": 9, "team": "Cádiz", "MP": 42, "MW": 17, "MD": 14, "ML": 11, "GF": 50, "GA": 43, "logo": "spain/cadiz.png" },
      { "rank": 10, "team": "Leganes", "MP": 42, "MW": 16, "MD": 15, "ML": 11, "GF": 48, "GA": 43, "logo": "spain/leganes.png" },
      { "rank": 11, "team": "Mallorca", "MP": 42, "MW": 16, "MD": 14, "ML": 12, "GF": 49, "GA": 45, "logo": "spain/mallorca.png" },
      { "rank": 12, "team": "Tenerife", "MP": 42, "MW": 15, "MD": 15, "ML": 12, "GF": 47, "GA": 45, "logo": "spain/tenerife.png" },
      { "rank": 13, "team": "Burgos", "MP": 42, "MW": 15, "MD": 14, "ML": 13, "GF": 45, "GA": 45, "logo": "spain/burgos.png" },
      { "rank": 14, "team": "Albacete", "MP": 42, "MW": 14, "MD": 15, "ML": 13, "GF": 44, "GA": 46, "logo": "spain/albacete.png" },
      { "rank": 15, "team": "Córdoba", "MP": 42, "MW": 14, "MD": 14, "ML": 14, "GF": 43, "GA": 46, "logo": "spain/cordoba.png" },
      { "rank": 16, "team": "Eldense", "MP": 42, "MW": 13, "MD": 15, "ML": 14, "GF": 42, "GA": 47, "logo": "spain/eldense.png" },
      { "rank": 17, "team": "Castellón", "MP": 42, "MW": 13, "MD": 14, "ML": 15, "GF": 41, "GA": 48, "logo": "spain/castellon.png" },
      { "rank": 18, "team": "Andorra", "MP": 42, "MW": 12, "MD": 15, "ML": 15, "GF": 40, "GA": 49, "logo": "spain/andorra.png" },
      { "rank": 19, "team": "Ceuta", "MP": 42, "MW": 11, "MD": 15, "ML": 16, "GF": 38, "GA": 50, "logo": "spain/ceuta.png" },
      { "rank": 20, "team": "Sabadell", "MP": 42, "MW": 10, "MD": 15, "ML": 17, "GF": 36, "GA": 51, "logo": "spain/sabadell.png" },
      { "rank": 21, "team": "Real Sociedad B", "MP": 42, "MW": 9, "MD": 14, "ML": 19, "GF": 34, "GA": 53, "logo": "spain/realsociedadb.png" },
      { "rank": 22, "team": "Celta de Vigo II", "MP": 42, "MW": 7, "MD": 13, "ML": 22, "GF": 30, "GA": 58, "logo": "spain/celtavigoii.png" }
    ],
    "fixtures": [
      { "home": "Albacete", "away": "Mallorca", "date": "2026-12-20" },
      { "home": "Almería", "away": "Valladolid", "date": "2026-12-20" },
      { "home": "FC Andorra", "away": "Cádiz", "date": "2026-12-20" },
      { "home": "Burgos", "away": "Girona", "date": "2026-12-20" },
      { "home": "Castellón", "away": "Granada", "date": "2026-12-20" },
      { "home": "Celta de Vigo B", "away": "Eldense", "date": "2026-12-20" },
      { "home": "AD Ceuta FC", "away": "Eibar", "date": "2026-12-20" },
      { "home": "Sporting Gijón", "away": "Leganes", "date": "2026-12-20" },
      { "home": "Real Sociedad B", "away": "Córdoba", "date": "2026-12-20" },
      { "home": "Sabadell", "away": "Las Palmas", "date": "2026-12-20" },
      { "home": "Tenerife", "away": "Real Oviedo", "date": "2026-12-20" },
      { "home": "Cádiz", "away": "Albacete", "date": "2027-01-03" },
      { "home": "Córdoba", "away": "FC Andorra", "date": "2027-01-03" },
      { "home": "Eibar", "away": "Real Sociedad B", "date": "2027-01-03" },
      { "home": "Eldense", "away": "AD Ceuta FC", "date": "2027-01-03" },
      { "home": "Girona", "away": "Sabadell", "date": "2027-01-03" },
      { "home": "Granada", "away": "Almería", "date": "2027-01-03" },
      { "home": "Las Palmas", "away": "Tenerife", "date": "2027-01-03" },
      { "home": "Leganes", "away": "Celta de Vigo B", "date": "2027-01-03" },
      { "home": "Mallorca", "away": "Sporting Gijón", "date": "2027-01-03" }
    ]
  },
// ============================================================
//  Greece - SUPER LEAGUE
// ============================================================


"Greek Super League": {
    "id": "greek-super-league",
    "logo": "greece/superleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "AEK", "MP": 26, "MW": 18, "MD": 6, "ML": 2, "GF": 49, "GA": 17, "logo": "greece/aek.png" },
      { "rank": 2, "team": "Olympiacos", "MP": 26, "MW": 17, "MD": 7, "ML": 2, "GF": 45, "GA": 11, "logo": "greece/olympiacos.png" },
      { "rank": 3, "team": "PAOK", "MP": 26, "MW": 17, "MD": 6, "ML": 3, "GF": 52, "GA": 17, "logo": "greece/paok.png" },
      { "rank": 4, "team": "Panathinaikos", "MP": 26, "MW": 14, "MD": 7, "ML": 5, "GF": 44, "GA": 26, "logo": "greece/panathinaikos.png" },
      { "rank": 5, "team": "Levadiakos", "MP": 26, "MW": 12, "MD": 6, "ML": 8, "GF": 51, "GA": 37, "logo": "greece/levadiakos.png" },
      { "rank": 6, "team": "OFI", "MP": 26, "MW": 10, "MD": 2, "ML": 14, "GF": 34, "GA": 45, "logo": "greece/ofi.png" },
      { "rank": 7, "team": "Volos", "MP": 26, "MW": 9, "MD": 4, "ML": 13, "GF": 26, "GA": 38, "logo": "greece/volos.png" },
      { "rank": 8, "team": "Aris", "MP": 26, "MW": 6, "MD": 12, "ML": 8, "GF": 20, "GA": 27, "logo": "greece/aris.png" },
      { "rank": 9, "team": "Atromitos", "MP": 26, "MW": 7, "MD": 8, "ML": 11, "GF": 26, "GA": 30, "logo": "greece/atromitos.png" },
      { "rank": 10, "team": "Kifisia", "MP": 26, "MW": 6, "MD": 9, "ML": 11, "GF": 32, "GA": 42, "logo": "greece/kifisia.png" },
      { "rank": 11, "team": "Panetolikos", "MP": 26, "MW": 7, "MD": 5, "ML": 14, "GF": 24, "GA": 38, "logo": "greece/panetolikos.png" },
      { "rank": 12, "team": "AEL", "MP": 26, "MW": 4, "MD": 11, "ML": 11, "GF": 22, "GA": 39, "logo": "greece/ael.png" },
      { "rank": 13, "team": "Panserraikos", "MP": 26, "MW": 4, "MD": 5, "ML": 17, "GF": 16, "GA": 55, "logo": "greece/panserraikos.png" },
      { "rank": 14, "team": "Asteras Tripolis", "MP": 26, "MW": 3, "MD": 8, "ML": 15, "GF": 22, "GA": 41, "logo": "greece/asterastripolis.png" }
    ],
    "fixtures": [
      { "home": "Volos", "away": "Levadiakos", "date": "2026-12-19" },
      { "home": "Asteras Tripolis", "away": "PAOK", "date": "2026-12-19" },
      { "home": "Kifisia", "away": "Atromitos", "date": "2026-12-19" },
      { "home": "Olympiacos", "away": "Panetolikos", "date": "2026-12-20" },
      { "home": "Panathinaikos", "away": "Iraklis", "date": "2026-12-20" },
      { "home": "OFI", "away": "Kalamata", "date": "2026-12-20" },
      { "home": "Aris", "away": "AEK", "date": "2026-12-20" },
      { "home": "Olympiacos", "away": "AEK", "date": "2026-12-23" },
      { "home": "Levadiakos", "away": "OFI", "date": "2027-01-09" },
      { "home": "AEK", "away": "Atromitos", "date": "2027-01-09" },
      { "home": "Kalamata", "away": "Olympiacos", "date": "2027-01-09" },
      { "home": "Iraklis", "away": "Volos", "date": "2027-01-09" },
      { "home": "Asteras Tripolis", "away": "Panathinaikos", "date": "2027-01-10" },
      { "home": "Aris", "away": "PAOK", "date": "2027-01-10" },
      { "home": "Panetolikos", "away": "Kifisia", "date": "2027-01-10" },
      { "home": "Volos", "away": "Aris", "date": "2027-01-16" },
      { "home": "Atromitos", "away": "Panetolikos", "date": "2027-01-16" },
      { "home": "Levadiakos", "away": "Iraklis", "date": "2027-01-16" },
      { "home": "OFI", "away": "Panathinaikos", "date": "2027-01-16" },
      { "home": "Kifisia", "away": "Asteras Tripolis", "date": "2027-01-16" },
      { "home": "AEK", "away": "Kalamata", "date": "2027-01-16" },
      { "home": "PAOK", "away": "Olympiacos", "date": "2027-01-16" },
      { "home": "Volos", "away": "OFI", "date": "2027-01-23" },
      { "home": "Kalamata", "away": "Asteras Tripolis", "date": "2027-01-23" },
      { "home": "Olympiacos", "away": "Levadiakos", "date": "2027-01-23" },
      { "home": "Aris", "away": "Kifisia", "date": "2027-01-23" },
      { "home": "Panathinaikos", "away": "Atromitos", "date": "2027-01-23" },
      { "home": "Panetolikos", "away": "AEK", "date": "2027-01-23" },
      { "home": "Iraklis", "away": "PAOK", "date": "2027-01-23" },
      { "home": "Atromitos", "away": "Aris", "date": "2027-01-30" },
      { "home": "PAOK", "away": "Panetolikos", "date": "2027-01-30" },
      { "home": "Panathinaikos", "away": "Olympiacos", "date": "2027-01-30" },
      { "home": "Kifisia", "away": "Volos", "date": "2027-01-30" },
      { "home": "Iraklis", "away": "Asteras Tripolis", "date": "2027-01-30" },
      { "home": "Levadiakos", "away": "Kalamata", "date": "2027-01-30" },
      { "home": "OFI", "away": "AEK", "date": "2027-01-30" }
    ]
  },
  
  // ============================================================
//  ITALY - SERIE B
// ============================================================

"Italian Serie B": {
    "id": "italian-serie-b",
    "logo": "italy/serieb.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Palermo", "MP": 38, "MW": 22, "MD": 9, "ML": 7, "GF": 58, "GA": 35, "logo": "italy/palermo.png" },
      { "rank": 2, "team": "Cremonese", "MP": 38, "MW": 21, "MD": 10, "ML": 7, "GF": 56, "GA": 34, "logo": "italy/cremonese.png" },
      { "rank": 3, "team": "Sampdoria", "MP": 38, "MW": 20, "MD": 10, "ML": 8, "GF": 55, "GA": 36, "logo": "italy/sampdoria.png" },
      { "rank": 4, "team": "Empoli", "MP": 38, "MW": 19, "MD": 11, "ML": 8, "GF": 53, "GA": 36, "logo": "italy/empoli.png" },
      { "rank": 5, "team": "Pisa", "MP": 38, "MW": 18, "MD": 12, "ML": 8, "GF": 52, "GA": 37, "logo": "italy/pisa.png" },
      { "rank": 6, "team": "Verona", "MP": 38, "MW": 17, "MD": 12, "ML": 9, "GF": 50, "GA": 38, "logo": "italy/verona.png" },
      { "rank": 7, "team": "Benevento", "MP": 38, "MW": 16, "MD": 13, "ML": 9, "GF": 48, "GA": 38, "logo": "italy/benevento.png" },
      { "rank": 8, "team": "Modena", "MP": 38, "MW": 15, "MD": 13, "ML": 10, "GF": 47, "GA": 39, "logo": "italy/modena.png" },
      { "rank": 9, "team": "Cesena", "MP": 38, "MW": 14, "MD": 14, "ML": 10, "GF": 46, "GA": 40, "logo": "italy/cesena.png" },
      { "rank": 10, "team": "Catanzaro", "MP": 38, "MW": 14, "MD": 13, "ML": 11, "GF": 45, "GA": 40, "logo": "italy/catanzaro.png" },
      { "rank": 11, "team": "Avellino", "MP": 38, "MW": 13, "MD": 14, "ML": 11, "GF": 44, "GA": 41, "logo": "italy/avellino.png" },
      { "rank": 12, "team": "Padova", "MP": 38, "MW": 12, "MD": 14, "ML": 12, "GF": 42, "GA": 42, "logo": "italy/padova.png" },
      { "rank": 13, "team": "Mantova", "MP": 38, "MW": 12, "MD": 13, "ML": 13, "GF": 41, "GA": 43, "logo": "italy/mantova.png" },
      { "rank": 14, "team": "LR Vicenza", "MP": 38, "MW": 11, "MD": 14, "ML": 13, "GF": 40, "GA": 44, "logo": "italy/lrvicenza.png" },
      { "rank": 15, "team": "Juve Stabia", "MP": 38, "MW": 11, "MD": 13, "ML": 14, "GF": 39, "GA": 45, "logo": "italy/juvestabia.png" },
      { "rank": 16, "team": "Carrarese", "MP": 38, "MW": 10, "MD": 14, "ML": 14, "GF": 38, "GA": 46, "logo": "italy/carrarese.png" },
      { "rank": 17, "team": "Ascoli", "MP": 38, "MW": 10, "MD": 13, "ML": 15, "GF": 37, "GA": 47, "logo": "italy/ascoli.png" },
      { "rank": 18, "team": "Entella", "MP": 38, "MW": 9, "MD": 14, "ML": 15, "GF": 36, "GA": 48, "logo": "italy/entella.png" },
      { "rank": 19, "team": "Arezzo", "MP": 38, "MW": 8, "MD": 13, "ML": 17, "GF": 34, "GA": 50, "logo": "italy/arezzo.png" },
      { "rank": 20, "team": "FCS", "MP": 38, "MW": 6, "MD": 12, "ML": 20, "GF": 30, "GA": 55, "logo": "italy/fcs.png" }
    ],
    "fixtures": [
      { "home": "Carrarese", "away": "Avellino", "date": "2026-12-19" },
      { "home": "Juve Stabia", "away": "Mantova", "date": "2026-12-19" },
      { "home": "Padova", "away": "Cesena", "date": "2026-12-19" },
      { "home": "Vicenza", "away": "FCS", "date": "2026-12-19" },
      { "home": "Benevento", "away": "Pisa", "date": "2026-12-19" },
      { "home": "Empoli", "away": "Sampdoria", "date": "2026-12-19" },
      { "home": "Ascoli", "away": "Modena", "date": "2026-12-19" },
      { "home": "Catanzaro", "away": "Arezzo", "date": "2026-12-20" },
      { "home": "Palermo", "away": "Entella", "date": "2026-12-20" },
      { "home": "Avellino", "away": "Juve Stabia", "date": "2026-12-26" },
      { "home": "Modena", "away": "Palermo", "date": "2026-12-27" },
      { "home": "FCS", "away": "Carrarese", "date": "2026-12-27" },
      { "home": "Mantova", "away": "Padova", "date": "2026-12-27" },
      { "home": "Entella", "away": "Benevento", "date": "2026-12-27" },
      { "home": "Catanzaro", "away": "Empoli", "date": "2026-12-27" },
      { "home": "Cremonese", "away": "Ascoli", "date": "2026-12-27" },
      { "home": "Arezzo", "away": "Vicenza", "date": "2026-12-27" },
      { "home": "Cesena", "away": "Pisa", "date": "2026-12-27" },
      { "home": "Sampdoria", "away": "Verona", "date": "2026-12-27" },
      { "home": "FCS", "away": "Benevento", "date": "2027-01-09" },
      { "home": "Vicenza", "away": "Entella", "date": "2027-01-09" },
      { "home": "Padova", "away": "Cremonese", "date": "2027-01-09" },
      { "home": "Cesena", "away": "Modena", "date": "2027-01-09" },
      { "home": "Juve Stabia", "away": "Sampdoria", "date": "2027-01-09" },
      { "home": "Mantova", "away": "Carrarese", "date": "2027-01-09" },
      { "home": "Palermo", "away": "Empoli", "date": "2027-01-09" },
      { "home": "Arezzo", "away": "Verona", "date": "2027-01-09" },
      { "home": "Ascoli", "away": "Catanzaro", "date": "2027-01-10" },
      { "home": "Pisa", "away": "Avellino", "date": "2027-01-10" },
      { "home": "Sampdoria", "away": "Mantova", "date": "2027-01-15" },
      { "home": "Benevento", "away": "Arezzo", "date": "2027-01-16" },
      { "home": "Empoli", "away": "Modena", "date": "2027-01-16" },
      { "home": "Avellino", "away": "Entella", "date": "2027-01-16" },
      { "home": "Carrarese", "away": "Padova", "date": "2027-01-16" },
      { "home": "Ascoli", "away": "FCS", "date": "2027-01-16" },
      { "home": "Catanzaro", "away": "Cesena", "date": "2027-01-16" },
      { "home": "Palermo", "away": "Pisa", "date": "2027-01-16" },
      { "home": "Verona", "away": "Juve Stabia", "date": "2027-01-17" },
      { "home": "Cremonese", "away": "Vicenza", "date": "2027-01-17" },
      { "home": "Cesena", "away": "Benevento", "date": "2027-01-22" },
      { "home": "Mantova", "away": "Avellino", "date": "2027-01-23" },
      { "home": "Padova", "away": "Catanzaro", "date": "2027-01-23" },
      { "home": "Modena", "away": "Carrarese", "date": "2027-01-23" },
      { "home": "FCS", "away": "Palermo", "date": "2027-01-23" },
      { "home": "Juve Stabia", "away": "Cremonese", "date": "2027-01-23" },
      { "home": "Pisa", "away": "Verona", "date": "2027-01-23" },
      { "home": "Entella", "away": "Sampdoria", "date": "2027-01-23" },
      { "home": "Vicenza", "away": "Ascoli", "date": "2027-01-24" },
      { "home": "Arezzo", "away": "Empoli", "date": "2027-01-24" },
      { "home": "Verona", "away": "Modena", "date": "2027-01-29" },
      { "home": "Empoli", "away": "Mantova", "date": "2027-01-30" },
      { "home": "Entella", "away": "FCS", "date": "2027-01-30" },
      { "home": "Avellino", "away": "Cesena", "date": "2027-01-30" },
      { "home": "Carrarese", "away": "Vicenza", "date": "2027-01-30" },
      { "home": "Ascoli", "away": "Padova", "date": "2027-01-30" },
      { "home": "Cremonese", "away": "Pisa", "date": "2027-01-30" },
      { "home": "Palermo", "away": "Arezzo", "date": "2027-01-30" },
      { "home": "Benevento", "away": "Sampdoria", "date": "2027-01-31" },
      { "home": "Catanzaro", "away": "Juve Stabia", "date": "2027-01-31" }
    ]
  },

// ============================================================
//  FRANCE - LIGUE 2
// ============================================================

"French Ligue 2": {
    id: "french-ligue-2",
    logo: "france/ligue2.png",
    isBasketball: false,
    season: "2026-27",
    teams: [
        { rank: 1, team: "Troyes", MP: 34, MW: 20, MD: 7, ML: 7, GF: 60, GA: 33, logo: "france/troyes.png" },
        { rank: 2, team: "Le Mans", MP: 34, MW: 16, MD: 14, ML: 4, GF: 50, GA: 31, logo: "france/lemans.png" },
        { rank: 3, team: "St-Étienne", MP: 34, MW: 18, MD: 6, ML: 10, GF: 59, GA: 38, logo: "france/stetienne.png" },
        { rank: 4, team: "Red Star", MP: 34, MW: 16, MD: 10, ML: 8, GF: 45, GA: 37, logo: "france/redstar.png" },
        { rank: 5, team: "Rodez", MP: 34, MW: 15, MD: 13, ML: 6, GF: 45, GA: 39, logo: "france/rodez.png" },
        { rank: 6, team: "Reims", MP: 34, MW: 14, MD: 14, ML: 6, GF: 53, GA: 35, logo: "france/reims.png" },
        { rank: 7, team: "Annecy", MP: 34, MW: 15, MD: 7, ML: 12, GF: 49, GA: 39, logo: "france/annecy.png" },
        { rank: 8, team: "Montpellier", MP: 34, MW: 14, MD: 9, ML: 11, GF: 41, GA: 31, logo: "france/montpellier.png" },
        { rank: 9, team: "Pau", MP: 34, MW: 12, MD: 9, ML: 13, GF: 48, GA: 62, logo: "france/pau.png" },
        { rank: 10, team: "Dunkerque", MP: 34, MW: 11, MD: 10, ML: 13, GF: 53, GA: 45, logo: "france/dunkerque.png" },
        { rank: 11, team: "Guingamp", MP: 34, MW: 10, MD: 10, ML: 14, GF: 42, GA: 49, logo: "france/guingamp.png" },
        { rank: 12, team: "Grenoble", MP: 34, MW: 8, MD: 15, ML: 11, GF: 33, GA: 39, logo: "france/grenoble.png" },
        { rank: 13, team: "Clermont", MP: 34, MW: 9, MD: 10, ML: 15, GF: 38, GA: 44, logo: "france/clermont.png" },
        { rank: 14, team: "AS Nancy Lorraine", MP: 34, MW: 9, MD: 10, ML: 15, GF: 35, GA: 52, logo: "france/nancy.png" },
        { rank: 15, team: "Boulogne", MP: 34, MW: 9, MD: 9, ML: 16, GF: 34, GA: 49, logo: "france/boulogne.png" },
        { rank: 16, team: "Laval", MP: 34, MW: 6, MD: 14, ML: 14, GF: 30, GA: 48, logo: "france/laval.png" },
        { rank: 17, team: "Bastia", MP: 34, MW: 5, MD: 13, ML: 16, GF: 23, GA: 39, logo: "france/bastia.png" },
        { rank: 18, team: "Amiens", MP: 34, MW: 6, MD: 6, ML: 22, GF: 37, GA: 65, logo: "france/amiens.png" }
    ],
    fixtures: [
      { "home": "Metz", "away": "AS Nancy Lorraine", "date": "2027-01-02" },
      { "home": "Clermont", "away": "Pau", "date": "2027-01-02" },
      { "home": "Dijon", "away": "Nantes", "date": "2027-01-02" },
      { "home": "Grenoble", "away": "Sochaux", "date": "2027-01-02" },
      { "home": "Rodez", "away": "Red Star", "date": "2027-01-02" },
      { "home": "Dunkerque", "away": "Boulogne", "date": "2027-01-02" },
      { "home": "Reims", "away": "Laval", "date": "2027-01-02" },
      { "home": "Montpellier", "away": "Guingamp", "date": "2027-01-02" },
      { "home": "Annecy", "away": "St-Étienne", "date": "2027-01-04" }
    ]
},
// ============================================================
    //  GERMANY - BUNDESLIGA 2
    // ============================================================
	"German Bundesliga 2": {
    "id": "german-bundesliga-2",
    "logo": "germany/bundesliga2.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Schalke", "MP": 34, "MW": 21, "MD": 7, "ML": 6, "GF": 50, "GA": 31, "logo": "germany/schalke.png" },
      { "rank": 2, "team": "SV Elversberg", "MP": 34, "MW": 18, "MD": 8, "ML": 8, "GF": 64, "GA": 39, "logo": "germany/elversberg.png" },
      { "rank": 3, "team": "Paderborn", "MP": 34, "MW": 18, "MD": 8, "ML": 8, "GF": 59, "GA": 45, "logo": "germany/paderborn.png" },
      { "rank": 4, "team": "Hannover 96", "MP": 34, "MW": 16, "MD": 12, "ML": 6, "GF": 60, "GA": 44, "logo": "germany/hannover.png" },
      { "rank": 5, "team": "Darmstadt", "MP": 34, "MW": 13, "MD": 13, "ML": 8, "GF": 57, "GA": 45, "logo": "germany/darmstadt.png" },
      { "rank": 6, "team": "1. FCK", "MP": 34, "MW": 16, "MD": 4, "ML": 14, "GF": 52, "GA": 47, "logo": "germany/fck.png" },
      { "rank": 7, "team": "Hertha", "MP": 34, "MW": 14, "MD": 9, "ML": 11, "GF": 47, "GA": 44, "logo": "germany/hertha.png" },
      { "rank": 8, "team": "Nürnberg", "MP": 34, "MW": 12, "MD": 10, "ML": 12, "GF": 47, "GA": 45, "logo": "germany/nurnberg.png" },
      { "rank": 9, "team": "Bochum", "MP": 34, "MW": 11, "MD": 11, "ML": 12, "GF": 49, "GA": 47, "logo": "germany/bochum.png" },
      { "rank": 10, "team": "Karlsruher", "MP": 34, "MW": 12, "MD": 8, "ML": 14, "GF": 53, "GA": 64, "logo": "germany/karlsruher.png" },
      { "rank": 11, "team": "Dynamo", "MP": 34, "MW": 11, "MD": 8, "ML": 15, "GF": 54, "GA": 53, "logo": "germany/dynamo.png" },
      { "rank": 12, "team": "Holstein Kiel", "MP": 34, "MW": 11, "MD": 8, "ML": 15, "GF": 44, "GA": 48, "logo": "germany/holsteinkiel.png" },
      { "rank": 13, "team": "Arminia", "MP": 34, "MW": 10, "MD": 9, "ML": 15, "GF": 53, "GA": 51, "logo": "germany/arminia.png" },
      { "rank": 14, "team": "1. FC Magdeburg", "MP": 34, "MW": 12, "MD": 3, "ML": 19, "GF": 52, "GA": 58, "logo": "germany/magdeburg.png" },
      { "rank": 15, "team": "Eintracht Braunschweig", "MP": 34, "MW": 10, "MD": 7, "ML": 17, "GF": 36, "GA": 54, "logo": "germany/braunschweig.png" },
      { "rank": 16, "team": "Fürth", "MP": 34, "MW": 10, "MD": 7, "ML": 17, "GF": 49, "GA": 68, "logo": "germany/furth.png" },
      { "rank": 17, "team": "Düsseldorf", "MP": 34, "MW": 11, "MD": 4, "ML": 19, "GF": 33, "GA": 53, "logo": "germany/dusseldorf.png" },
      { "rank": 18, "team": "Preußen Münster", "MP": 34, "MW": 6, "MD": 12, "ML": 16, "GF": 38, "GA": 61, "logo": "germany/preussenmunster.png" }
    ],
    "fixtures": [
      { "home": "Energie Cottbus", "away": "Holstein Kiel", "date": "2026-12-18" },
      { "home": "St. Pauli", "away": "Hertha", "date": "2026-12-19" },
      { "home": "Wolfsburg", "away": "Arminia", "date": "2026-12-19" },
      { "home": "Karlsruher", "away": "Dynamo", "date": "2026-12-19" },
      { "home": "Bochum", "away": "Magdeburg", "date": "2026-12-19" },
      { "home": "Hannover 96", "away": "1. FCK", "date": "2026-12-20" },
      { "home": "Heidenheim", "away": "Eintracht Braunschweig", "date": "2026-12-20" },
      { "home": "Darmstadt", "away": "Fürth", "date": "2026-12-20" }
    ]
  },

// ============================================================
    //  NETHERLANDS - EERSTE DIVISIE
    // ============================================================
	"Netherlands Eerste Divisie": {
    "id": "netherlands-eerste-divisie",
    "logo": "netherlands/eerstedivisie.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Den Haag", "MP": 38, "MW": 29, "MD": 2, "ML": 7, "GF": 90, "GA": 37, "logo": "netherlands/denhaag.png" },
      { "rank": 2, "team": "Cambuur", "MP": 38, "MW": 23, "MD": 9, "ML": 6, "GF": 75, "GA": 48, "logo": "netherlands/cambuur.png" },
      { "rank": 3, "team": "Willem II", "MP": 38, "MW": 20, "MD": 8, "ML": 10, "GF": 59, "GA": 42, "logo": "netherlands/willemii.png" },
      { "rank": 4, "team": "De Graafschap", "MP": 38, "MW": 18, "MD": 9, "ML": 11, "GF": 74, "GA": 58, "logo": "netherlands/degraafschap.png" },
      { "rank": 5, "team": "Almere", "MP": 38, "MW": 18, "MD": 4, "ML": 16, "GF": 78, "GA": 63, "logo": "netherlands/almere.png" },
      { "rank": 6, "team": "RKC Waalwijk", "MP": 38, "MW": 16, "MD": 10, "ML": 12, "GF": 71, "GA": 59, "logo": "netherlands/rkcwaalwijk.png" },
      { "rank": 7, "team": "Jong PSV", "MP": 38, "MW": 17, "MD": 5, "ML": 16, "GF": 66, "GA": 64, "logo": "netherlands/jongpsv.png" },
      { "rank": 8, "team": "Roda", "MP": 38, "MW": 14, "MD": 13, "ML": 11, "GF": 59, "GA": 54, "logo": "netherlands/roda.png" },
      { "rank": 9, "team": "Den Bosch", "MP": 38, "MW": 14, "MD": 9, "ML": 15, "GF": 65, "GA": 69, "logo": "netherlands/denbosch.png" },
      { "rank": 10, "team": "Dordrecht", "MP": 38, "MW": 12, "MD": 11, "ML": 15, "GF": 48, "GA": 56, "logo": "netherlands/dordrecht.png" },
      { "rank": 11, "team": "FC Eindhoven", "MP": 38, "MW": 14, "MD": 5, "ML": 19, "GF": 51, "GA": 69, "logo": "netherlands/fceindhoven.png" },
      { "rank": 12, "team": "Jong FC Utrecht", "MP": 38, "MW": 12, "MD": 10, "ML": 16, "GF": 58, "GA": 62, "logo": "netherlands/jongutrecht.png" },
      { "rank": 13, "team": "VVV", "MP": 38, "MW": 13, "MD": 6, "ML": 19, "GF": 50, "GA": 58, "logo": "netherlands/vvv.png" },
      { "rank": 14, "team": "FC Emmen", "MP": 38, "MW": 12, "MD": 9, "ML": 17, "GF": 58, "GA": 72, "logo": "netherlands/fcemmen.png" },
      { "rank": 15, "team": "Vitesse", "MP": 38, "MW": 15, "MD": 11, "ML": 12, "GF": 64, "GA": 55, "logo": "netherlands/vitesse.png" },
      { "rank": 16, "team": "TOP Oss", "MP": 38, "MW": 11, "MD": 11, "ML": 16, "GF": 54, "GA": 64, "logo": "netherlands/toposs.png" },
      { "rank": 17, "team": "Jong AZ", "MP": 38, "MW": 12, "MD": 4, "ML": 22, "GF": 61, "GA": 76, "logo": "netherlands/jongaz.png" },
      { "rank": 18, "team": "Helmond Sport", "MP": 38, "MW": 10, "MD": 9, "ML": 19, "GF": 42, "GA": 62, "logo": "netherlands/helmondsport.png" },
      { "rank": 19, "team": "MVV", "MP": 38, "MW": 9, "MD": 11, "ML": 18, "GF": 41, "GA": 73, "logo": "netherlands/mvv.png" },
      { "rank": 20, "team": "Jong Ajax", "MP": 38, "MW": 9, "MD": 8, "ML": 21, "GF": 50, "GA": 73, "logo": "netherlands/jongajax.png" }
    ],
    "fixtures": [
      { "home": "VVV", "away": "Jong FC Utrecht", "date": "2026-12-19" },
      { "home": "Almere", "away": "Vitesse", "date": "2026-12-19" },
      { "home": "Den Bosch", "away": "De Graafschap", "date": "2027-01-08" },
      { "home": "FC Volendam", "away": "Helmond Sport", "date": "2027-01-08" },
      { "home": "Roda", "away": "VVV", "date": "2027-01-08" },
      { "home": "FC Eindhoven", "away": "Jong AZ", "date": "2027-01-08" },
      { "home": "FC Emmen", "away": "RKC Waalwijk", "date": "2027-01-09" },
      { "home": "Heracles", "away": "NAC", "date": "2027-01-10" },
      { "home": "TOP Oss", "away": "Vitesse", "date": "2027-01-10" },
      { "home": "Jong FC Utrecht", "away": "MVV", "date": "2027-01-11" },
      { "home": "Jong Ajax", "away": "Dordrecht", "date": "2027-01-11" },
      { "home": "Jong PSV", "away": "Almere", "date": "2027-01-11" },
      { "home": "De Graafschap", "away": "FC Eindhoven", "date": "2027-01-15" },
      { "home": "Vitesse", "away": "Jong Ajax", "date": "2027-01-15" },
      { "home": "NAC", "away": "Jong PSV", "date": "2027-01-15" },
      { "home": "MVV", "away": "Den Bosch", "date": "2027-01-15" },
      { "home": "Dordrecht", "away": "Jong FC Utrecht", "date": "2027-01-15" },
      { "home": "RKC Waalwijk", "away": "Roda", "date": "2027-01-15" },
      { "home": "VVV", "away": "FC Volendam", "date": "2027-01-15" },
      { "home": "Helmond Sport", "away": "TOP Oss", "date": "2027-01-15" },
      { "home": "Almere", "away": "FC Emmen", "date": "2027-01-16" },
      { "home": "Jong AZ", "away": "Heracles", "date": "2027-01-18" }

    ]
  },
  
	
	// ============================================================
//  BELGIUM - PRO LEAGUE
// ============================================================

"Belgian Pro League": {
    id: "belgian-pro-league",
    logo: "belgium/proleague.png",
    isBasketball: false,
    season: "2025-26",
    teams: [
        { rank: 1, team: "Union", MP: 30, MW: 19, MD: 9, ML: 2, GF: 50, GA: 17, logo: "belgium/union.png" },
        { rank: 2, team: "Club Brugge", MP: 30, MW: 20, MD: 3, ML: 7, GF: 59, GA: 36, logo: "belgium/clubbrugge.png" },
        { rank: 3, team: "STVV", MP: 30, MW: 18, MD: 3, ML: 9, GF: 47, GA: 35, logo: "belgium/stvv.png" },
        { rank: 4, team: "Gent", MP: 30, MW: 13, MD: 6, ML: 11, GF: 49, GA: 43, logo: "belgium/gent.png" },
        { rank: 5, team: "Mechelen", MP: 30, MW: 12, MD: 9, ML: 9, GF: 39, GA: 37, logo: "belgium/mechelen.png" },
        { rank: 6, team: "Anderlecht", MP: 30, MW: 12, MD: 8, ML: 10, GF: 43, GA: 39, logo: "belgium/anderlecht.png" },
        { rank: 7, team: "Genk", MP: 30, MW: 11, MD: 9, ML: 10, GF: 46, GA: 47, logo: "belgium/genk.png" },
        { rank: 8, team: "Standard", MP: 30, MW: 11, MD: 7, ML: 12, GF: 27, GA: 35, logo: "belgium/standard.png" },
        { rank: 9, team: "Westerlo", MP: 30, MW: 10, MD: 9, ML: 11, GF: 36, GA: 40, logo: "belgium/westerlo.png" },
        { rank: 10, team: "Antwerp", MP: 30, MW: 9, MD: 8, ML: 13, GF: 31, GA: 32, logo: "belgium/antwerp.png" },
        { rank: 11, team: "Charleroi", MP: 30, MW: 9, MD: 7, ML: 14, GF: 38, GA: 42, logo: "belgium/charleroi.png" },
        { rank: 12, team: "OH Leuven", MP: 30, MW: 9, MD: 7, ML: 14, GF: 32, GA: 43, logo: "belgium/ohleuven.png" },
        { rank: 13, team: "Zulte Waregem", MP: 30, MW: 8, MD: 8, ML: 14, GF: 38, GA: 47, logo: "belgium/zultewaregem.png" },
        { rank: 14, team: "Cercle Brugge", MP: 30, MW: 7, MD: 10, ML: 13, GF: 39, GA: 47, logo: "belgium/cerclebrugge.png" },
        { rank: 15, team: "La Louvière", MP: 30, MW: 6, MD: 13, ML: 11, GF: 30, GA: 37, logo: "belgium/lalouviere.png" },
        { rank: 16, team: "Dender", MP: 30, MW: 3, MD: 10, ML: 17, GF: 24, GA: 51, logo: "belgium/dender.png" }
    ],
    fixtures: [
      { "home": "Beveren", "away": "Mechelen", "date": "2026-12-19" },
      { "home": "Cercle Brugge", "away": "Zulte Waregem", "date": "2026-12-19" },
      { "home": "Charleroi", "away": "Genk", "date": "2026-12-19" },
      { "home": "Lommel", "away": "La Louvière", "date": "2026-12-19" },
      { "home": "Standard", "away": "Anderlecht", "date": "2026-12-20" },
      { "home": "STVV", "away": "Kortrijk", "date": "2026-12-20" },
      { "home": "Union", "away": "Club Brugge", "date": "2026-12-20" },
      { "home": "Westerlo", "away": "Gent", "date": "2026-12-20" },
      { "home": "Club Brugge", "away": "Charleroi", "date": "2026-12-26" },
      { "home": "Kortrijk", "away": "Cercle Brugge", "date": "2026-12-26" },
      { "home": "OH Leuven", "away": "Westerlo", "date": "2026-12-26" },
      { "home": "La Louvière", "away": "Beveren", "date": "2026-12-26" },
      { "home": "Standard", "away": "Union", "date": "2026-12-26" },
      { "home": "Anderlecht", "away": "STVV", "date": "2026-12-27" },
      { "home": "Genk", "away": "Lommel", "date": "2026-12-27" },
      { "home": "Gent", "away": "Antwerp", "date": "2026-12-27" },
      { "home": "Mechelen", "away": "Zulte Waregem", "date": "2026-12-27" },
      { "home": "Beveren", "away": "Club Brugge", "date": "2027-01-15" },
      { "home": "Lommel", "away": "Anderlecht", "date": "2027-01-16" },
      { "home": "Union", "away": "La Louvière", "date": "2027-01-16" },
      { "home": "Antwerp", "away": "Mechelen", "date": "2027-01-16" },
      { "home": "Westerlo", "away": "Kortrijk", "date": "2027-01-16" },
      { "home": "STVV", "away": "Standard", "date": "2027-01-17" },
      { "home": "Cercle Brugge", "away": "Genk", "date": "2027-01-17" },
      { "home": "Charleroi", "away": "Gent", "date": "2027-01-17" },
      { "home": "Zulte Waregem", "away": "OH Leuven", "date": "2027-01-17" },
      { "home": "Mechelen", "away": "Lommel", "date": "2027-01-22" },
      { "home": "OH Leuven", "away": "STVV", "date": "2027-01-23" },
      { "home": "Club Brugge", "away": "La Louvière", "date": "2027-01-23" },
      { "home": "Charleroi", "away": "Antwerp", "date": "2027-01-23" },
      { "home": "Gent", "away": "Cercle Brugge", "date": "2027-01-23" },
      { "home": "Standard", "away": "Westerlo", "date": "2027-01-24" },
      { "home": "Union", "away": "Beveren", "date": "2027-01-24" },
      { "home": "Kortrijk", "away": "Anderlecht", "date": "2027-01-24" },
      { "home": "Genk", "away": "Zulte Waregem", "date": "2027-01-24" },
      { "home": "Cercle Brugge", "away": "Standard", "date": "2027-01-29" },
      { "home": "La Louvière", "away": "Charleroi", "date": "2027-01-30" },
      { "home": "Lommel", "away": "OH Leuven", "date": "2027-01-30" },
      { "home": "Westerlo", "away": "Genk", "date": "2027-01-30" },
      { "home": "Beveren", "away": "Kortrijk", "date": "2027-01-30" },
      { "home": "Antwerp", "away": "Club Brugge", "date": "2027-01-31" },
      { "home": "Zulte Waregem", "away": "Union", "date": "2027-01-31" },
      { "home": "Anderlecht", "away": "Gent", "date": "2027-01-31" },
      { "home": "STVV", "away": "Mechelen", "date": "2027-01-31" }
    ]
},
// ============================================================
//  BELGIUM - CHALLENGER PRO LEAGUE
// ============================================================

"Belgian Challenger Pro League": {
    id: "belgian-challenger",
    logo: "belgium/challenger.png",
    isBasketball: false,
    season: "2025-26",
    teams: [
        { rank: 1, team: "Beveren", MP: 32, MW: 28, MD: 4, ML: 0, GF: 74, GA: 23, logo: "belgium/beveren.png" },
        { rank: 2, team: "Kortrijk", MP: 32, MW: 21, MD: 4, ML: 7, GF: 59, GA: 33, logo: "belgium/kortrijk.png" },
        { rank: 3, team: "Beerschot", MP: 32, MW: 19, MD: 7, ML: 6, GF: 52, GA: 31, logo: "belgium/beerschot.png" },
        { rank: 4, team: "RFC Liège", MP: 32, MW: 16, MD: 5, ML: 11, GF: 44, GA: 39, logo: "belgium/rfcliege.png" },
        { rank: 5, team: "Lommel", MP: 32, MW: 15, MD: 8, ML: 9, GF: 59, GA: 46, logo: "belgium/lommel.png" },
        { rank: 6, team: "Patro Eisden", MP: 32, MW: 14, MD: 9, ML: 9, GF: 44, GA: 40, logo: "belgium/patroeisden.png" },
        { rank: 7, team: "Eupen", MP: 32, MW: 12, MD: 11, ML: 9, GF: 44, GA: 36, logo: "belgium/eupen.png" },
        { rank: 8, team: "Lokeren", MP: 32, MW: 10, MD: 12, ML: 10, GF: 48, GA: 45, logo: "belgium/lokeren.png" },
        { rank: 9, team: "Jong KAA Gent", MP: 32, MW: 12, MD: 5, ML: 15, GF: 42, GA: 51, logo: "belgium/jonggent.png" },
        { rank: 10, team: "Lierse SK", MP: 32, MW: 10, MD: 8, ML: 14, GF: 35, GA: 42, logo: "belgium/liersesk.png" },
        { rank: 11, team: "RFC Seraing", MP: 32, MW: 8, MD: 11, ML: 13, GF: 37, GA: 44, logo: "belgium/rfcseraing.png" },
        { rank: 12, team: "Francs Borains", MP: 32, MW: 9, MD: 8, ML: 15, GF: 33, GA: 47, logo: "belgium/francsborains.png" },
        { rank: 13, team: "Daring Brussels", MP: 32, MW: 9, MD: 9, ML: 14, GF: 50, GA: 54, logo: "belgium/daringbrussels.png" },
        { rank: 14, team: "RSCA FUTURES", MP: 32, MW: 7, MD: 10, ML: 15, GF: 46, GA: 55, logo: "belgium/rscafutures.png" },
        { rank: 15, team: "Jong Genk", MP: 32, MW: 7, MD: 10, ML: 15, GF: 42, GA: 59, logo: "belgium/jonggenk.png" },
        { rank: 16, team: "Club NXT", MP: 32, MW: 5, MD: 6, ML: 21, GF: 33, GA: 55, logo: "belgium/clubnxt.png" },
        { rank: 17, team: "Olympic Charleroi", MP: 32, MW: 3, MD: 7, ML: 22, GF: 26, GA: 68, logo: "belgium/roccharleroi.png" }
    ],
    fixtures: [
      { "home": "Jong KAA Gent", "away": "RFC Liège", "date": "2026-12-19" },
      { "home": "Dender", "away": "Eupen", "date": "2026-12-19" },
      { "home": "Club NXT", "away": "Francs Borains", "date": "2026-12-19" },
      { "home": "Sporting Hasselt", "away": "Lokeren", "date": "2026-12-20" },
      { "home": "Lierse SK", "away": "Jong Genk", "date": "2026-12-20" },
      { "home": "Seraing", "away": "Jong KAA Gent", "date": "2027-01-15" },
      { "home": "RFC Liège", "away": "Beerschot", "date": "2027-01-15" },
      { "home": "Eupen", "away": "Club NXT", "date": "2027-01-16" },
      { "home": "Lokeren", "away": "Patro Eisden", "date": "2027-01-16" },
      { "home": "Jong Genk", "away": "Dender", "date": "2027-01-16" },
      { "home": "Francs Borains", "away": "Lierse SK", "date": "2027-01-17" },
      { "home": "Virton", "away": "RSCA", "date": "2027-01-17" }
    ]
},
/*
  // ============================================================
    //  USA - MLS
    // ============================================================

   "USA MLS": {
    "id": "usa-mls",
    "logo": "usa/mls.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Nashville", "MP": 33, "MW": 22, "MD": 8, "ML": 3, "GF": 69, "GA": 25, "logo": "usa/nashville.png" },
      { "rank": 2, "team": "Inter Miami", "MP": 33, "MW": 16, "MD": 11, "ML": 6, "GF": 77, "GA": 56, "logo": "usa/intermiami.png" },
      { "rank": 3, "team": "New England", "MP": 33, "MW": 18, "MD": 4, "ML": 11, "GF": 55, "GA": 46, "logo": "usa/newengland.png" },
      { "rank": 4, "team": "Chicago", "MP": 33, "MW": 16, "MD": 7, "ML": 10, "GF": 61, "GA": 50, "logo": "usa/chicago.png" },
      { "rank": 5, "team": "Charlotte", "MP": 33, "MW": 15, "MD": 8, "ML": 10, "GF": 63, "GA": 48, "logo": "usa/charlotte.png" },
      { "rank": 6, "team": "Philadelphia", "MP": 33, "MW": 13, "MD": 8, "ML": 12, "GF": 62, "GA": 51, "logo": "usa/philadelphia.png" },
      { "rank": 7, "team": "Cincinnati", "MP": 33, "MW": 12, "MD": 10, "ML": 11, "GF": 67, "GA": 73, "logo": "usa/cincinnati.png" },
      { "rank": 8, "team": "Columbus", "MP": 33, "MW": 13, "MD": 5, "ML": 15, "GF": 55, "GA": 49, "logo": "usa/columbus.png" },
      { "rank": 9, "team": "Orlando City", "MP": 33, "MW": 12, "MD": 7, "ML": 14, "GF": 62, "GA": 78, "logo": "usa/orlandocity.png" },
      { "rank": 10, "team": "NY Red Bulls", "MP": 33, "MW": 11, "MD": 6, "ML": 16, "GF": 45, "GA": 62, "logo": "usa/nyredbulls.png" },
      { "rank": 11, "team": "New York City", "MP": 33, "MW": 9, "MD": 12, "ML": 12, "GF": 48, "GA": 45, "logo": "usa/nycfc.png" },
      { "rank": 12, "team": "Toronto", "MP": 33, "MW": 9, "MD": 12, "ML": 12, "GF": 51, "GA": 63, "logo": "usa/toronto.png" },
      { "rank": 13, "team": "Atlanta United", "MP": 33, "MW": 9, "MD": 6, "ML": 18, "GF": 43, "GA": 57, "logo": "usa/atlantaunited.png" },
      { "rank": 14, "team": "D.C. United", "MP": 33, "MW": 7, "MD": 12, "ML": 14, "GF": 39, "GA": 60, "logo": "usa/dcunited.png" },
      { "rank": 15, "team": "Montréal", "MP": 33, "MW": 6, "MD": 8, "ML": 19, "GF": 37, "GA": 67, "logo": "usa/montreal.png" },
      { "rank": 16, "team": "Vancouver", "MP": 33, "MW": 18, "MD": 7, "ML": 8, "GF": 72, "GA": 34, "logo": "usa/vancouver.png" },
      { "rank": 17, "team": "Dallas", "MP": 33, "MW": 15, "MD": 10, "ML": 8, "GF": 59, "GA": 50, "logo": "usa/dallas.png" },
      { "rank": 18, "team": "San Jose", "MP": 33, "MW": 14, "MD": 10, "ML": 9, "GF": 56, "GA": 48, "logo": "usa/sanjose.png" },
      { "rank": 19, "team": "St. Louis", "MP": 33, "MW": 14, "MD": 9, "ML": 10, "GF": 58, "GA": 48, "logo": "usa/stlouis.png" },
      { "rank": 20, "team": "Houston Dynamo", "MP": 33, "MW": 14, "MD": 9, "ML": 10, "GF": 43, "GA": 42, "logo": "usa/houstondynamo.png" },
      { "rank": 21, "team": "LAFC", "MP": 33, "MW": 12, "MD": 11, "ML": 10, "GF": 51, "GA": 38, "logo": "usa/lafc.png" },
      { "rank": 22, "team": "LA Galaxy", "MP": 33, "MW": 11, "MD": 11, "ML": 11, "GF": 49, "GA": 55, "logo": "usa/lagalaxy.png" },
      { "rank": 23, "team": "Portland", "MP": 33, "MW": 12, "MD": 7, "ML": 14, "GF": 60, "GA": 61, "logo": "usa/portland.png" },
      { "rank": 24, "team": "Colorado", "MP": 33, "MW": 12, "MD": 7, "ML": 14, "GF": 46, "GA": 47, "logo": "usa/colorado.png" },
      { "rank": 25, "team": "Seattle Sounders", "MP": 33, "MW": 11, "MD": 10, "ML": 12, "GF": 42, "GA": 45, "logo": "usa/seattlesounders.png" },
      { "rank": 26, "team": "Salt Lake", "MP": 33, "MW": 12, "MD": 6, "ML": 15, "GF": 51, "GA": 51, "logo": "usa/saltlake.png" },
      { "rank": 27, "team": "Minnesota", "MP": 33, "MW": 10, "MD": 11, "ML": 12, "GF": 53, "GA": 57, "logo": "usa/minnesota.png" },
      { "rank": 28, "team": "San Diego", "MP": 33, "MW": 9, "MD": 11, "ML": 13, "GF": 57, "GA": 62, "logo": "usa/sandiego.png" },
      { "rank": 29, "team": "Austin", "MP": 33, "MW": 8, "MD": 10, "ML": 15, "GF": 42, "GA": 63, "logo": "usa/austin.png" },
      { "rank": 30, "team": "Sporting KC", "MP": 33, "MW": 6, "MD": 5, "ML": 22, "GF": 39, "GA": 81, "logo": "usa/sportingkc.png" }
    ],
    "fixtures": [
     { "home": "New England", "away": "Charlotte", "date": "2026-12-13" },
      { "home": "Vancouver", "away": "St. Louis", "date": "2026-12-13" }
    ]
  },
  
   // ============================================================
    //  ARGENTINA
    // ============================================================

   "Argentine Liga Profesional": {
    "id": "argentine-primera-division",
    "logo": "argentina/primera.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "River", "MP": 16, "MW": 12, "MD": 3, "ML": 1, "GF": 34, "GA": 10, "logo": "argentina/river.png" },
      { "rank": 2, "team": "Racing Club", "MP": 16, "MW": 11, "MD": 4, "ML": 1, "GF": 30, "GA": 12, "logo": "argentina/racing.png" },
      { "rank": 3, "team": "Boca", "MP": 16, "MW": 10, "MD": 4, "ML": 2, "GF": 28, "GA": 14, "logo": "argentina/boca.png" },
      { "rank": 4, "team": "Independiente", "MP": 16, "MW": 9, "MD": 5, "ML": 2, "GF": 25, "GA": 13, "logo": "argentina/independiente.png" },
      { "rank": 5, "team": "Huracán", "MP": 16, "MW": 8, "MD": 6, "ML": 2, "GF": 22, "GA": 11, "logo": "argentina/huracan.png" },
      { "rank": 6, "team": "Talleres", "MP": 16, "MW": 8, "MD": 5, "ML": 3, "GF": 24, "GA": 16, "logo": "argentina/talleres.png" },
      { "rank": 7, "team": "Vélez Sársfield", "MP": 16, "MW": 7, "MD": 7, "ML": 2, "GF": 20, "GA": 13, "logo": "argentina/velez.png" },
      { "rank": 8, "team": "Unión", "MP": 16, "MW": 7, "MD": 5, "ML": 4, "GF": 19, "GA": 15, "logo": "argentina/union.png" },
      { "rank": 9, "team": "Lanús", "MP": 16, "MW": 6, "MD": 7, "ML": 3, "GF": 21, "GA": 18, "logo": "argentina/lanus.png" },
      { "rank": 10, "team": "Estudiantes", "MP": 16, "MW": 6, "MD": 6, "ML": 4, "GF": 18, "GA": 16, "logo": "argentina/estudiantes.png" },
      { "rank": 11, "team": "Instituto", "MP": 16, "MW": 6, "MD": 5, "ML": 5, "GF": 17, "GA": 17, "logo": "argentina/instituto.png" },
      { "rank": 12, "team": "Atlético Tucumán", "MP": 16, "MW": 5, "MD": 7, "ML": 4, "GF": 16, "GA": 15, "logo": "argentina/atleticotucuman.png" },
      { "rank": 13, "team": "Belgrano", "MP": 16, "MW": 5, "MD": 6, "ML": 5, "GF": 18, "GA": 19, "logo": "argentina/belgrano.png" },
      { "rank": 14, "team": "Central", "MP": 16, "MW": 5, "MD": 5, "ML": 6, "GF": 15, "GA": 17, "logo": "argentina/central.png" },
      { "rank": 15, "team": "San Lorenzo", "MP": 16, "MW": 4, "MD": 7, "ML": 5, "GF": 14, "GA": 16, "logo": "argentina/sanlorenzo.png" },
      { "rank": 16, "team": "Gimnasia LP", "MP": 16, "MW": 4, "MD": 6, "ML": 6, "GF": 16, "GA": 19, "logo": "argentina/gimnasia.png" },
      { "rank": 17, "team": "Argentinos Juniors", "MP": 16, "MW": 4, "MD": 6, "ML": 6, "GF": 15, "GA": 18, "logo": "argentina/argentinos.png" },
      { "rank": 18, "team": "Central Córdoba", "MP": 16, "MW": 4, "MD": 5, "ML": 7, "GF": 14, "GA": 19, "logo": "argentina/centralcordoba.png" },
      { "rank": 19, "team": "Platense", "MP": 16, "MW": 3, "MD": 7, "ML": 6, "GF": 12, "GA": 17, "logo": "argentina/platense.png" },
      { "rank": 20, "team": "Tigre", "MP": 16, "MW": 3, "MD": 6, "ML": 7, "GF": 13, "GA": 19, "logo": "argentina/tigre.png" },
      { "rank": 21, "team": "Defensa y Justicia", "MP": 16, "MW": 3, "MD": 5, "ML": 8, "GF": 12, "GA": 20, "logo": "argentina/defensa.png" },
      { "rank": 22, "team": "Independiente Rivadavia", "MP": 16, "MW": 3, "MD": 4, "ML": 9, "GF": 11, "GA": 22, "logo": "argentina/independienterivadavia.png" },
      { "rank": 23, "team": "Gimnasia y Esgirma", "MP": 16, "MW": 2, "MD": 6, "ML": 8, "GF": 10, "GA": 20, "logo": "argentina/gimnasiaesgirma.png" },
      { "rank": 24, "team": "Newell's", "MP": 16, "MW": 2, "MD": 5, "ML": 9, "GF": 9, "GA": 22, "logo": "argentina/newells.png" },
      { "rank": 25, "team": "Barracas Central", "MP": 16, "MW": 2, "MD": 4, "ML": 10, "GF": 8, "GA": 24, "logo": "argentina/barracas.png" },
      { "rank": 26, "team": "Sarmiento", "MP": 16, "MW": 1, "MD": 6, "ML": 9, "GF": 7, "GA": 21, "logo": "argentina/sarmiento.png" },
      { "rank": 27, "team": "Aldosivi", "MP": 16, "MW": 1, "MD": 5, "ML": 10, "GF": 6, "GA": 23, "logo": "argentina/aldosivi.png" },
      { "rank": 28, "team": "Banfield", "MP": 16, "MW": 1, "MD": 4, "ML": 11, "GF": 5, "GA": 25, "logo": "argentina/banfield.png" },
      { "rank": 29, "team": "Deportivo Riestra", "MP": 16, "MW": 1, "MD": 3, "ML": 12, "GF": 4, "GA": 28, "logo": "argentina/riestra.png" },
      { "rank": 30, "team": "Estudiantes de Río Cuarto", "MP": 16, "MW": 0, "MD": 4, "ML": 12, "GF": 3, "GA": 30, "logo": "argentina/estudiantesriocuarto.png" }
    ],
    "fixtures": [

    ]
  },
  
    "Argentine Primera B Metropolitana": {
    "id": "argentine-primera-b-metropolitana",
    "logo": "argentina/primera-b.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Talleres Remedios", "MP": 34, "MW": 20, "MD": 9, "ML": 5, "GF": 58, "GA": 28, "logo": "argentina/talleresremedios.png" },
      { "rank": 2, "team": "Dock Sud", "MP": 34, "MW": 19, "MD": 10, "ML": 5, "GF": 52, "GA": 25, "logo": "argentina/docksud.png" },
      { "rank": 3, "team": "Argentino Quilmes", "MP": 34, "MW": 18, "MD": 11, "ML": 5, "GF": 49, "GA": 27, "logo": "argentina/argentin quilmes.png" },
      { "rank": 4, "team": "Excursionistas", "MP": 34, "MW": 17, "MD": 10, "ML": 7, "GF": 47, "GA": 30, "logo": "argentina/excursionistas.png" },
      { "rank": 5, "team": "Arsenal Sarandi", "MP": 34, "MW": 16, "MD": 12, "ML": 6, "GF": 44, "GA": 29, "logo": "argentina/arsenalsarandi.png" },
      { "rank": 6, "team": "Comunicaciones", "MP": 34, "MW": 15, "MD": 13, "ML": 6, "GF": 43, "GA": 28, "logo": "argentina/comunicaciones.png" },
      { "rank": 7, "team": "Flandria", "MP": 34, "MW": 14, "MD": 12, "ML": 8, "GF": 41, "GA": 32, "logo": "argentina/flandria.png" },
      { "rank": 8, "team": "Dep. Armenio", "MP": 34, "MW": 13, "MD": 14, "ML": 7, "GF": 39, "GA": 31, "logo": "argentina/deparmenio.png" },
      { "rank": 9, "team": "Defensores Unidos", "MP": 34, "MW": 13, "MD": 13, "ML": 8, "GF": 40, "GA": 33, "logo": "argentina/defensoresunidos.png" },
      { "rank": 10, "team": "Sportivo Italiano", "MP": 34, "MW": 12, "MD": 14, "ML": 8, "GF": 37, "GA": 31, "logo": "argentina/sportivoitaliano.png" },
      { "rank": 11, "team": "Deportivo Camioneros", "MP": 34, "MW": 11, "MD": 13, "ML": 10, "GF": 35, "GA": 34, "logo": "argentina/deportivocamioneros.png" },
      { "rank": 12, "team": "Villa San Carlos", "MP": 34, "MW": 10, "MD": 14, "ML": 10, "GF": 33, "GA": 33, "logo": "argentina/villasantacarlos.png" },
      { "rank": 13, "team": "Brown (A)", "MP": 34, "MW": 10, "MD": 13, "ML": 11, "GF": 32, "GA": 35, "logo": "argentina/brown.png" },
      { "rank": 14, "team": "Ituzaingó", "MP": 34, "MW": 9, "MD": 14, "ML": 11, "GF": 31, "GA": 34, "logo": "argentina/ituzaingo.png" },
      { "rank": 15, "team": "Argentino de Merlo", "MP": 34, "MW": 9, "MD": 12, "ML": 13, "GF": 30, "GA": 36, "logo": "argentina/argentinomerlo.png" },
      { "rank": 16, "team": "UAI Urquiza", "MP": 34, "MW": 8, "MD": 14, "ML": 12, "GF": 29, "GA": 35, "logo": "argentina/uaiurquiza.png" },
      { "rank": 17, "team": "Laferrere", "MP": 34, "MW": 8, "MD": 13, "ML": 13, "GF": 28, "GA": 37, "logo": "argentina/laferrere.png" },
      { "rank": 18, "team": "San Martín Burzaco", "MP": 34, "MW": 7, "MD": 15, "ML": 12, "GF": 27, "GA": 36, "logo": "argentina/sanmartinburzaco.png" },
      { "rank": 19, "team": "Deportivo Merlo", "MP": 34, "MW": 7, "MD": 14, "ML": 13, "GF": 26, "GA": 38, "logo": "argentina/deportivomerlo.png" },
      { "rank": 20, "team": "Real Pilar", "MP": 34, "MW": 6, "MD": 14, "ML": 14, "GF": 25, "GA": 40, "logo": "argentina/realpilar.png" },
      { "rank": 21, "team": "Liniers", "MP": 34, "MW": 5, "MD": 13, "ML": 16, "GF": 23, "GA": 44, "logo": "argentina/liniers.png" },
      { "rank": 22, "team": "Dálmine", "MP": 34, "MW": 4, "MD": 14, "ML": 16, "GF": 21, "GA": 45, "logo": "argentina/dalmine.png" }
    ],
    "fixtures": [

    ]
  },

    // ============================================================
    //  BRAZIL
    // ============================================================

   "Brazil Serie A": {
    "id": "brazil-serie-a",
    "logo": "brazil/seriea.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Flamengo", "MP": 27, "MW": 17, "MD": 6, "ML": 4, "GF": 53, "GA": 22, "logo": "brazil/flamengo.png" },
      { "rank": 2, "team": "Palmeiras", "MP": 27, "MW": 16, "MD": 8, "ML": 3, "GF": 47, "GA": 21, "logo": "brazil/palmeiras.png" },
      { "rank": 3, "team": "Athletico-PR", "MP": 27, "MW": 13, "MD": 7, "ML": 7, "GF": 41, "GA": 31, "logo": "brazil/athleticopr.png" },
      { "rank": 4, "team": "Fluminense", "MP": 27, "MW": 12, "MD": 9, "ML": 6, "GF": 41, "GA": 35, "logo": "brazil/fluminense.png" },
      { "rank": 5, "team": "Bahia", "MP": 26, "MW": 11, "MD": 10, "ML": 5, "GF": 40, "GA": 32, "logo": "brazil/bahia.png" },
      { "rank": 6, "team": "Cruzeiro", "MP": 27, "MW": 12, "MD": 6, "ML": 9, "GF": 39, "GA": 39, "logo": "brazil/cruzeiro.png" },
      { "rank": 7, "team": "Atlético Mineiro", "MP": 26, "MW": 11, "MD": 6, "ML": 9, "GF": 35, "GA": 31, "logo": "brazil/atleticomineiro.png" },
      { "rank": 8, "team": "Coritiba", "MP": 27, "MW": 10, "MD": 8, "ML": 9, "GF": 37, "GA": 38, "logo": "brazil/coritiba.png" },
      { "rank": 9, "team": "Bragantino", "MP": 26, "MW": 10, "MD": 6, "ML": 10, "GF": 32, "GA": 29, "logo": "brazil/bragantino.png" },
      { "rank": 10, "team": "Santos", "MP": 26, "MW": 9, "MD": 8, "ML": 9, "GF": 39, "GA": 39, "logo": "brazil/santos.png" },
      { "rank": 11, "team": "São Paulo", "MP": 26, "MW": 9, "MD": 6, "ML": 11, "GF": 31, "GA": 30, "logo": "brazil/saopaulo.png" },
      { "rank": 12, "team": "Vitória", "MP": 27, "MW": 9, "MD": 6, "ML": 12, "GF": 27, "GA": 39, "logo": "brazil/vitoria.png" },
      { "rank": 13, "team": "Corinthians", "MP": 27, "MW": 8, "MD": 8, "ML": 11, "GF": 28, "GA": 29, "logo": "brazil/corinthians.png" },
      { "rank": 14, "team": "Botafogo", "MP": 26, "MW": 8, "MD": 8, "ML": 10, "GF": 38, "GA": 41, "logo": "brazil/botafogo.png" },
      { "rank": 15, "team": "Mirassol", "MP": 27, "MW": 7, "MD": 8, "ML": 12, "GF": 31, "GA": 42, "logo": "brazil/mirassol.png" },
      { "rank": 16, "team": "Grêmio", "MP": 26, "MW": 7, "MD": 7, "ML": 12, "GF": 28, "GA": 35, "logo": "brazil/gremio.png" },
      { "rank": 17, "team": "Vasco", "MP": 26, "MW": 7, "MD": 7, "ML": 12, "GF": 29, "GA": 41, "logo": "brazil/vasco.png" },
      { "rank": 18, "team": "Internacional", "MP": 27, "MW": 6, "MD": 10, "ML": 11, "GF": 30, "GA": 35, "logo": "brazil/internacional.png" },
      { "rank": 19, "team": "Remo", "MP": 26, "MW": 5, "MD": 8, "ML": 13, "GF": 30, "GA": 43, "logo": "brazil/remo.png" },
      { "rank": 20, "team": "Chapecoense", "MP": 26, "MW": 3, "MD": 8, "ML": 15, "GF": 28, "GA": 52, "logo": "brazil/chapecoense.png" }
    ],
    "fixtures": [
      

    ]
  },

    // ============================================================
    //  CHILE - PRIMERA A
    // ============================================================

   "Chile Primera A": {
    "id": "chile-primera-a",
    "logo": "chile/primeraa.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Colo-Colo", "MP": 25, "MW": 17, "MD": 4, "ML": 4, "GF": 51, "GA": 28, "logo": "chile/colocolo.png" },
      { "rank": 2, "team": "Universidad de Chile", "MP": 24, "MW": 13, "MD": 6, "ML": 5, "GF": 41, "GA": 19, "logo": "chile/udechile.png" },
      { "rank": 3, "team": "Universidad Católica", "MP": 24, "MW": 13, "MD": 3, "ML": 8, "GF": 51, "GA": 36, "logo": "chile/ucatolica.png" },
      { "rank": 4, "team": "Everton", "MP": 24, "MW": 11, "MD": 6, "ML": 7, "GF": 40, "GA": 27, "logo": "chile/everton.png" },
      { "rank": 5, "team": "Palestino", "MP": 25, "MW": 11, "MD": 5, "ML": 9, "GF": 39, "GA": 36, "logo": "chile/palestino.png" },
      { "rank": 6, "team": "Deportes Limache", "MP": 25, "MW": 11, "MD": 4, "ML": 10, "GF": 46, "GA": 37, "logo": "chile/limache.png" },
      { "rank": 7, "team": "Huachipato", "MP": 25, "MW": 10, "MD": 5, "ML": 10, "GF": 35, "GA": 40, "logo": "chile/huachipato.png" },
      { "rank": 8, "team": "Ñublense", "MP": 25, "MW": 9, "MD": 8, "ML": 8, "GF": 30, "GA": 38, "logo": "chile/nublense.png" },
      { "rank": 9, "team": "La Serena", "MP": 25, "MW": 8, "MD": 9, "ML": 8, "GF": 39, "GA": 42, "logo": "chile/laserena.png" },
      { "rank": 10, "team": "Coquimbo", "MP": 25, "MW": 9, "MD": 5, "ML": 11, "GF": 37, "GA": 36, "logo": "chile/coquimbo.png" },
      { "rank": 11, "team": "Concepción", "MP": 25, "MW": 9, "MD": 5, "ML": 11, "GF": 27, "GA": 30, "logo": "chile/concepcion.png" },
      { "rank": 12, "team": "Audax Italiano", "MP": 24, "MW": 7, "MD": 8, "ML": 9, "GF": 27, "GA": 32, "logo": "chile/aitaliano.png" },
      { "rank": 13, "team": "O'Higgins", "MP": 25, "MW": 8, "MD": 4, "ML": 13, "GF": 29, "GA": 39, "logo": "chile/ohiggins.png" },
      { "rank": 14, "team": "Cobresal", "MP": 25, "MW": 7, "MD": 5, "ML": 13, "GF": 36, "GA": 46, "logo": "chile/cobresal.png" },
      { "rank": 15, "team": "Universidad de Concepción", "MP": 25, "MW": 6, "MD": 5, "ML": 14, "GF": 18, "GA": 41, "logo": "chile/udeconcepcion.png" },
      { "rank": 16, "team": "Unión La Calera", "MP": 25, "MW": 5, "MD": 6, "ML": 14, "GF": 23, "GA": 42, "logo": "chile/unionlacalera.png" }
    ],
    "fixtures": [

    ]
  },
	
	
	// ============================================================
    //  ECUADOR LIGA PRO
    // ============================================================
	
"Ecuador Liga Pro": {
    "id": "ecuador-liga-pro",
    "logo": "ecuador/ligapro.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Independiente del Valle", "MP": 30, "MW": 24, "MD": 2, "ML": 4, "GF": 73, "GA": 33, "logo": "ecuador/independiente.png" },
      { "rank": 2, "team": "U. Católica", "MP": 30, "MW": 14, "MD": 9, "ML": 7, "GF": 51, "GA": 27, "logo": "ecuador/ucatolica.png" },
      { "rank": 3, "team": "Macará", "MP": 30, "MW": 15, "MD": 6, "ML": 9, "GF": 41, "GA": 33, "logo": "ecuador/macara.png" },
      { "rank": 4, "team": "Aucas", "MP": 30, "MW": 14, "MD": 8, "ML": 8, "GF": 33, "GA": 28, "logo": "ecuador/aucas.png" },
      { "rank": 5, "team": "LDU Quito", "MP": 30, "MW": 13, "MD": 7, "ML": 10, "GF": 31, "GA": 24, "logo": "ecuador/lduquito.png" },
      { "rank": 6, "team": "Barcelona SC", "MP": 30, "MW": 11, "MD": 11, "ML": 8, "GF": 32, "GA": 25, "logo": "ecuador/barcelonasc.png" },
      { "rank": 7, "team": "Libertad", "MP": 30, "MW": 11, "MD": 8, "ML": 11, "GF": 33, "GA": 34, "logo": "ecuador/libertadloja.png" },
      { "rank": 8, "team": "Leones del Norte", "MP": 30, "MW": 10, "MD": 9, "ML": 11, "GF": 31, "GA": 32, "logo": "ecuador/leones.png" },
      { "rank": 9, "team": "Guayaquil City", "MP": 30, "MW": 10, "MD": 9, "ML": 11, "GF": 33, "GA": 36, "logo": "ecuador/guayaquilcity.png" },
      { "rank": 10, "team": "Emelec", "MP": 30, "MW": 10, "MD": 9, "ML": 11, "GF": 25, "GA": 34, "logo": "ecuador/emelec.png" },
      { "rank": 11, "team": "Mushuc Runa", "MP": 30, "MW": 9, "MD": 11, "ML": 10, "GF": 35, "GA": 38, "logo": "ecuador/mushucruna.png" },
      { "rank": 12, "team": "Deportivo Cuenca", "MP": 30, "MW": 10, "MD": 6, "ML": 14, "GF": 25, "GA": 37, "logo": "ecuador/deportivocuenca.png" },
      { "rank": 13, "team": "Orense", "MP": 30, "MW": 9, "MD": 6, "ML": 15, "GF": 36, "GA": 47, "logo": "ecuador/orense.png" },
      { "rank": 14, "team": "Técnico Universitario", "MP": 30, "MW": 10, "MD": 2, "ML": 18, "GF": 28, "GA": 42, "logo": "ecuador/tecnico.png" },
      { "rank": 15, "team": "Delfín", "MP": 30, "MW": 7, "MD": 7, "ML": 16, "GF": 19, "GA": 31, "logo": "ecuador/delfin.png" },
      { "rank": 16, "team": "Manta", "MP": 30, "MW": 5, "MD": 6, "ML": 19, "GF": 17, "GA": 42, "logo": "ecuador/manta.png" }
    ],
    "fixtures": [
      { "home": "Orense", "away": "Manta", "date": "2026-12-13" },
      { "home": "U. Católica", "away": "LDU Quito", "date": "2026-12-13" },
      { "home": "Mushuc Runa", "away": "Deportivo Cuenca", "date": "2026-12-13" },
      { "home": "Macará", "away": "Aucas", "date": "2026-12-13" },
      { "home": "Independiente del Valle", "away": "BSC", "date": "2026-12-13" },
      { "home": "Delfín", "away": "Técnico Universitario", "date": "2026-12-13" }
    ]
  },
*/
    // ============================================================
    //  MEXICO - LIGA MX
    // ============================================================

   "Mexican Liga MX": {
    "id": "mexican-liga-mx",
    "logo": "mexico/ligamx.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Toluca", "MP": 17, "MW": 12, "MD": 3, "ML": 2, "GF": 38, "GA": 18, "logo": "mexico/toluca.png" },
      { "rank": 2, "team": "América", "MP": 17, "MW": 11, "MD": 4, "ML": 2, "GF": 35, "GA": 17, "logo": "mexico/america.png" },
      { "rank": 3, "team": "Cruz Azul", "MP": 17, "MW": 11, "MD": 3, "ML": 3, "GF": 34, "GA": 18, "logo": "mexico/cruzazul.png" },
      { "rank": 4, "team": "Monterrey", "MP": 17, "MW": 10, "MD": 4, "ML": 3, "GF": 32, "GA": 19, "logo": "mexico/monterrey.png" },
      { "rank": 5, "team": "Tigres UANL", "MP": 17, "MW": 9, "MD": 5, "ML": 3, "GF": 30, "GA": 19, "logo": "mexico/tigres.png" },
      { "rank": 6, "team": "Guadalajara", "MP": 17, "MW": 8, "MD": 6, "ML": 3, "GF": 28, "GA": 19, "logo": "mexico/guadalajara.png" },
      { "rank": 7, "team": "Pumas UNAM", "MP": 17, "MW": 8, "MD": 5, "ML": 4, "GF": 27, "GA": 20, "logo": "mexico/pumas.png" },
      { "rank": 8, "team": "Pachuca", "MP": 17, "MW": 8, "MD": 4, "ML": 5, "GF": 26, "GA": 21, "logo": "mexico/pachuca.png" },
      { "rank": 9, "team": "León", "MP": 17, "MW": 7, "MD": 6, "ML": 4, "GF": 25, "GA": 21, "logo": "mexico/leon.png" },
      { "rank": 10, "team": "Necaxa", "MP": 17, "MW": 7, "MD": 5, "ML": 5, "GF": 24, "GA": 22, "logo": "mexico/necaxa.png" },
      { "rank": 11, "team": "Atlas", "MP": 17, "MW": 6, "MD": 6, "ML": 5, "GF": 22, "GA": 22, "logo": "mexico/atlas.png" },
      { "rank": 12, "team": "Juarez", "MP": 17, "MW": 6, "MD": 5, "ML": 6, "GF": 21, "GA": 23, "logo": "mexico/juarez.png" },
      { "rank": 13, "team": "Club Tijuana", "MP": 17, "MW": 5, "MD": 6, "ML": 6, "GF": 20, "GA": 24, "logo": "mexico/tijuana.png" },
      { "rank": 14, "team": "San Luis", "MP": 17, "MW": 5, "MD": 5, "ML": 7, "GF": 19, "GA": 25, "logo": "mexico/sanluis.png" },
      { "rank": 15, "team": "Santos Laguna", "MP": 17, "MW": 4, "MD": 6, "ML": 7, "GF": 18, "GA": 26, "logo": "mexico/santoslaguna.png" },
      { "rank": 16, "team": "Querétaro", "MP": 17, "MW": 4, "MD": 5, "ML": 8, "GF": 17, "GA": 27, "logo": "mexico/queretaro.png" },
      { "rank": 17, "team": "Puebla", "MP": 17, "MW": 3, "MD": 6, "ML": 8, "GF": 16, "GA": 28, "logo": "mexico/puebla.png" },
      { "rank": 18, "team": "Atlante", "MP": 17, "MW": 3, "MD": 4, "ML": 10, "GF": 15, "GA": 30, "logo": "mexico/atlante.png" }
    ],
    "fixtures": [

    ]
  },
  /*
	
	 // ============================================================
    //  BOLIVIAN - PRIMERA DIVISION
    // ============================================================

	
	"Bolivian Primera Division": {
    "id": "bolivian-primera-division",
    "logo": "bolivia/primera.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Always Ready", "MP": 19, "MW": 12, "MD": 6, "ML": 1, "GF": 43, "GA": 13, "logo": "bolivia/alwaysready.png" },
      { "rank": 2, "team": "Bolívar", "MP": 18, "MW": 12, "MD": 3, "ML": 3, "GF": 48, "GA": 19, "logo": "bolivia/bolivar.png" },
      { "rank": 3, "team": "The Strongest", "MP": 19, "MW": 11, "MD": 6, "ML": 2, "GF": 37, "GA": 21, "logo": "bolivia/thestrongest.png" },
      { "rank": 4, "team": "Aurora", "MP": 19, "MW": 7, "MD": 9, "ML": 3, "GF": 30, "GA": 24, "logo": "bolivia/aurora.png" },
      { "rank": 5, "team": "Real Potosí", "MP": 19, "MW": 7, "MD": 8, "ML": 4, "GF": 25, "GA": 14, "logo": "bolivia/realpotosi.png" },
      { "rank": 6, "team": "Oriente Petrolero", "MP": 19, "MW": 8, "MD": 3, "ML": 8, "GF": 34, "GA": 27, "logo": "bolivia/orientepetrolero.png" },
      { "rank": 7, "team": "Nacional Potosí", "MP": 19, "MW": 8, "MD": 3, "ML": 8, "GF": 30, "GA": 24, "logo": "bolivia/nacionalpotosi.png" },
      { "rank": 8, "team": "Blooming", "MP": 19, "MW": 6, "MD": 8, "ML": 5, "GF": 29, "GA": 21, "logo": "bolivia/blooming.png" },
      { "rank": 9, "team": "Guabirá", "MP": 19, "MW": 7, "MD": 5, "ML": 7, "GF": 29, "GA": 38, "logo": "bolivia/guabira.png" },
      { "rank": 10, "team": "Independiente Petrolero", "MP": 19, "MW": 7, "MD": 4, "ML": 8, "GF": 26, "GA": 32, "logo": "bolivia/independientepetrolero.png" },
      { "rank": 11, "team": "Real Oruro", "MP": 19, "MW": 6, "MD": 3, "ML": 10, "GF": 32, "GA": 48, "logo": "bolivia/realoruro.png" },
      { "rank": 12, "team": "Academia del Balompie Boliviano", "MP": 19, "MW": 6, "MD": 2, "ML": 11, "GF": 30, "GA": 43, "logo": "bolivia/academiaboliviano.png" },
      { "rank": 13, "team": "Universitario de Vinto", "MP": 19, "MW": 5, "MD": 2, "ML": 12, "GF": 25, "GA": 38, "logo": "bolivia/universitariovinto.png" },
      { "rank": 14, "team": "SA Bulo Bulo", "MP": 19, "MW": 5, "MD": 2, "ML": 12, "GF": 18, "GA": 39, "logo": "bolivia/sabulobulo.png" },
      { "rank": 15, "team": "Real Tomayapo", "MP": 18, "MW": 4, "MD": 4, "ML": 10, "GF": 14, "GA": 35, "logo": "bolivia/realtomayapo.png" },
      { "rank": 16, "team": "Gualberto Villarroel San José", "MP": 19, "MW": 2, "MD": 8, "ML": 9, "GF": 19, "GA": 33, "logo": "bolivia/gualbertovillarroel.png" }
    ],
    "fixtures": [
      { "home": "SA Bulo Bulo", "away": "Bolívar", "date": "2026-12-13" },
      { "home": "Real Potosí", "away": "Always Ready", "date": "2026-12-13" }
    ]
  },

    // ============================================================
    //  COLOMBIA - PRIMERA A
    // ============================================================

    "Colombia Primera A": {
    "id": "colombia-primera-a",
    "logo": "colombia/primeraa.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Millonarios", "MP": 19, "MW": 12, "MD": 4, "ML": 3, "GF": 34, "GA": 18, "logo": "colombia/millonarios.png" },
      { "rank": 2, "team": "Atl. Nacional", "MP": 19, "MW": 11, "MD": 5, "ML": 3, "GF": 32, "GA": 17, "logo": "colombia/atlnacional.png" },
      { "rank": 3, "team": "Deportivo Pasto", "MP": 19, "MW": 10, "MD": 6, "ML": 3, "GF": 29, "GA": 16, "logo": "colombia/deportivopasto.png" },
      { "rank": 4, "team": "América de Cali", "MP": 19, "MW": 10, "MD": 5, "ML": 4, "GF": 30, "GA": 19, "logo": "colombia/americacali.png" },
      { "rank": 5, "team": "Independiente Medellín", "MP": 19, "MW": 9, "MD": 6, "ML": 4, "GF": 28, "GA": 18, "logo": "colombia/medellin.png" },
      { "rank": 6, "team": "Santa Fe", "MP": 19, "MW": 9, "MD": 5, "ML": 5, "GF": 27, "GA": 19, "logo": "colombia/santafe.png" },
      { "rank": 7, "team": "Tolima", "MP": 19, "MW": 8, "MD": 7, "ML": 4, "GF": 26, "GA": 19, "logo": "colombia/tolima.png" },
      { "rank": 8, "team": "Junior", "MP": 19, "MW": 8, "MD": 6, "ML": 5, "GF": 25, "GA": 20, "logo": "colombia/junior.png" },
      { "rank": 9, "team": "Once Caldas", "MP": 19, "MW": 8, "MD": 5, "ML": 6, "GF": 24, "GA": 21, "logo": "colombia/oncecaldas.png" },
      { "rank": 10, "team": "Deportivo Cali", "MP": 19, "MW": 7, "MD": 7, "ML": 5, "GF": 23, "GA": 21, "logo": "colombia/deportivocali.png" },
      { "rank": 11, "team": "Atlético Bucaramanga", "MP": 19, "MW": 7, "MD": 6, "ML": 6, "GF": 22, "GA": 21, "logo": "colombia/bucaramanga.png" },
      { "rank": 12, "team": "Rionegro Águilas", "MP": 19, "MW": 6, "MD": 7, "ML": 6, "GF": 21, "GA": 22, "logo": "colombia/rionegro.png" },
      { "rank": 13, "team": "Deportivo Pereira", "MP": 19, "MW": 6, "MD": 6, "ML": 7, "GF": 20, "GA": 23, "logo": "colombia/pereira.png" },
      { "rank": 14, "team": "Cúcuta Deportivo", "MP": 19, "MW": 5, "MD": 7, "ML": 7, "GF": 19, "GA": 24, "logo": "colombia/cucuta.png" },
      { "rank": 15, "team": "Alianza", "MP": 19, "MW": 5, "MD": 6, "ML": 8, "GF": 18, "GA": 25, "logo": "colombia/alianza.png" },
      { "rank": 16, "team": "Internacional de Bogotá", "MP": 19, "MW": 5, "MD": 5, "ML": 9, "GF": 17, "GA": 26, "logo": "colombia/internacionalbogota.png" },
      { "rank": 17, "team": "Boyacá Chicó FC", "MP": 19, "MW": 4, "MD": 6, "ML": 9, "GF": 16, "GA": 27, "logo": "colombia/boyacachico.png" },
      { "rank": 18, "team": "Jaguares de Córdoba", "MP": 19, "MW": 4, "MD": 5, "ML": 10, "GF": 15, "GA": 28, "logo": "colombia/jaguares.png" },
      { "rank": 19, "team": "Fortaleza FC", "MP": 19, "MW": 3, "MD": 5, "ML": 11, "GF": 14, "GA": 30, "logo": "colombia/fortaleza.png" },
      { "rank": 20, "team": "Llaneros FC", "MP": 19, "MW": 2, "MD": 5, "ML": 12, "GF": 12, "GA": 32, "logo": "colombia/llaneros.png" }
    ],
    "fixtures": [

    ]
  },

  */
  
  "Israel Liga Ha'Al": {
    "id": "israel-liga-haal",
    "logo": "israel/ligahaal.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "H. Beer-Sheva", "MP": 26, "MW": 18, "MD": 5, "ML": 3, "GF": 58, "GA": 25, "logo": "israel/hbeersheva.png" },
      { "rank": 2, "team": "Beitar Jerusalem", "MP": 26, "MW": 17, "MD": 6, "ML": 3, "GF": 61, "GA": 29, "logo": "israel/beitarjerusalem.png" },
      { "rank": 3, "team": "M. Tel-Aviv", "MP": 26, "MW": 14, "MD": 7, "ML": 5, "GF": 55, "GA": 32, "logo": "israel/mtelaviv.png" },
      { "rank": 4, "team": "Hapoel Tel Aviv", "MP": 26, "MW": 15, "MD": 6, "ML": 5, "GF": 46, "GA": 26, "logo": "israel/hapoeltelaviv.png" },
      { "rank": 5, "team": "Maccabi Haifa", "MP": 26, "MW": 11, "MD": 9, "ML": 6, "GF": 50, "GA": 28, "logo": "israel/maccabihaifa.png" },
      { "rank": 6, "team": "H. Petach-Tikva", "MP": 26, "MW": 9, "MD": 10, "ML": 7, "GF": 41, "GA": 36, "logo": "israel/hpetachtikva.png" },
      { "rank": 7, "team": "M. Netanya", "MP": 26, "MW": 10, "MD": 5, "ML": 11, "GF": 45, "GA": 55, "logo": "israel/mnetanya.png" },
      { "rank": 8, "team": "Bnei Sakhnin", "MP": 26, "MW": 8, "MD": 8, "ML": 10, "GF": 27, "GA": 35, "logo": "israel/bneisakhnin.png" },
      { "rank": 9, "team": "H. Kiryat Shmona", "MP": 26, "MW": 7, "MD": 6, "ML": 13, "GF": 37, "GA": 46, "logo": "israel/hkiryatshmona.png" },
      { "rank": 10, "team": "H. Haifa", "MP": 26, "MW": 6, "MD": 7, "ML": 13, "GF": 31, "GA": 44, "logo": "israel/hhaifa.png" },
      { "rank": 11, "team": "Ashdod", "MP": 26, "MW": 5, "MD": 9, "ML": 12, "GF": 32, "GA": 50, "logo": "israel/ashdod.png" },
      { "rank": 12, "team": "Hapoel Jerusalem", "MP": 26, "MW": 4, "MD": 9, "ML": 13, "GF": 22, "GA": 37, "logo": "israel/hapoeljerusalem.png" },
      { "rank": 13, "team": "Ironi Tiberias", "MP": 26, "MW": 7, "MD": 6, "ML": 13, "GF": 32, "GA": 52, "logo": "israel/ironitiberias.png" },
      { "rank": 14, "team": "Maccabi Bnei Reineh", "MP": 26, "MW": 3, "MD": 3, "ML": 20, "GF": 17, "GA": 59, "logo": "israel/maccabibneireineh.png" }
    ],
    "fixtures": [
      { "home": "Hapoel Tel Aviv", "away": "H. Haifa", "date": "2026-12-18" },
      { "home": "M. Petach-Tikva", "away": "Bnei Sakhnin", "date": "2026-12-19" },
      { "home": "Ironi Tiberias", "away": "H. Kiryat Shmona", "date": "2026-12-19" },
      { "home": "M. Netanya", "away": "Beitar Jerusalem", "date": "2026-12-19" },
      { "home": "H. Beer-Sheva", "away": "Hapoel Ramat Gan", "date": "2026-12-20" },
      { "home": "Maccabi Haifa", "away": "M. Tel-Aviv", "date": "2026-12-21" },
      { "home": "H. Kiryat Shmona", "away": "Hapoel Jerusalem", "date": "2026-12-29" },
      { "home": "Ironi Tiberias", "away": "M. Petach-Tikva", "date": "2026-12-29" },
      { "home": "H. Petach-Tikva", "away": "Maccabi Haifa", "date": "2026-12-29" },
      { "home": "Beitar Jerusalem", "away": "Bnei Sakhnin", "date": "2026-12-29" },
      { "home": "H. Haifa", "away": "M. Netanya", "date": "2026-12-30" },
      { "home": "Hapoel Ramat Gan", "away": "Hapoel Tel Aviv", "date": "2026-12-30" },
      { "home": "M. Tel-Aviv", "away": "H. Beer-Sheva", "date": "2026-12-30" },
      { "home": "Maccabi Haifa", "away": "H. Kiryat Shmona", "date": "2027-01-02" },
      { "home": "M. Netanya", "away": "Hapoel Ramat Gan", "date": "2027-01-02" },
      { "home": "Hapoel Jerusalem", "away": "Ironi Tiberias", "date": "2027-01-02" },
      { "home": "Bnei Sakhnin", "away": "H. Haifa", "date": "2027-01-02" },
      { "home": "M. Petach-Tikva", "away": "Beitar Jerusalem", "date": "2027-01-02" },
      { "home": "H. Beer-Sheva", "away": "H. Petach-Tikva", "date": "2027-01-03" },
      { "home": "Hapoel Tel Aviv", "away": "M. Tel-Aviv", "date": "2027-01-04" },
      { "home": "H. Petach-Tikva", "away": "Hapoel Tel Aviv", "date": "2027-01-09" },
      { "home": "Hapoel Jerusalem", "away": "M. Petach-Tikva", "date": "2027-01-09" },
      { "home": "Ironi Tiberias", "away": "Maccabi Haifa", "date": "2027-01-09" },
      { "home": "M. Tel-Aviv", "away": "M. Netanya", "date": "2027-01-09" },
      { "home": "Hapoel Ramat Gan", "away": "Bnei Sakhnin", "date": "2027-01-09" },
      { "home": "H. Kiryat Shmona", "away": "H. Beer-Sheva", "date": "2027-01-09" },
      { "home": "H. Haifa", "away": "Beitar Jerusalem", "date": "2027-01-09" },
      { "home": "Beitar Jerusalem", "away": "Hapoel Ramat Gan", "date": "2027-01-16" },
      { "home": "M. Netanya", "away": "H. Petach-Tikva", "date": "2027-01-16" },
      { "home": "Hapoel Tel Aviv", "away": "H. Kiryat Shmona", "date": "2027-01-16" },
      { "home": "H. Beer-Sheva", "away": "Ironi Tiberias", "date": "2027-01-16" },
      { "home": "M. Petach-Tikva", "away": "H. Haifa", "date": "2027-01-16" },
      { "home": "Bnei Sakhnin", "away": "M. Tel-Aviv", "date": "2027-01-16" },
      { "home": "Maccabi Haifa", "away": "Hapoel Jerusalem", "date": "2027-01-16" }
    ]
  },
	  // ============================================================
    //  WNBA
    // ============================================================

    "WNBA": {
    "id": "wnba",
    "logo": "usa/wnba.png",
    "isBasketball": true,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Minnesota Lynx", "MP": 43, "MW": 32, "MD": 0, "ML": 11, "GF": 0, "GA": 0, "logo": "usa/lynx.png" },
      { "rank": 2, "team": "Golden State Valkyries", "MP": 42, "MW": 31, "MD": 0, "ML": 11, "GF": 0, "GA": 0, "logo": "usa/valkyries.png" },
      { "rank": 3, "team": "Las Vegas Aces", "MP": 42, "MW": 29, "MD": 0, "ML": 13, "GF": 0, "GA": 0, "logo": "usa/aces.png" },
      { "rank": 4, "team": "Atlanta Dream", "MP": 43, "MW": 29, "MD": 0, "ML": 14, "GF": 0, "GA": 0, "logo": "usa/dream.png" },
      { "rank": 5, "team": "Indiana Fever", "MP": 43, "MW": 28, "MD": 0, "ML": 15, "GF": 0, "GA": 0, "logo": "usa/fever.png" },
      { "rank": 6, "team": "Washington Mystics", "MP": 43, "MW": 27, "MD": 0, "ML": 16, "GF": 0, "GA": 0, "logo": "usa/mystics.png" },
      { "rank": 7, "team": "New York Liberty", "MP": 43, "MW": 26, "MD": 0, "ML": 17, "GF": 0, "GA": 0, "logo": "usa/liberty.png" },
      { "rank": 8, "team": "Dallas Wings", "MP": 43, "MW": 26, "MD": 0, "ML": 17, "GF": 0, "GA": 0, "logo": "usa/wings.png" },
      { "rank": 9, "team": "Los Angeles Sparks", "MP": 42, "MW": 16, "MD": 0, "ML": 26, "GF": 0, "GA": 0, "logo": "usa/sparks.png" },
      { "rank": 10, "team": "Phoenix Mercury", "MP": 43, "MW": 16, "MD": 0, "ML": 27, "GF": 0, "GA": 0, "logo": "usa/mercury.png" },
      { "rank": 11, "team": "Chicago Sky", "MP": 43, "MW": 16, "MD": 0, "ML": 27, "GF": 0, "GA": 0, "logo": "usa/sky.png" },
      { "rank": 12, "team": "Toronto Tempo", "MP": 43, "MW": 11, "MD": 0, "ML": 32, "GF": 0, "GA": 0, "logo": "usa/tempo.png" },
      { "rank": 13, "team": "Connecticut Sun", "MP": 43, "MW": 10, "MD": 0, "ML": 33, "GF": 0, "GA": 0, "logo": "usa/sun.png" },
      { "rank": 14, "team": "Seattle Storm", "MP": 43, "MW": 8, "MD": 0, "ML": 35, "GF": 0, "GA": 0, "logo": "usa/storm.png" }
    ],
    "fixtures": [

    ]
  },
  
  // ============================================================
    //  AUSTRALIA - A LEAGUE
    // ============================================================
  
  "Australia A-League": {
    "id": "australia-a-league",
    "logo": "australia/aleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Newcastle Jets", "MP": 26, "MW": 15, "MD": 3, "ML": 8, "GF": 55, "GA": 39, "logo": "australia/newcastlejets.png" },
      { "rank": 2, "team": "Adelaide United", "MP": 26, "MW": 12, "MD": 7, "ML": 7, "GF": 46, "GA": 36, "logo": "australia/adelaideunited.png" },
      { "rank": 3, "team": "Auckland FC", "MP": 26, "MW": 11, "MD": 9, "ML": 6, "GF": 42, "GA": 29, "logo": "australia/aucklandfc.png" },
      { "rank": 4, "team": "Melbourne Victory", "MP": 26, "MW": 11, "MD": 7, "ML": 8, "GF": 44, "GA": 33, "logo": "australia/melbournevictory.png" },
      { "rank": 5, "team": "Sydney FC", "MP": 26, "MW": 11, "MD": 6, "ML": 9, "GF": 33, "GA": 25, "logo": "australia/sydneyfc.png" },
      { "rank": 6, "team": "Melbourne City FC", "MP": 26, "MW": 10, "MD": 8, "ML": 8, "GF": 33, "GA": 33, "logo": "australia/melbournecity.png" },
      { "rank": 7, "team": "Macarthur", "MP": 26, "MW": 9, "MD": 7, "ML": 10, "GF": 37, "GA": 44, "logo": "australia/macarthur.png" },
      { "rank": 8, "team": "Wellington Phoenix", "MP": 26, "MW": 9, "MD": 6, "ML": 11, "GF": 36, "GA": 48, "logo": "australia/wellingtonphoenix.png" },
      { "rank": 9, "team": "Central Coast Mariners", "MP": 26, "MW": 8, "MD": 8, "ML": 10, "GF": 35, "GA": 42, "logo": "australia/centralcoast.png" },
      { "rank": 10, "team": "Perth Glory", "MP": 26, "MW": 8, "MD": 7, "ML": 11, "GF": 32, "GA": 39, "logo": "australia/perthglory.png" },
      { "rank": 11, "team": "Brisbane Roar", "MP": 26, "MW": 6, "MD": 8, "ML": 12, "GF": 27, "GA": 36, "logo": "australia/brisbaneroar.png" },
      { "rank": 12, "team": "Western Sydney Wanderers FC", "MP": 26, "MW": 5, "MD": 6, "ML": 15, "GF": 27, "GA": 43, "logo": "australia/wsw.png" }
    ],
    "fixtures": [
      { "home": "Wellington Phoenix", "away": "Auckland FC", "date": "2026-12-19" },
      { "home": "Brisbane Roar", "away": "Western Sydney Wanderers FC", "date": "2026-12-19" },
      { "home": "Melbourne City FC", "away": "Melbourne Victory", "date": "2026-12-19" },
      { "home": "Adelaide United", "away": "Newcastle Jets", "date": "2026-12-20" },
      { "home": "Macarthur", "away": "Central Coast Mariners", "date": "2026-12-21" },
      { "home": "Western Sydney Wanderers FC", "away": "Newcastle Jets", "date": "2026-12-26" },
      { "home": "Melbourne City FC", "away": "Auckland FC", "date": "2026-12-27" },
      { "home": "Adelaide United", "away": "Central Coast Mariners", "date": "2026-12-27" },
      { "home": "Sydney FC", "away": "Macarthur", "date": "2026-12-28" },
      { "home": "Melbourne Victory", "away": "Wellington Phoenix", "date": "2026-12-29" },
      { "home": "Brisbane Roar", "away": "Perth Glory", "date": "2026-12-30" },
      { "home": "Central Coast Mariners", "away": "Melbourne City FC", "date": "2026-12-31" },
      { "home": "Auckland FC", "away": "Adelaide United", "date": "2027-01-01" },
      { "home": "Western Sydney Wanderers FC", "away": "Macarthur", "date": "2027-01-01" },
      { "home": "Wellington Phoenix", "away": "Newcastle Jets", "date": "2027-01-02" },
      { "home": "Sydney FC", "away": "Brisbane Roar", "date": "2027-01-02" },
      { "home": "Melbourne Victory", "away": "Perth Glory", "date": "2027-01-03" },
      { "home": "Central Coast Mariners", "away": "Western Sydney Wanderers FC", "date": "2027-01-08" },
      { "home": "Perth Glory", "away": "Macarthur", "date": "2027-01-08" },
      { "home": "Newcastle Jets", "away": "Auckland FC", "date": "2027-01-09" },
      { "home": "Brisbane Roar", "away": "Melbourne Victory", "date": "2027-01-09" },
      { "home": "Adelaide United", "away": "Sydney FC", "date": "2027-01-09" },
      { "home": "Melbourne City FC", "away": "Wellington Phoenix", "date": "2027-01-10" },
      { "home": "Macarthur", "away": "Wellington Phoenix", "date": "2027-01-14" },
      { "home": "Melbourne Victory", "away": "Auckland FC", "date": "2027-01-15" },
      { "home": "Melbourne City FC", "away": "Brisbane Roar", "date": "2027-01-16" },
      { "home": "Sydney FC", "away": "Newcastle Jets", "date": "2027-01-16" },
      { "home": "Perth Glory", "away": "Central Coast Mariners", "date": "2027-01-16" },
      { "home": "Adelaide United", "away": "Western Sydney Wanderers FC", "date": "2027-01-17" },
      { "home": "Newcastle Jets", "away": "Melbourne City FC", "date": "2027-01-19" },
      { "home": "Western Sydney Wanderers FC", "away": "Melbourne City FC", "date": "2027-01-22" },
      { "home": "Brisbane Roar", "away": "Wellington Phoenix", "date": "2027-01-23" },
      { "home": "Newcastle Jets", "away": "Central Coast Mariners", "date": "2027-01-23" },
      { "home": "Auckland FC", "away": "Perth Glory", "date": "2027-01-24" },
      { "home": "Macarthur", "away": "Adelaide United", "date": "2027-01-25" },
      { "home": "Melbourne Victory", "away": "Sydney FC", "date": "2027-01-26" },
      { "home": "Adelaide United", "away": "Melbourne City FC", "date": "2027-01-29" },
      { "home": "Wellington Phoenix", "away": "Perth Glory", "date": "2027-01-30" },
      { "home": "Newcastle Jets", "away": "Melbourne Victory", "date": "2027-01-30" },
      { "home": "Western Sydney Wanderers FC", "away": "Sydney FC", "date": "2027-01-30" },
      { "home": "Auckland FC", "away": "Brisbane Roar", "date": "2027-01-31" },
      { "home": "Central Coast Mariners", "away": "Macarthur", "date": "2027-01-31" }
    ]
  },
  /*
  // ============================================================
    //  NEW ZEALAND - NATIONAL LEAGUE
    // ============================================================
  
  "NewZealand National League": {
    "id": "new-zealand-national-league",
    "logo": "newzealand/nationalleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Cashmere Technical", "MP": 6, "MW": 4, "MD": 1, "ML": 1, "GF": 21, "GA": 3, "logo": "newzealand/cashmere.png" },
      { "rank": 2, "team": "Birkenhead", "MP": 5, "MW": 4, "MD": 0, "ML": 1, "GF": 11, "GA": 5, "logo": "newzealand/birkenhead.png" },
      { "rank": 3, "team": "Auckland City", "MP": 5, "MW": 3, "MD": 2, "ML": 0, "GF": 12, "GA": 5, "logo": "newzealand/aucklandcity.png" },
      { "rank": 4, "team": "Wellington Olympic", "MP": 5, "MW": 3, "MD": 1, "ML": 1, "GF": 12, "GA": 6, "logo": "newzealand/wellingtonolympic.png" },
      { "rank": 5, "team": "Miramar", "MP": 6, "MW": 3, "MD": 1, "ML": 2, "GF": 11, "GA": 8, "logo": "newzealand/miramar.png" },
      { "rank": 6, "team": "Auckland United", "MP": 6, "MW": 2, "MD": 2, "ML": 2, "GF": 13, "GA": 9, "logo": "newzealand/aucklandunited.png" },
      { "rank": 7, "team": "Napier City", "MP": 5, "MW": 2, "MD": 1, "ML": 2, "GF": 7, "GA": 12, "logo": "newzealand/napiercity.png" },
      { "rank": 8, "team": "Eastern Suburbs", "MP": 5, "MW": 1, "MD": 1, "ML": 3, "GF": 5, "GA": 13, "logo": "newzealand/easternsuburbs.png" },
      { "rank": 9, "team": "Ferrymead Bays", "MP": 6, "MW": 1, "MD": 1, "ML": 4, "GF": 3, "GA": 11, "logo": "newzealand/ferrymeadbays.png" },
      { "rank": 10, "team": "Wellington Phoenix 2", "MP": 5, "MW": 1, "MD": 1, "ML": 3, "GF": 5, "GA": 17, "logo": "newzealand/wellingtonphoenix2.png" },
      { "rank": 11, "team": "Auckland FC 2", "MP": 6, "MW": 0, "MD": 1, "ML": 5, "GF": 8, "GA": 19, "logo": "newzealand/aucklandfc2.png" }
    ],
    "fixtures": [

    ]
  },
*/
    // ============================================================
    //  JAPAN - J1 LEAGUE
    // ============================================================

   "Japanese J1": {
    "id": "japanese-j1",
    "logo": "japan/j1.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Kashima Antlers", "MP": 18, "MW": 13, "MD": 4, "ML": 1, "GF": 29, "GA": 9, "logo": "japan/kashima.png" },
      { "rank": 2, "team": "FC Tokyo", "MP": 18, "MW": 9, "MD": 6, "ML": 3, "GF": 28, "GA": 16, "logo": "japan/fctokyo.png" },
      { "rank": 3, "team": "Machida Zelvia", "MP": 18, "MW": 8, "MD": 8, "ML": 2, "GF": 23, "GA": 19, "logo": "japan/machida.png" },
      { "rank": 4, "team": "Kawasaki", "MP": 18, "MW": 7, "MD": 4, "ML": 7, "GF": 23, "GA": 27, "logo": "japan/kawasaki.png" },
      { "rank": 5, "team": "Tokyo Verdy", "MP": 18, "MW": 7, "MD": 4, "ML": 7, "GF": 19, "GA": 25, "logo": "japan/tokyoverdy.png" },
      { "rank": 6, "team": "Urawa Reds", "MP": 18, "MW": 7, "MD": 4, "ML": 7, "GF": 25, "GA": 18, "logo": "japan/urawa.png" },
      { "rank": 7, "team": "Yokohama FM", "MP": 18, "MW": 6, "MD": 2, "ML": 10, "GF": 28, "GA": 29, "logo": "japan/yokohamafm.png" },
      { "rank": 8, "team": "Kashiwa Reysol", "MP": 18, "MW": 6, "MD": 1, "ML": 11, "GF": 21, "GA": 24, "logo": "japan/kashiwa.png" },
      { "rank": 9, "team": "Mito HollyHock", "MP": 18, "MW": 2, "MD": 8, "ML": 8, "GF": 19, "GA": 35, "logo": "japan/mito.png" },
      { "rank": 10, "team": "JEF United", "MP": 18, "MW": 3, "MD": 3, "ML": 12, "GF": 18, "GA": 31, "logo": "japan/jefunited.png" },
      { "rank": 11, "team": "Vissel Kobe", "MP": 18, "MW": 9, "MD": 6, "ML": 3, "GF": 27, "GA": 21, "logo": "japan/visselkobe.png" },
      { "rank": 12, "team": "Cerezo Osaka", "MP": 18, "MW": 7, "MD": 6, "ML": 5, "GF": 26, "GA": 19, "logo": "japan/cerezo.png" },
      { "rank": 13, "team": "Nagoya", "MP": 18, "MW": 8, "MD": 5, "ML": 5, "GF": 31, "GA": 28, "logo": "japan/nagoya.png" },
      { "rank": 14, "team": "Sanfrecce", "MP": 18, "MW": 8, "MD": 4, "ML": 6, "GF": 29, "GA": 21, "logo": "japan/sanfrecce.png" },
      { "rank": 15, "team": "Gamba Osaka", "MP": 18, "MW": 5, "MD": 8, "ML": 5, "GF": 26, "GA": 22, "logo": "japan/gamba.png" },
      { "rank": 16, "team": "Okayama", "MP": 18, "MW": 6, "MD": 6, "ML": 6, "GF": 24, "GA": 25, "logo": "japan/okayama.png" },
      { "rank": 17, "team": "Shimizu S-Pulse", "MP": 18, "MW": 4, "MD": 8, "ML": 6, "GF": 19, "GA": 21, "logo": "japan/shimizu.png" },
      { "rank": 18, "team": "Kyoto Sanga", "MP": 18, "MW": 5, "MD": 5, "ML": 8, "GF": 19, "GA": 26, "logo": "japan/kyoto.png" },
      { "rank": 19, "team": "V-Varen Nagasaki", "MP": 18, "MW": 6, "MD": 2, "ML": 10, "GF": 20, "GA": 28, "logo": "japan/vvaren.png" },
      { "rank": 20, "team": "Avispa Fukuoka", "MP": 18, "MW": 3, "MD": 8, "ML": 7, "GF": 17, "GA": 27, "logo": "japan/avispa.png" }
    ],
    "fixtures": [
      { "home": "JEF United", "away": "Cerezo Osaka", "date": "2026-12-19" },
      { "home": "Kyoto Sanga", "away": "Okayama", "date": "2026-12-19" },
      { "home": "Mito HollyHock", "away": "FC Tokyo", "date": "2026-12-19" },
      { "home": "Nagoya", "away": "Sanfrecce", "date": "2026-12-19" },
      { "home": "V-Varen Nagasaki", "away": "Urawa Reds", "date": "2026-12-19" },
      { "home": "Avispa Fukuoka", "away": "Shimizu", "date": "2026-12-19" },
      { "home": "Kashima Antlers", "away": "Tokyo Verdy", "date": "2026-12-19" },
      { "home": "Vissel Kobe", "away": "Yokohama FM", "date": "2026-12-19" },
      { "home": "Kawasaki", "away": "Kashiwa Reysol", "date": "2026-12-19" },
      { "home": "Gamba Osaka", "away": "Machida Zelvia", "date": "2026-12-19" }
    ]
  },
/*
    // ============================================================
    //  CHINA - SUPER LEAGUE
    // ============================================================

    "Chinese Super League": {
    "id": "chinese-super-league",
    "logo": "china/csl.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Chengdu Rongcheng", "MP": 28, "MW": 15, "MD": 7, "ML": 6, "GF": 51, "GA": 34, "logo": "china/chengdu.png" },
      { "rank": 2, "team": "Dalian Yingbo", "MP": 28, "MW": 14, "MD": 4, "ML": 10, "GF": 45, "GA": 43, "logo": "china/dalian.png" },
      { "rank": 3, "team": "Beijing Guoan", "MP": 28, "MW": 13, "MD": 10, "ML": 5, "GF": 53, "GA": 33, "logo": "china/beijingguoan.png" },
      { "rank": 4, "team": "Shandong Taishan", "MP": 28, "MW": 14, "MD": 5, "ML": 9, "GF": 52, "GA": 44, "logo": "china/shandong.png" },
      { "rank": 5, "team": "Shanghai Port", "MP": 28, "MW": 12, "MD": 8, "ML": 8, "GF": 47, "GA": 35, "logo": "china/shanghaiport.png" },
      { "rank": 6, "team": "Yunnan Yukun", "MP": 28, "MW": 11, "MD": 6, "ML": 11, "GF": 56, "GA": 59, "logo": "china/yunnan.png" },
      { "rank": 7, "team": "Qingdao Youth Island", "MP": 28, "MW": 8, "MD": 14, "ML": 6, "GF": 31, "GA": 37, "logo": "china/qingdaoyouth.png" },
      { "rank": 8, "team": "Shanghai Shenhua", "MP": 28, "MW": 14, "MD": 5, "ML": 9, "GF": 62, "GA": 48, "logo": "china/shanghaishenhua.png" },
      { "rank": 9, "team": "Chongqing Tonglianglong", "MP": 28, "MW": 7, "MD": 12, "ML": 9, "GF": 29, "GA": 34, "logo": "china/chongqing.png" },
      { "rank": 10, "team": "Tianjin Jinmen Tiger", "MP": 28, "MW": 11, "MD": 8, "ML": 9, "GF": 38, "GA": 32, "logo": "china/tianjin.png" },
      { "rank": 11, "team": "Zhejiang", "MP": 28, "MW": 10, "MD": 6, "ML": 12, "GF": 47, "GA": 52, "logo": "china/zhejiang.png" },
      { "rank": 12, "team": "Shenzhen Peng City", "MP": 28, "MW": 8, "MD": 5, "ML": 15, "GF": 37, "GA": 50, "logo": "china/shenzhen.png" },
      { "rank": 13, "team": "Liaoning Tieren", "MP": 28, "MW": 8, "MD": 5, "ML": 15, "GF": 39, "GA": 48, "logo": "china/liaoning.png" },
      { "rank": 14, "team": "Henan", "MP": 28, "MW": 8, "MD": 10, "ML": 10, "GF": 35, "GA": 38, "logo": "china/henan.png" },
      { "rank": 15, "team": "Wuhan Three Towns", "MP": 28, "MW": 5, "MD": 12, "ML": 11, "GF": 41, "GA": 50, "logo": "china/wuhan.png" },
      { "rank": 16, "team": "Qingdao Hainiu", "MP": 28, "MW": 6, "MD": 3, "ML": 19, "GF": 34, "GA": 60, "logo": "china/qingdaohainiu.png" }
    ],
    "fixtures": [

    ]
  },
  
  // ============================================================
    //  KUWAIT - PREMIER LEAGUE
    // ============================================================
  "Kuwait Premier League": {
    "id": "kuwait-premier-league",
    "logo": "kuwait/premierleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Kuwait SC", "MP": 18, "MW": 13, "MD": 5, "ML": 0, "GF": 46, "GA": 10, "logo": "kuwait/kuwaitsc.png" },
      { "rank": 2, "team": "Qadsia", "MP": 18, "MW": 9, "MD": 5, "ML": 4, "GF": 32, "GA": 14, "logo": "kuwait/qadsia.png" },
      { "rank": 3, "team": "Kazma", "MP": 18, "MW": 8, "MD": 6, "ML": 4, "GF": 22, "GA": 17, "logo": "kuwait/kazma.png" },
      { "rank": 4, "team": "Al-Arabi", "MP": 18, "MW": 8, "MD": 6, "ML": 4, "GF": 28, "GA": 13, "logo": "kuwait/alarabi.png" },
      { "rank": 5, "team": "Al-Salmiya", "MP": 18, "MW": 8, "MD": 6, "ML": 4, "GF": 21, "GA": 12, "logo": "kuwait/alsalmiya.png" },
      { "rank": 6, "team": "Al-Fahaheel", "MP": 18, "MW": 6, "MD": 3, "ML": 9, "GF": 21, "GA": 36, "logo": "kuwait/alfahaheel.png" },
      { "rank": 7, "team": "Al Tadhamon", "MP": 18, "MW": 5, "MD": 3, "ML": 10, "GF": 16, "GA": 28, "logo": "kuwait/altadhamon.png" },
      { "rank": 8, "team": "Al-Shabab", "MP": 18, "MW": 4, "MD": 6, "ML": 8, "GF": 12, "GA": 33, "logo": "kuwait/alshabab.png" },
      { "rank": 9, "team": "Al-Nasr", "MP": 18, "MW": 4, "MD": 4, "ML": 10, "GF": 17, "GA": 24, "logo": "kuwait/alnasr.png" },
      { "rank": 10, "team": "Jahra", "MP": 18, "MW": 2, "MD": 2, "ML": 14, "GF": 11, "GA": 39, "logo": "kuwait/jahra.png" }
    ],
    "fixtures": [
	
    ]
  },

"NBA": {
    "id": "nba",
    "logo": "usa/nba.png",
    "isBasketball": true,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Detroit Pistons", "MP": 82, "MW": 60, "MD": 0, "ML": 22, "GF": 0, "GA": 0, "logo": "usa/pistons.png" },
      { "rank": 2, "team": "Boston Celtics", "MP": 82, "MW": 56, "MD": 0, "ML": 26, "GF": 0, "GA": 0, "logo": "usa/celtics.png" },
      { "rank": 3, "team": "New York Knicks", "MP": 82, "MW": 53, "MD": 0, "ML": 29, "GF": 0, "GA": 0, "logo": "usa/knicks.png" },
      { "rank": 4, "team": "Cleveland Cavaliers", "MP": 82, "MW": 52, "MD": 0, "ML": 30, "GF": 0, "GA": 0, "logo": "usa/cavaliers.png" },
      { "rank": 5, "team": "Toronto Raptors", "MP": 82, "MW": 46, "MD": 0, "ML": 36, "GF": 0, "GA": 0, "logo": "usa/raptors.png" },
      { "rank": 6, "team": "Atlanta Hawks", "MP": 82, "MW": 46, "MD": 0, "ML": 36, "GF": 0, "GA": 0, "logo": "usa/hawks.png" },
      { "rank": 7, "team": "Philadelphia 76ers", "MP": 82, "MW": 45, "MD": 0, "ML": 37, "GF": 0, "GA": 0, "logo": "usa/76ers.png" },
      { "rank": 8, "team": "Orlando Magic", "MP": 82, "MW": 45, "MD": 0, "ML": 37, "GF": 0, "GA": 0, "logo": "usa/magic.png" },
      { "rank": 9, "team": "Charlotte Hornets", "MP": 82, "MW": 44, "MD": 0, "ML": 38, "GF": 0, "GA": 0, "logo": "usa/hornets.png" },
      { "rank": 10, "team": "Miami Heat", "MP": 82, "MW": 43, "MD": 0, "ML": 39, "GF": 0, "GA": 0, "logo": "usa/heat.png" },
      { "rank": 11, "team": "Milwaukee Bucks", "MP": 82, "MW": 32, "MD": 0, "ML": 50, "GF": 0, "GA": 0, "logo": "usa/bucks.png" },
      { "rank": 12, "team": "Chicago Bulls", "MP": 82, "MW": 31, "MD": 0, "ML": 51, "GF": 0, "GA": 0, "logo": "usa/bulls.png" },
      { "rank": 13, "team": "Brooklyn Nets", "MP": 82, "MW": 20, "MD": 0, "ML": 62, "GF": 0, "GA": 0, "logo": "usa/nets.png" },
      { "rank": 14, "team": "Indiana Pacers", "MP": 82, "MW": 19, "MD": 0, "ML": 63, "GF": 0, "GA": 0, "logo": "usa/pacers.png" },
      { "rank": 15, "team": "Washington Wizards", "MP": 82, "MW": 17, "MD": 0, "ML": 65, "GF": 0, "GA": 0, "logo": "usa/wizards.png" },
      { "rank": 16, "team": "Oklahoma City Thunder", "MP": 82, "MW": 64, "MD": 0, "ML": 18, "GF": 0, "GA": 0, "logo": "usa/thunder.png" },
      { "rank": 17, "team": "San Antonio Spurs", "MP": 82, "MW": 62, "MD": 0, "ML": 20, "GF": 0, "GA": 0, "logo": "usa/spurs.png" },
      { "rank": 18, "team": "Denver Nuggets", "MP": 82, "MW": 54, "MD": 0, "ML": 28, "GF": 0, "GA": 0, "logo": "usa/nuggets.png" },
      { "rank": 19, "team": "Los Angeles Lakers", "MP": 82, "MW": 53, "MD": 0, "ML": 29, "GF": 0, "GA": 0, "logo": "usa/lakers.png" },
      { "rank": 20, "team": "Houston Rockets", "MP": 82, "MW": 52, "MD": 0, "ML": 30, "GF": 0, "GA": 0, "logo": "usa/rockets.png" },
      { "rank": 21, "team": "Minnesota Timberwolves", "MP": 82, "MW": 49, "MD": 0, "ML": 33, "GF": 0, "GA": 0, "logo": "usa/timberwolves.png" },
      { "rank": 22, "team": "Phoenix Suns", "MP": 82, "MW": 45, "MD": 0, "ML": 37, "GF": 0, "GA": 0, "logo": "usa/suns.png" },
      { "rank": 23, "team": "Portland Trail Blazers", "MP": 82, "MW": 42, "MD": 0, "ML": 40, "GF": 0, "GA": 0, "logo": "usa/trailblazers.png" },
      { "rank": 24, "team": "LA Clippers", "MP": 82, "MW": 42, "MD": 0, "ML": 40, "GF": 0, "GA": 0, "logo": "usa/clippers.png" },
      { "rank": 25, "team": "Golden State Warriors", "MP": 82, "MW": 37, "MD": 0, "ML": 45, "GF": 0, "GA": 0, "logo": "usa/warriors.png" },
      { "rank": 26, "team": "New Orleans Pelicans", "MP": 82, "MW": 26, "MD": 0, "ML": 56, "GF": 0, "GA": 0, "logo": "usa/pelicans.png" },
      { "rank": 27, "team": "Dallas Mavericks", "MP": 82, "MW": 26, "MD": 0, "ML": 56, "GF": 0, "GA": 0, "logo": "usa/mavericks.png" },
      { "rank": 28, "team": "Memphis Grizzlies", "MP": 82, "MW": 25, "MD": 0, "ML": 57, "GF": 0, "GA": 0, "logo": "usa/grizzlies.png" },
      { "rank": 29, "team": "Sacramento Kings", "MP": 82, "MW": 22, "MD": 0, "ML": 60, "GF": 0, "GA": 0, "logo": "usa/kings.png" },
      { "rank": 30, "team": "Utah Jazz", "MP": 82, "MW": 22, "MD": 0, "ML": 60, "GF": 0, "GA": 0, "logo": "usa/jazz.png" }
    ],
    "fixtures": [
	  { "home": "Memphis Grizzlies", "away": "Philadelphia 76ers", "date": "2026-12-02" },
      { "home": "Indiana Pacers", "away": "Cleveland Cavaliers", "date": "2026-12-02" },
      { "home": "Atlanta Hawks", "away": "Miami Heat", "date": "2026-12-02" },
      { "home": "New York Knicks", "away": "Chicago Bulls", "date": "2026-12-02" },
      { "home": "Toronto Raptors", "away": "Houston Rockets", "date": "2026-12-02" },
      { "home": "LA Clippers", "away": "Phoenix Suns", "date": "2026-12-02" },
      { "home": "Utah Jazz", "away": "Golden State Warriors", "date": "2026-12-02" },
      { "home": "Minnesota Timberwolves", "away": "Portland Trail Blazers", "date": "2026-12-02" }
  
   ]
  },
*/

"Indonesia Super League": {
    "id": "indonesia-super-league",
    "logo": "indonesia/superleague.png",
    "isBasketball": false,
    "season": "2025-26",
    "teams": [
      { "rank": 1, "team": "Persib", "MP": 34, "MW": 24, "MD": 7, "ML": 3, "GF": 59, "GA": 22, "logo": "indonesia/persib.png" },
      { "rank": 2, "team": "Borneo", "MP": 34, "MW": 25, "MD": 4, "ML": 5, "GF": 74, "GA": 31, "logo": "indonesia/borneo.png" },
      { "rank": 3, "team": "Persija", "MP": 34, "MW": 22, "MD": 5, "ML": 7, "GF": 65, "GA": 29, "logo": "indonesia/persija.png" },
      { "rank": 4, "team": "Persebaya", "MP": 34, "MW": 16, "MD": 10, "ML": 8, "GF": 61, "GA": 35, "logo": "indonesia/persebaya.png" },
      { "rank": 5, "team": "Bhayangkara", "MP": 34, "MW": 16, "MD": 5, "ML": 13, "GF": 53, "GA": 45, "logo": "indonesia/bhayangkara.png" },
      { "rank": 6, "team": "Java United", "MP": 34, "MW": 15, "MD": 8, "ML": 11, "GF": 68, "GA": 53, "logo": "indonesia/javautd.png" },
      { "rank": 7, "team": "Dewa United", "MP": 34, "MW": 16, "MD": 5, "ML": 13, "GF": 44, "GA": 37, "logo": "indonesia/dewaunited.png" },
      { "rank": 8, "team": "Bali United", "MP": 34, "MW": 14, "MD": 9, "ML": 11, "GF": 57, "GA": 48, "logo": "indonesia/baliunited.png" },
      { "rank": 9, "team": "Arema", "MP": 34, "MW": 13, "MD": 9, "ML": 12, "GF": 53, "GA": 47, "logo": "indonesia/arema.png" },
      { "rank": 10, "team": "Persita", "MP": 34, "MW": 13, "MD": 6, "ML": 15, "GF": 38, "GA": 37, "logo": "indonesia/persita.png" },
      { "rank": 11, "team": "PSIM", "MP": 34, "MW": 11, "MD": 12, "ML": 11, "GF": 43, "GA": 44, "logo": "indonesia/psim.png" },
      { "rank": 12, "team": "Persik", "MP": 34, "MW": 11, "MD": 6, "ML": 17, "GF": 42, "GA": 61, "logo": "indonesia/persik.png" },
      { "rank": 13, "team": "Persijap", "MP": 34, "MW": 9, "MD": 9, "ML": 16, "GF": 31, "GA": 45, "logo": "indonesia/persijap.png" },
      { "rank": 14, "team": "Madura United", "MP": 34, "MW": 9, "MD": 8, "ML": 17, "GF": 37, "GA": 54, "logo": "indonesia/maduraunited.png" },
      { "rank": 15, "team": "PSM", "MP": 34, "MW": 8, "MD": 10, "ML": 16, "GF": 39, "GA": 49, "logo": "indonesia/psm.png" },
      { "rank": 16, "team": "Persis", "MP": 34, "MW": 8, "MD": 10, "ML": 16, "GF": 39, "GA": 59, "logo": "indonesia/persis.png" },
      { "rank": 17, "team": "Semen Padang", "MP": 34, "MW": 5, "MD": 5, "ML": 24, "GF": 22, "GA": 65, "logo": "indonesia/semenpadang.png" },
      { "rank": 18, "team": "PSBS Biak", "MP": 34, "MW": 4, "MD": 6, "ML": 24, "GF": 31, "GA": 95, "logo": "indonesia/psbsbiak.png" }
    ],
    "fixtures": [
      { "home": "Bhayangkara", "away": "Borneo", "date": "2026-12-20" },
      { "home": "Isenmulang", "away": "PSM", "date": "2026-12-21" },
      { "home": "Dewa United", "away": "Bali United", "date": "2026-12-22" },
      { "home": "Java United", "away": "PSS", "date": "2026-12-22" },
      { "home": "PSIM", "away": "Garudayaksa", "date": "2026-12-22" },
      { "home": "Persijap", "away": "Persija", "date": "2026-12-22" },
      { "home": "Persebaya", "away": "Persik", "date": "2026-12-22" },
      { "home": "Madura United", "away": "Persita", "date": "2026-12-23" },
      { "home": "Persib", "away": "Bhayangkara", "date": "2026-12-23" },
      { "home": "Borneo", "away": "Arema", "date": "2026-12-24" },
      { "home": "Java United", "away": "Dewa United", "date": "2026-12-26" },
      { "home": "Bali United", "away": "Persebaya", "date": "2026-12-26" },
      { "home": "Garudayaksa", "away": "Isenmulang", "date": "2026-12-26" },
      { "home": "PSS", "away": "Persija", "date": "2026-12-26" },
      { "home": "Persijap", "away": "PSM", "date": "2026-12-26" },
      { "home": "Bhayangkara", "away": "Persik", "date": "2026-12-27" },
      { "home": "Persib", "away": "PSIM", "date": "2026-12-27" },
      { "home": "Arema", "away": "Persita", "date": "2026-12-28" },
      { "home": "Borneo", "away": "Madura United", "date": "2026-12-28" },
      { "home": "Persib", "away": "Borneo", "date": "2027-01-14" },
      { "home": "Persita", "away": "PSS", "date": "2027-01-15" },
      { "home": "Isenmulang", "away": "Persijap", "date": "2027-01-15" },
      { "home": "Persik", "away": "Bali United", "date": "2027-01-16" },
      { "home": "Persija", "away": "PSIM", "date": "2027-01-16" },
      { "home": "Persebaya", "away": "Arema", "date": "2027-01-17" },
      { "home": "Bhayangkara", "away": "Java United", "date": "2027-01-17" },
      { "home": "Madura United", "away": "Garudayaksa", "date": "2027-01-17" },
      { "home": "Dewa United", "away": "Persib", "date": "2027-01-18" },
      { "home": "PSM", "away": "Borneo", "date": "2027-01-18" },
      { "home": "Java United", "away": "Persija", "date": "2027-01-22" },
      { "home": "Garudayaksa", "away": "Bhayangkara", "date": "2027-01-22" },
      { "home": "Isenmulang", "away": "Bali United", "date": "2027-01-23" },
      { "home": "Persib", "away": "Madura United", "date": "2027-01-23" },
      { "home": "Borneo", "away": "Persijap", "date": "2027-01-23" },
      { "home": "PSM", "away": "PSS", "date": "2027-01-24" },
      { "home": "PSIM", "away": "Persebaya", "date": "2027-01-24" },
      { "home": "Persik", "away": "Arema", "date": "2027-01-24" },
      { "home": "Isenmulang", "away": "Persib", "date": "2027-01-30" },
      { "home": "Persijap", "away": "Persik", "date": "2027-01-30" },
      { "home": "Persija", "away": "Borneo", "date": "2027-01-30" },
      { "home": "Bhayangkara", "away": "Persita", "date": "2027-01-31" },
      { "home": "Dewa United", "away": "Garudayaksa", "date": "2027-01-31" },
      { "home": "Bali United", "away": "Java United", "date": "2027-02-01" },
      { "home": "PSS", "away": "PSIM", "date": "2027-02-01" },
      { "home": "Madura United", "away": "Persebaya", "date": "2027-02-01" },
      { "home": "Arema", "away": "PSM", "date": "2027-02-02" }
    ]
  },
};
// ============================================================
//  NORMALIZE ALL DATA ON LOAD
// ============================================================

// Run normalization to ensure all team names are consistent
normalizeLeaguesData();

// ============================================================
//  EXPORT FOR USE
// ============================================================

console.log("✅ Data loaded successfully!", Object.keys(leaguesData).length, "leagues");
console.log("✅ Team name normalization applied");