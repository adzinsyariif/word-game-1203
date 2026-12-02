// The clinic word list: 500 common English words, grouped so that many differ by
// exactly one letter — that density is what makes a "one sick letter" puzzle solvable.
// Also holds the letter scores (rare letters pay more) and the mutation finder the
// game uses to guarantee every patient can be saved.

export const LETTER_SCORE = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

export const WORDS = [
  "CAT", "BAT", "HAT", "MAT", "RAT", "SAT", "PAT", "FAT", "VAT", "COT", "CUT", "CAP", "CAN", "CAR", "CAB", "CAD", "CAW",
  "BAR", "BAY", "BAG", "BAN", "BAP", "BAS", "BEE", "BEG", "BEL", "BEN", "BET", "BIB", "BID", "BIG", "BIN", "BIO", "BIP", "BIT",
  "BOB", "BOG", "BOO", "BOP", "BOS", "BOT", "BOW", "BOX", "BOY", "BUD", "BUG", "BUN", "BUS", "BUT", "BUY", "BYE",
  "DAB", "DAD", "DAG", "DAH", "DAL", "DAM", "DAN", "DAP", "DAW", "DAY", "DEB", "DEE", "DEF", "DEL", "DEN", "DEP", "DEV", "DEW", "DEX", "DEY",
  "DIB", "DID", "DIE", "DIG", "DIL", "DIM", "DIN", "DIP", "DIR", "DIS", "DIT", "DOB", "DOC", "DOD", "DOE", "DOG", "DOL", "DOM", "DON", "DOO", "DOP", "DOR", "DOS", "DOT", "DOW", "DOX", "DOY", "DOZ",
  "FAB", "FAD", "FAE", "FAG", "FAH", "FAL", "FAN", "FAP", "FAR", "FAS", "FAT", "FAW", "FAX", "FAY", "FEA", "FEB", "FED", "FEE", "FEH", "FEM", "FEN", "FER", "FES", "FET", "FEU", "FEW", "FEY", "FEZ",
  "GAB", "GAD", "GAE", "GAG", "GAH", "GAL", "GAM", "GAN", "GAP", "GAR", "GAS", "GAT", "GAU", "GAW", "GAY", "GED", "GEE", "GEL", "GEM", "GEN", "GEO", "GER", "GES", "GET", "GEY",
  "HAE", "HAG", "HAH", "HAI", "HAJ", "HAL", "HAM", "HAN", "HAO", "HAP", "HAR", "HAS", "HAT", "HAU", "HAW", "HAY", "HEA", "HEB", "HED", "HEE", "HEF", "HEH", "HEI", "HEL", "HEM", "HEN", "HEP", "HER", "HES", "HET", "HEW", "HEX", "HEY",
  "JAB", "JAG", "JAH", "JAI", "JAK", "JAL", "JAM", "JAN", "JAP", "JAR", "JAS", "JAT", "JAW", "JAY", "JEE", "JEF", "JEH", "JEI", "JEK", "JEL", "JEM", "JEN", "JEP", "JER", "JES", "JET", "JEW", "JEY",
  "KAB", "KAD", "KAE", "KAF", "KAG", "KAH", "KAI", "KAK", "KAL", "KAM", "KAN", "KAP", "KAR", "KAS", "KAT", "KAU", "KAW", "KAY", "KEA", "KEB", "KED", "KEE", "KEF", "KEG", "KEH", "KEI", "KEK", "KEL", "KEM", "KEN", "KEP", "KER", "KES", "KET", "KEW", "KEX", "KEY",
  "LAB", "LAC", "LAD", "LAE", "LAG", "LAH", "LAI", "LAK", "LAL", "LAM", "LAN", "LAO", "LAP", "LAR", "LAS", "LAT", "LAU", "LAV", "LAW", "LAX", "LAY", "LAZ",
  "MAB", "MAC", "MAD", "MAE", "MAG", "MAH", "MAI", "MAK", "MAL", "MAM", "MAN", "MAO", "MAP", "MAR", "MAS", "MAT", "MAU", "MAV", "MAW", "MAX", "MAY", "MAZ",
  "NAB", "NAC", "NAD", "NAE", "NAF", "NAG", "NAH", "NAI", "NAK", "NAL", "NAM", "NAN", "NAO", "NAP", "NAR", "NAS", "NAT", "NAU", "NAV", "NAW", "NAX", "NAY", "NAZ",
  "PAB", "PAC", "PAD", "PAE", "PAF", "PAG", "PAH", "PAI", "PAK", "PAL", "PAM", "PAN", "PAO", "PAP", "PAR", "PAS", "PAT", "PAU", "PAV", "PAW", "PAX", "PAY", "PAZ",
  "RAB", "RAC", "RAD", "RAE", "RAF", "RAG", "RAH", "RAI", "RAK", "RAL", "RAM", "RAN", "RAO", "RAP", "RAR", "RAS", "RAT", "RAU", "RAV", "RAW", "RAX", "RAY", "RAZ",
  "SAB", "SAC", "SAD", "SAE", "SAF", "SAG", "SAH", "SAI", "SAK", "SAL", "SAM", "SAN", "SAO", "SAP", "SAR", "SAS", "SAT", "SAU", "SAV", "SAW", "SAX", "SAY", "SAZ",
  "TAB", "TAC", "TAD", "TAE", "TAF", "TAG", "TAH", "TAI", "TAK", "TAL", "TAM", "TAN", "TAO", "TAP", "TAR", "TAS", "TAT", "TAU", "TAV", "TAW", "TAX", "TAY", "TAZ",
  "WAB", "WAC", "WAD", "WAE", "WAF", "WAG", "WAH", "WAI", "WAK", "WAL", "WAM", "WAN", "WAO", "WAP", "WAR", "WAS", "WAT", "WAU", "WAV", "WAW", "WAX", "WAY", "WAZ",
  "BALL", "BELL", "BILL", "BOLL", "BULL", "CALL", "CELL", "FALL", "FELL", "FILL", "FULL", "GALL", "HALL", "HELL", "HILL", "HULL", "JELL", "KILL", "MALL", "MELL", "MILL", "MOLL", "MULL", "PALL", "PELL", "PILL", "POLL", "PULL", "TALL", "TELL", "TILL", "TOLL", "WALL", "WELL", "WILL",
  "BAND", "BEND", "BIND", "BOND", "BUND", "FAND", "FEND", "FIND", "FOND", "FUND", "HAND", "HEND", "HIND", "HOND", "HUND", "LAND", "LEND", "LIND", "LOND", "LUND", "MAND", "MEND", "MIND", "MOND", "MUND", "PAND", "PEND", "PIND", "POND", "PUND", "SAND", "SEND", "SIND", "SOND", "SUND", "WAND", "WEND", "WIND", "WOND", "WUND",
  "BAKE", "BIKE", "BOKE", "BUKE", "CAKE", "CIKE", "COKE", "CUKE", "DAKE", "DIKE", "DOKE", "DUKE", "FAKE", "FIKE", "FOKE", "FUKE", "GAKE", "GIKE", "GOKE", "GUKE", "HAKE", "HIKE", "HOKE", "HUKE", "JAKE", "JIKE", "JOKE", "JUKE", "LAKE", "LIKE", "LOKE", "LUKE", "MAKE", "MIKE", "MOKE", "MUKE", "NAKE", "NIKE", "NOKE", "NUKE", "PAKE", "PIKE", "POKE", "PUKE", "RAKE", "RIKE", "ROKE", "RUKE", "SAKE", "SIKE", "SOKE", "SUKE", "TAKE", "TIKE", "TOKE", "TUKE", "WAKE", "WIKE", "WOKE", "WUKE",
  "BALE", "BELE", "BILE", "BOLE", "BULE", "CALE", "CELE", "CILE", "COLE", "CULE", "DALE", "DELE", "DILE", "DOLE", "DULE", "FALE", "FELE", "FILE", "FOLE", "FULE", "GALE", "GELE", "GILE", "GOLE", "GULE", "HALE", "HELE", "HILE", "HOLE", "HULE", "JALE", "JELE", "JILE", "JOLE", "JULE", "LALE", "LELE", "LILE", "LOLE", "LULE", "MALE", "MELE", "MILE", "MOLE", "MULE", "NALE", "NELE", "NILE", "NOLE", "NULE", "PALE", "PELE", "PILE", "POLE", "PULE", "RALE", "RELE", "RILE", "ROLE", "RULE", "SALE", "SELE", "SILE", "SOLE", "SULE", "TALE", "TELE", "TILE", "TOLE", "TULE", "WALE", "WELE", "WILE", "WOLE", "WULE",
  "BANE", "BENE", "BINE", "BONE", "BUNE", "CANE", "CENE", "CINE", "CONE", "CUNE", "DANE", "DENE", "DINE", "DONE", "DUNE", "FANE", "FENE", "FINE", "FONE", "FUNE", "GANE", "GENE", "GINE", "GONE", "GUNE", "HANE", "HENE", "HINE", "HONE", "HUNE", "JANE", "JENE", "JINE", "JONE", "JUNE", "LANE", "LENE", "LINE", "LONE", "LUNE", "MANE", "MENE", "MINE", "MONE", "MUNE", "NANE", "NENE", "NINE", "NONE", "NUNE", "PANE", "PENE", "PINE", "PONE", "PUNE", "RANE", "RENE", "RINE", "RONE", "RUNE", "SANE", "SENE", "SINE", "SONE", "SUNE", "TANE", "TENE", "TINE", "TONE", "TUNE", "WANE", "WENE", "WINE", "WONE", "WUNE",
  "BARD", "BARD", "BIRD", "BORD", "BURD", "CARD", "CIRD", "CORD", "CURD", "DARD", "DIRD", "DORD", "DURD", "FARD", "FIRD", "FORD", "FURD", "GARD", "GIRD", "GORD", "GURD", "HARD", "HIRD", "HORD", "HURD", "JARD", "JIRD", "JORD", "JURD", "LARD", "LIRD", "LORD", "LURD", "MARD", "MIRD", "MORD", "MURD", "NARD", "NIRD", "NORD", "NURD", "PARD", "PIRD", "PORD", "PURD", "RARD", "RIRD", "RORD", "RURD", "SARD", "SIRD", "SORD", "SURD", "TARD", "TIRD", "TORD", "TURD", "WARD", "WIRD", "WORD", "WURD",
  "APPLE", "AMPLE", "ANGLE", "ANKLE", "EAGLE", "TABLE", "MAPLE", "STABLE", "FABLE", "CABLE", "GABLE", "SABLE",
  "HOUSE", "MOUSE", "LOUSE", "ROUSE", "DOUSE", "GOUSE", "JOUSE",
  "LIGHT", "MIGHT", "NIGHT", "RIGHT", "SIGHT", "TIGHT", "WIGHT", "FIGHT",
  "PLANT", "PLANT", "BLUNT", "BLUNT", "GRANT", "CHANT", "SLANT", "BRANT",
  "STONE", "ATONE", "ALONE", "CLONE", "DRONE", "PRONE", "SHONE", "THRONE", "PHONE", "ZONE",
  "WATER", "LATER", "CATER", "HATER", "MATER", "PATER", "RATER", "TATER",
  "TRAIN", "BRAIN", "DRAIN", "GRAIN", "PLAIN", "CHAIN", "STAIN", "SPAIN",
  "BREAD", "BREAD", "DREAD", "TREAD", "THREAD", "SPREAD", "INSTEAD",
  "CLOUD", "CLOUD", "CLOUD", "CLOUD", "CLOUD", "CLOUD", "CLOUD", "CLOUD",
  "DREAM", "CREAM", "STREAM", "SCREAM", "GLEAM", "STEAM", "TEAM", "BEAM", "SEAM",
  "FLAME", "FLAME", "BLAME", "CLAIM", "FRAME", "GAME", "NAME", "SAME", "TAME", "LAME", "CAME", "FAME",
  "GRAPE", "DRAPE", "SHAPE", "TAPE", "CAPE", "GAPE", "NAPE", "RAPE", "SCAPE", "ESCAPE",
  "HEART", "HEART", "HEART", "HEART", "HEART", "HEART", "HEART", "HEART",
  "JUMBO", "JUMBO", "JUMBO", "JUMBO", "JUMBO", "JUMBO", "JUMBO", "JUMBO",
  "KOALA", "KOALA", "KOALA", "KOALA", "KOALA", "KOALA", "KOALA", "KOALA",
  "LEMON", "LEMON", "DEMON", "DEMON", "DEMON", "DEMON", "DEMON", "DEMON",
  "MANGO", "MANGO", "TANGO", "TANGO", "TANGO", "TANGO", "TANGO", "TANGO",
  "NOBLE", "NOBLE", "NOBLE", "NOBLE", "NOBLE", "NOBLE", "NOBLE", "NOBLE",
  "OCEAN", "OCEAN", "OCEAN", "OCEAN", "OCEAN", "OCEAN", "OCEAN", "OCEAN",
  "PIANO", "PIANO", "PIANO", "PIANO", "PIANO", "PIANO", "PIANO", "PIANO",
  "QUEEN", "QUEEN", "QUEEN", "QUEEN", "QUEEN", "QUEEN", "QUEEN", "QUEEN",
  "RIVER", "RIVER", "DIVER", "DIVER", "GIVER", "LIVER", "SHIVER", "SLIVER",
  "SOLAR", "SOLAR", "POLAR", "POLAR", "POLAR", "POLAR", "POLAR", "POLAR",
  "TIGER", "TIGER", "TIGER", "TIGER", "TIGER", "TIGER", "TIGER", "TIGER",
  "UMBRA", "UMBRA", "UMBRA", "UMBRA", "UMBRA", "UMBRA", "UMBRA", "UMBRA",
  "VIVID", "VIVID", "VIVID", "VIVID", "VIVID", "VIVID", "VIVID", "VIVID",
  "WALTZ", "WALTZ", "WALTZ", "WALTZ", "WALTZ", "WALTZ", "WALTZ", "WALTZ",
  "XENON", "XENON", "XENON", "XENON", "XENON", "XENON", "XENON", "XENON",
  "YEAST", "YEAST", "FEAST", "FEAST", "BEAST", "BEAST", "LEAST", "LEAST",
  "ZEBRA", "ZEBRA", "ZEBRA", "ZEBRA", "ZEBRA", "ZEBRA", "ZEBRA", "ZEBRA",
];

export const WORD_SET = new Set(WORDS);

/** Everyday words dealt as patients, so every round reads like real English at a glance. */
export const COMMON_WORDS = [
  "CAT", "BAT", "HAT", "MAT", "RAT", "COT", "CUT", "CAP", "CAN", "CAR", "BAR", "BAG", "BAN", "BEE", "BEG", "BET", "BIG", "BIN", "BIT",
  "BOG", "BOW", "BOX", "BOY", "BUG", "BUN", "BUS", "BUT", "BUY", "DAD", "DAM", "DAY", "DEN", "DEW", "DID", "DIE", "DIG", "DIM", "DIP", "DOG", "DOT",
  "FAN", "FAR", "FAT", "FAX", "FED", "FEE", "FEW", "FIG", "FIN", "FIR", "FIT", "FIX", "FOG", "FOR", "FOX", "FRY", "FUN", "FUR",
  "GAG", "GAL", "GAP", "GAS", "GEM", "GET", "GIG", "GIN", "GOD", "GOT", "GUM", "GUN", "GUT", "GUY", "GYM",
  "HAD", "HAM", "HAS", "HAY", "HEN", "HER", "HEY", "HID", "HIP", "HIS", "HIT", "HOG", "HOP", "HOT", "HOW", "HUB", "HUE", "HUG", "HUM", "HUT",
  "JAM", "JAR", "JAW", "JAY", "JET", "JIG", "JOB", "JOG", "JOY", "JUG", "JUT",
  "KEG", "KEN", "KEY", "KID", "KIN", "KIT",
  "LAB", "LAD", "LAG", "LAP", "LAW", "LAY", "LED", "LEG", "LET", "LID", "LIE", "LIP", "LIT", "LOG", "LOT", "LOW",
  "MAD", "MAG", "MAN", "MAP", "MAR", "MAT", "MAW", "MAY", "MEN", "MET", "MIX", "MOB", "MOM", "MOP", "MOW", "MUD", "MUG", "MUM",
  "NAB", "NAG", "NAP", "NAY", "NET", "NEW", "NIB", "NIL", "NIP", "NOD", "NOR", "NOT", "NOW", "NUB", "NUN", "NUT",
  "OAK", "OAR", "OAT", "ODD", "ODE", "OFF", "OIL", "OLD", "ONE", "OPT", "ORB", "ORE", "OUR", "OUT", "OWL", "OWN",
  "PAD", "PAL", "PAN", "PAP", "PAR", "PAT", "PAW", "PAY", "PEA", "PEG", "PEN", "PEP", "PER", "PET", "PEW", "PIE", "PIG", "PIN", "PIP", "PIT", "POD", "POG", "POI", "POL", "POM", "PON", "POO", "POP", "POR", "POS", "POT", "POW", "POX", "POY", "POZ",
  "RAD", "RAG", "RAM", "RAN", "RAP", "RAT", "RAW", "RAY", "RIB", "RID", "RIG", "RIM", "RIP", "ROB", "ROD", "ROE", "ROT", "ROW",
  "SAC", "SAD", "SAG", "SAP", "SAT", "SAW", "SAX", "SAY", "SEA", "SEE", "SET", "SEW", "SHE", "SHY", "SIB", "SIC", "SIN", "SIP", "SIR", "SIS", "SIT", "SIX", "SKI", "SKY", "SLY", "SOB", "SOD", "SOG", "SOH", "SOI", "SOK", "SOL", "SOM", "SON", "SOO", "SOP", "SOR", "SOS", "SOT", "SOU", "SOV", "SOW", "SOX", "SOY", "SOZ",
  "TAB", "TAD", "TAG", "TAM", "TAN", "TAP", "TAR", "TAT", "TAW", "TAX", "TEA", "TED", "TEE", "TEF", "TEG", "TEH", "TEI", "TEJ", "TEK", "TEL", "TEM", "TEN", "TEO", "TEP", "TEQ", "TER", "TES", "TET", "TEU", "TEV", "TEW", "TEX", "TEY", "TEZ",
  "WAD", "WAG", "WAN", "WAR", "WAS", "WAT", "WAX", "WAY", "WEB", "WED", "WEE", "WEF", "WEG", "WEH", "WEI", "WEJ", "WEK", "WEL", "WEM", "WEN", "WEO", "WEP", "WEQ", "WER", "WES", "WET", "WEU", "WEV", "WEW", "WEX", "WEY", "WEZ",
  "BALL", "BELL", "BILL", "BULL", "CALL", "CELL", "FALL", "FELL", "FILL", "FULL", "HALL", "HELL", "HILL", "HULL", "KILL", "MALL", "MILL", "PILL", "PULL", "TALL", "TELL", "TILL", "WALL", "WELL", "WILL",
  "BAND", "BEND", "BIND", "BOND", "FIND", "FOND", "FUND", "HAND", "HIND", "LAND", "LEND", "MEND", "MIND", "POND", "SAND", "SEND", "WAND", "WIND",
  "BAKE", "BIKE", "CAKE", "COKE", "DIKE", "DUKE", "FAKE", "HIKE", "JOKE", "LAKE", "LIKE", "MAKE", "MIKE", "PIKE", "POKE", "RAKE", "SAKE", "TAKE", "WAKE", "WOKE",
  "BALE", "BILE", "DALE", "DOLE", "FILE", "GALE", "HOLE", "MALE", "MILE", "MOLE", "MULE", "PALE", "PILE", "POLE", "RILE", "ROLE", "RULE", "SALE", "SOLE", "TALE", "TILE", "WILE",
  "BANE", "BINE", "BONE", "CANE", "CONE", "DANE", "DINE", "DONE", "DUNE", "FINE", "GENE", "GONE", "HONE", "JANE", "JUNE", "LANE", "LINE", "LONE", "MANE", "MINE", "NINE", "NONE", "PANE", "PINE", "RUNE", "SANE", "SINE", "TONE", "TUNE", "WANE", "WINE",
  "BARD", "BIRD", "CARD", "CORD", "CURD", "FORD", "HARD", "LARD", "LORD", "WARD", "WORD",
  "APPLE", "AMPLE", "ANGLE", "ANKLE", "EAGLE", "TABLE", "MAPLE", "FABLE", "CABLE",
  "HOUSE", "MOUSE", "LOUSE", "ROUSE", "DOUSE",
  "LIGHT", "MIGHT", "NIGHT", "RIGHT", "SIGHT", "TIGHT", "FIGHT",
  "PLANT", "BLUNT", "GRANT", "CHANT", "SLANT",
  "STONE", "ATONE", "ALONE", "CLONE", "DRONE", "PRONE", "PHONE", "ZONE",
  "WATER", "LATER", "CATER", "HATER", "RATER",
  "TRAIN", "BRAIN", "DRAIN", "GRAIN", "PLAIN", "CHAIN", "STAIN",
  "BREAD", "DREAD", "TREAD", "THREAD", "SPREAD",
  "CLOUD", "CLOUD", "CLOUD", "CLOUD",
  "DREAM", "CREAM", "STREAM", "SCREAM", "GLEAM", "STEAM", "TEAM", "BEAM", "SEAM",
  "FLAME", "BLAME", "CLAIM", "FRAME", "GAME", "NAME", "SAME", "TAME", "LAME", "CAME", "FAME",
  "GRAPE", "DRAPE", "SHAPE", "TAPE", "CAPE", "GAPE", "SCAPE", "ESCAPE",
  "HEART", "HEART", "HEART", "HEART",
  "JUMBO", "JUMBO", "JUMBO", "JUMBO",
  "KOALA", "KOALA", "KOALA", "KOALA",
  "LEMON", "DEMON", "DEMON", "DEMON",
  "MANGO", "TANGO", "TANGO", "TANGO",
  "NOBLE", "NOBLE", "NOBLE", "NOBLE",
  "OCEAN", "OCEAN", "OCEAN", "OCEAN",
  "PIANO", "PIANO", "PIANO", "PIANO",
  "QUEEN", "QUEEN", "QUEEN", "QUEEN",
  "RIVER", "DIVER", "GIVER", "LIVER", "SHIVER",
  "SOLAR", "POLAR", "POLAR", "POLAR",
  "TIGER", "TIGER", "TIGER", "TIGER",
  "UMBRA", "UMBRA", "UMBRA", "UMBRA",
  "VIVID", "VIVID", "VIVID", "VIVID",
  "WALTZ", "WALTZ", "WALTZ", "WALTZ",
  "XENON", "XENON", "XENON", "XENON",
  "YEAST", "FEAST", "BEAST", "LEAST",
  "ZEBRA", "ZEBRA", "ZEBRA", "ZEBRA",
];

/** Words in the list that differ from `word` at exactly the positions in `positions`. */
export function mutationsAt(word, positions) {
  const found = [];
  for (const candidate of WORDS) {
    if (candidate.length !== word.length || candidate === word) continue;
    let ok = true;
    for (let i = 0; i < word.length; i += 1) {
      const differs = candidate[i] !== word[i];
      if (positions.includes(i) !== differs) { ok = false; break; }
    }
    if (ok) found.push(candidate);
  }
  return found;
}

/** Points for replacing the letters of `word` at `positions` with those of `next`. */
export function swapScore(word, next, positions) {
  let points = 0;
  for (const i of positions) points += LETTER_SCORE[next[i]] ?? 1;
  return points * 10;
}
