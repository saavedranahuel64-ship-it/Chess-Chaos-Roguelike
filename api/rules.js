const ALL_POSSIBLE_RULES = {

    // DOUG NOTES:
    /*
        People suggested to have players pick the new rules AFTER their turn, not before
            i.e. you make your turn, THEN you pick a rule that applies
            Conceptually this prevents a lot of insta-kills on the Kings, plus just generally should be more balanced
        I tested this out with Parkzer. Results:
            It is indeed more fair! The power swings aren't as wild, more strategy can be used (better player will win more).
            It feels like 15% less exciting - it's not massive, but you're definitely getting fewer hilarious moments.
            Slightly less intuitive game flow, it's strange to make a move but your turn isn't actually done yet 1/3rd of the time
        Conclusion:
            For my streams, I'm leaving it as is
                I think it's more exciting, particularly for bad players who will have more opportunities for sick plays
            If this were to be released publicly or played by actual good players, should swap to the after-turn choices
    */

    // =============================================
    //               ALL INSTANTS
    // =============================================

    going_woke: {
        title: "Se volvió progre",
        description: "Las piezas de la mitad derecha del tablero se corren 1 casilla a la izquierda (si está libre)",
        isInstant: true,
        kingImmune: true,
    },
    march_of_the_pawnguins: {
        title: "Marcha de los pingüipeones",
        description: "Todos los peones avanzan una casilla si está vacía (sin capturar)",
        isInstant: true,
    },
    the_rumbling: {
        title: "La estampida",
        description: "Todos los peones avanzan una casilla y matan todo lo que tocan",
        isInstant: true,
        kingImmune: true,
    },
    they_deserved_it: {
        title: "Se lo merecían",
        description: "Muere una pieza al azar (que no sea un rey)",
        isInstant: true,
    },
    born_again_christian: {
        title: "Cristiano renacido",
        description: "Todas las reinas se convierten en alfiles",
        isInstant: true,
    },
    dub_thee_knight: {
        title: "Te nombro caballero",
        description: "Dos peones al azar se convierten en caballos",
        isInstant: true,
    },
    back_that_shit_up: {
        title: "Marcha atrás",
        description: "Todos los peones retroceden una casilla (si está libre)",
        isInstant: true,
    },
    column_swap: {
        title: "Cambio de columnas",
        description: "Las piezas de dos columnas al azar intercambian lugares",
        isInstant: true,
        kingImmune: true,
    },
    mind_control: {
        title: "Control mental",
        description: "Cada jugador elige una pieza rival (ni rey ni reina) y la pasa a su bando",
        isInstant: true,
        kingImmune: true,
    },
    drafted_for_battle: {
        title: "Reclutado para la batalla",
        description: "Ambos jugadores intercambian su rey con un alfil o caballo propio a elección",
        isInstant: true,
        kingImmune: true,
    },
    hot_drop: {
        title: "Caída en combate",
        description: "Cada jugador recibe una reina en una casilla libre al azar",
        isInstant: true,
        kingImmune: true,
    },
    minefield: {
        title: "Campo minado",
        description: "Marquen 2 casillas vacías al azar con minas. La pieza que entre muere y la mina desaparece",
        isInstant: true,
    },
    risk_it_rook: {
        title: "Torre arriesgada",
        description: "50% de chances de una torre gratis en una casilla vacía al azar. Tu rival tiene 25% de lo mismo",
        isInstant: true,
    },
    kids_in_trenchcoat: {
        title: "2 chicos en un piloto",
        description: "Sacrificá 2 peones para poner un alfil nuevo donde quieras",
        isInstant: true,
        kingImmune: true,
    },
    charge: {
        title: "¡A LA CARGA!",
        description: "Todas tus piezas avanzan una casilla hacia el enemigo (si está libre)",
        isInstant: true,
    },
    enemy_is_routed: {
        title: "El enemigo huye",
        description: "Todas las piezas enemigas retroceden una casilla (si está libre)",
        isInstant: true,
    },
    nuclear_fallout: {
        title: "Lluvia radiactiva",
        description: "Por el resto de la partida, no se puede entrar ni cruzar 2 casillas vacías al azar",
        isInstant: true,
    },
    get_up_in_their_face: {
        title: "En su cara",
        description: "Todas tus piezas se deslizan hacia adelante hasta llegar a una casilla vacía",
        isInstant: true,
        kingImmune: true,
    },
    a_light_breeze: {
        title: "Una brisa suave",
        description: "Las piezas de las columnas D y E se mueven una casilla a la derecha y matan lo que haya",
        isInstant: true,
        kingImmune: true,
    },
    anti_camping: {
        title: "Anticampero",
        description: "Elegí una pieza enemiga e intercambiala con una pieza tuya al azar",
        isInstant: true,
        kingImmune: true,
    },
    bottomless_pit: {
        title: "Pozo sin fondo",
        description: "Elegí una casilla vacía. Por el resto de la partida, la pieza que entre muere",
        isInstant: true,
    },
    moving_up_corporate_ladder: {
        title: "Ascenso laboral",
        description: "Elegí 2 piezas de una misma columna e intercambialas",
        isInstant: true,
        kingImmune: true,
    },
    hurricane: {
        title: "Huracán",
        description: "Elegí 1 fila: sus piezas se amontonan a la izquierda (empezando por la de más a la izquierda)",
        isInstant: true,
    },
    sophies_choice: {
        title: "La decisión de Sophie",
        description: "Cada jugador elige al azar 2 piezas propias (no el rey) y debe matar una",
        isInstant: true,
    },
    sunday_school: {
        title: "Escuela dominical",
        description: "Hagan un quiz de Sporcle sobre religión: quien gane recibe un alfil en la casilla vacía que elija",
        isInstant: true,
        kingImmune: true,
    },
    horse_race: {
        title: "El caballo 1 siempre gana",
        description: "Miren una carrera: el dueño del caballo mejor ubicado recibe un caballo en una casilla vacía",
        isInstant: true,
        kingImmune: true,
    },


    
    // =============================================
    //               ALL TIMED
    // =============================================
  
    blood_sacrifice: {
        title: "Sacrificio de sangre",
        description: "Cada jugador elige una pieza propia que muere después de cada turno",
        isInstant: false,
        minTurns: 3,
        maxTurns: 5,
    },
    
    living_bomb: {
        title: "Bomba viviente",
        description: "Elegí una pieza tuya. Si sigue viva al vencer la regla, explota y mata a las piezas vecinas",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    mitosis: {
        title: "Mitosis",
        description: "Elegí una pieza. No se mueve, pero si sobrevive a la regla, se duplica en una casilla vecina vacía",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    treasure_chest: {
        title: "Cofre del tesoro",
        description: "Elijan una casilla vacía al azar. La primera pieza que entre se promociona",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    mr_freeze: {
        title: "Señor Frío",
        description: "Elegí 1 columna. Sus piezas quedan congeladas e inmunes hasta que venza",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    portal_3: {
        title: "Portal 3",
        description: "Elegí 2 casillas. Al final de cada turno, intercambian su contenido",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    no_mans_land: {
        title: "Tierra de nadie",
        description: "Elegí 1 columna. No se puede entrar ni cruzarla (las piezas que ya están pueden salir)",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    cash_grab: {
        title: "Plata fácil",
        description: "Cualquier pieza que llegue a la última fila puede promocionar",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    summoning_ritual: {
        title: "Ritual de invocación",
        description: "Al vencer, quien tenga más piezas en las 4 esquinas recibe una torre en una casilla vacía",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    call_down_lightning: {
        title: "Invocar un rayo",
        description: "Marquen una casilla vacía al azar. Al vencer, quien la controle elige una pieza (no rey) que muere",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    get_the_fuck_off: {
        title: "Salí de ahí",
        description: "Elegí 2 casillas. Al vencer, mueren las piezas que estén en ellas",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    gigachad_aura: {
        title: "Aura gigachad",
        description: "Al vencer, mueren todas las piezas vecinas a un rey",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    bloodthirsty: {
        title: "Sed de sangre",
        description: "Tenés que hacer una jugada que capture (si es posible)",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    severe_constipation: {
        title: "Estreñimiento grave",
        description: "Los alfiles y caballos no se pueden mover",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    hobbit_battle: {
        title: "Batalla hobbit",
        description: "SOLO se pueden mover los peones",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    hobbit_slaughter: {
        title: "Matanza hobbit",
        description: "Solo pueden morir los peones",
        isInstant: false,
        minTurns: 2,
        maxTurns: 4,
    },
    christmas_truce: {
        title: "Tregua de Navidad",
        description: "Ninguna pieza puede morir",
        isInstant: false,
        minTurns: 3,
        maxTurns: 5,
    },
    ice_age: {
        title: "Era de hielo",
        description: "Las piezas en las columnas 1 y 8 (A y H) quedan congeladas e inmunes",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    portal_storm: {
        title: "Tormenta de portales",
        description: "Dos piezas al azar (no reyes) intercambian lugares al final de cada turno",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    proletariat: {
        title: "Proletariado",
        description: "Todas las piezas se mueven como peones",
        isInstant: false,
        minTurns: 3,
        maxTurns: 7,
    },
    down_with_the_ship: {
        title: "Hundirse con el barco",
        description: "Toda captura mata también a la pieza que captura",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    god_kings: {
        title: "Reyes dioses",
        description: "Los reyes son inmunes y pueden moverse 2 casillas",
        isInstant: false,
        minTurns: 3,
        maxTurns: 4,
    },
    early_promo: {
        title: "Promoción temprana",
        description: "Los peones promocionan en la 6.ª fila en vez de la 8.ª",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    short_stop: {
        title: "Pasos cortos",
        description: "Las piezas se mueven como máximo 1 casilla. Los caballos no se mueven",
        isInstant: false,
        minTurns: 3,
        maxTurns: 8,
    },
    pawns_with_viagra: {
        title: "Peones con viagra",
        description: "Los peones pueden atacar a la izquierda o a la derecha",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    trans_rights: {
        title: "Derechos trans",
        description: "Los reyes se mueven como reinas y las reinas como reyes",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    kamikaze: {
        title: "Kamikaze",
        description: "Cuando muere una pieza, hay 25% de chances de que mueran TODAS las vecinas",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    parry: {
        title: "Parry",
        description: "Piedra, papel o tijera para intentar frenar cualquier ataque",
        isInstant: false,
        minTurns: 3,
        maxTurns: 7,
    },
    pawns_learned_strength: {
        title: "¡Peones con Fuerza!",
        description: "Los peones pueden empujar piezas hacia adelante (a casillas vacías), incluso varias en fila",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    all_on_red: {
        title: "Todo al rojo",
        description: "Tirá una moneda al empezar tu turno: si sale cruz, solo podés mover el rey",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    estrogen: {
        title: "Estrógeno",
        description: "Los reyes pueden moverse como reinas",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    ice_physics: {
        title: "Física de hielo",
        description: "Alfiles, torres y reinas DEBEN moverse la distancia máxima",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    soul_link: {
        title: "Almas unidas",
        description: "Si muere un caballo, mueren tus dos caballos. Igual con las torres y los alfiles",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    pacman_style: {
        title: "Estilo Pacman",
        description: "Las piezas pueden pasar de un borde lateral del tablero al otro",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    no_cowards: {
        title: "Sin cobardes",
        description: "Toda jugada debe acercarse al lado del rival",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    tornado: {
        title: "Tornado",
        description: "Elegí una casilla vacía. Si alguna pieza *puede* moverse ahí, tiene que hacerlo",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    religious_conversion: {
        title: "Conversión religiosa",
        description: "Si un alfil se mueve al lado de un peón enemigo, lo pasa a tu bando",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    time_bomb: {
        title: "Bomba de tiempo",
        description: "Al vencer la regla, mueren todas las piezas de la columna E",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    knee_surgery: {
        title: "Cirugía de rodilla",
        description: "Los reyes pueden moverse 2 casillas en cualquier dirección",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    crtical_strike: {
        title: "Golpe crítico",
        description: "Cada captura tiene 50% de chances de capturar otra pieza enemiga vecina al azar (no el rey)",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    terrible_idea: {
        title: "Pésima idea",
        description: "El chat de Twitch decide una regla nueva",
        isInstant: false,
        minTurns: 3,
        maxTurns: 9,
    },
    invul_potion: {
        title: "Poción de invulnerabilidad",
        description: "Dos piezas tuyas al azar no pueden morir",
        isInstant: false,
        minTurns: 3,
        maxTurns: 5,
    },
};

function getRawRules(count=25) {
    return Object.entries(ALL_POSSIBLE_RULES)
      .map(([id, rule]) => ({ id, ...rule }))
      .sort(() => Math.random() - 0.5)
      .slice(0, count);
}

/*
Returns an array of rule objects:
[
    { 
        title: "Pacifista",
        description: "Ninguna pieza puede capturar a otra",
        turnsLeft: 4,
        isInstant: false
    },
    { 
        title: "Cambiazo",
        description: "Todos los alfiles y caballos intercambian lugares",
        isInstant: true,
        turnsLeft: 0
    },
    ....
]
*/
export function getNextRules(currentRules) {
    
    console.log("Generating 3 new rules...");
    // First grab a randomized list of 25 rules
    // We need more than 3 in case any of them are already active
    // Definitely a better way of doing this but fuck it I am exhausted
    const rawRules = getRawRules(25);
    let newRules = [];
    for (const nextRule of rawRules) {
        // First, check if this rule is already active - if so, we skip it
        if (currentRules.some(currentRule => nextRule.title === currentRule.title)) {
            continue;
        }
        // Now add the rule
        if (nextRule.isInstant) {
            newRules.push({
                title: nextRule.title,
                description: nextRule.description,
                isInstant: true,
                turnsLeft: 0, // unnecessary but just keeping for data consistency
                kingImmune: !!nextRule.kingImmune,
            });
        } else {
            // Calculate the # of turns this rule will actually last for 
            const randomTurns = Math.floor(Math.random() * (nextRule.maxTurns - nextRule.minTurns + 1)) + nextRule.minTurns;
            newRules.push({
                title: nextRule.title,
                description: nextRule.description,
                isInstant: false,
                turnsLeft: randomTurns,
                kingImmune: !!nextRule.kingImmune,
            });
        }
        // Stop once we've reached the 3-rule cap
        if (newRules.length >= 3) {
            break;
        }
    }
    // Now return our list of new rules!
    return newRules;
}

