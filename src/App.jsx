import React, { useState, useEffect } from 'react';

// Dati estratti dal PDF "franceschi alice.pdf"
const dietData = {
  patient: "Franceschi Alice",
  provider: "Dr.ssa Erica Baroncelli",
  breakfast: [
    "125 g di latte parzialmente scremato",
    "125 g di yogurt al naturale",
    "125 g di bevanda vegetale di soia",
    "200 g di bevanda vegetale di mandorla",
    "40g di ricotta",
    "50g di fiocchi di latte",
    "15g di formaggio stagionato",
    "50g di arrosto di tacchino o di prosciutto",
    "40g di salmone affumicato",
    "60g di tonno al naturale",
    "1 uovo medio",
    "30g salume vegetale",
    "40g circa hummus",
    "50g di biscotti",
    "70g di pane",
    "50g di fette biscottate",
    "60g di pane + 1 cucchiaino da tè di marmellata",
    "60g di pane + 1 cucchiaino da tè di crema spalmabile di semi o frutta a guscio o 25-30g di avocado",
    "60g di cereali",
    "40g di cereali + frutta fresca di stagione a piacere (vedi \"frutta\") o spremuta",
    "20g di cereali + frutta fresca di stagione a piacere (vedi \"frutta\") o spremuta + 10g di semi o frutta a guscio",
    "40g di cereali + 10g di frutta a guscio o semi",
    "30g di cereali + 20g di frutta a guscio o semi",
    "Frutta fresca + 20g di frutta a guscio o semi",
    "3 e 1½ formelle Weetabix",
    "brioche del bar circa 50g",
    "torta 50g",
    "pizza 80g",
  ],
  lunchDinner: {
    carbs: [
      { item: "cereali riso, miglio, mais, quinoa, amaranto, sorgo, teff, g. saraceno, canapa, avena, farro, grano, orzo, segale", q: "50g" },
      { item: "pasta, cous-cous, bulgur", q: "50g" },
      { item: "pane", q: "60g" },
      { item: "gallette ai cereali o Wasa", q: "50g" },
      { item: "patate", q: "200g" },
      { item: "gnocchi", q: "130g" },
      { item: "farina di cereali o farina di castagne", q: "50g" },
    ],
    proteins: {
      fish: [
        { item: "calamari, polpo, razza, seppie, merluzzo, gamberi", q: "125g" },
        { item: "cernia, spigola, sogliola, scorfano, rombo, palombo, cernia, aragosta, trota, suro, pagello, tinca", q: "100g" },
        { item: "triglia, orata, sarde, mormora, acciughe", q: "75g" },
        { item: "tonno e salmone al naturale o affumicati, sgombro, carpa", q: "50g" },
        { item: "tonno sott'olio sgocciolato", q: "40g" },
      ],
      legumes: [
        { item: "Piselli, Ceci, Fagioli, Lenticchie", q: "90-105g bolliti, 30-40g secchi crudi" },
        { item: "Piselli surgelati", q: "90g" },
        { item: "Fave", q: "150g bolliti, 40g secche crude, fresche 180g" },
        { item: "Soia", q: "secca cruda 20-25g, cotta 40-50g" },
        { item: "Tofu", q: "60g" },
        { item: "Hamburger o polpette di soia", q: "40-50g" },
        { item: "Farina di ceci", q: "25g" },
      ],
      meat: [
        { item: "Bianca: pollo, tacchino, coniglio (2-3/settimana)", q: "80g" },
        { item: "Rossa: vitello, agnello, maiale, manzo... (1-2/settimana)", q: "80g" },
      ],
      cheese: [
        { item: "Yogurt greco intero", q: "75g" },
        { item: "ricotta di vacca, fiocchi di latte", q: "55g" },
        { item: "mozzarella, cacio ricotta, formaggio cremoso spalmabile", q: "40g" },
        { item: "feta, crescenza, stracchino, fior di latte, caciottina fresca, camembert", q: "30g" },
        { item: "scamorza, robiola, italico, brie, taleggio", q: "25g" },
        { item: "pecorino, parmigiano, caciotta mista, emmenthal", q: "20g" },
      ],
      eggs: [
        { item: "uovo medio (1-2 volte a settimana)", q: "1 uovo" },
      ],
      processedMeat: [
        { item: "fesa di tacchino", q: "70g" },
        { item: "prosciutto cotto", q: "60-70g" },
        { item: "prosciutto crudo", q: "40-50g" },
        { item: "bresaola", q: "50g" },
      ],
    },
    vegetables: {
      title: "GRUPPO VERDURE 150-200g",
      groups: [
        { color: "ROSSO", items: "Barbabietole rosse, Cipolla Rossa, Pomodoro, Peperone rosso, Ravanello" },
        { color: "GIALLO-ARANCIO", items: "Carota, Peperone giallo, Zucca" },
        { color: "BLU-VIOLA", items: "Melanzane, Radicchio viola, Carote viola, Cavolo cappuccio viola, Cavolo rapa viola" },
        { color: "VERDE", items: "Agretti, Asparagi, Bieta, Broccoli, Carciofo, Cavolo broccolo romano, Cavolo cappuccio verde o crauto, Cavolo nero, Cavolo verza, Cavolini di Bruxelles, Cetriolo, Cicoria, Fagiolini, Foglie di rapa, Insalate (riccia, Ice berg, lattuga, valeriana...), Peperoni verdi, Radicchio verde, Rucola, Scarola, Sedano, Spinaci, Zucchina" },
        { color: "BIANCO", items: "Cardi, Cavolfiore bianco, Cavolo rapa bianco, Cipolla bianca, Finocchio, Funghi, Indivia belga, Sedano rapa, Porri" },
      ]
    },
    fats: [
      "3 cucchiai da minestra = 6 cucchiaini da tè = 30g di olio extravergine di oliva/die",
      "N.B.1: 1 cucchiaio da minestra raso = 10g / 1 cucchiaino da tè raso = 5g",
      "N.B.2: 40g olive denocciolate = 40g avocado = 10g burro = 20g pesto = 15g maionese = 10g olio"
    ],
    singleDishes: [
      "1 pizza",
      "pasta ripiena 100g + 10g olio + verdure + frutta fresca - yogurt - 10g cioccolato - 20g biscotti",
      "1 piadina farcita",
      "1 panino tipo hamburger + 1 bibita"
    ],
  },
  snacks: [
    "macedonia di frutta fresca di stagione o frutta fresca (vedi \"FRUTTA\") + 10g di frutta a guscio o di semi",
    "30g tra frutta disidratata e frutta a guscio/semi",
    "frutta a guscio/semi 20g (vedi \"FRUTTA\")",
    "150-200g di carote crude + 10g di frutta a guscio o semi",
    "1 spremuta di arancia (vedi \"FRUTTA\") + 10g di frutta a guscio o semi",
    "1 centrifugato di frutta e verdura + 10g frutta a guscio o semi",
    "1 barretta 100% frutta fresca + 10g di frutta a guscio o semi",
    "1 succo di frutta (200ml)",
    "20-25g di ceci tostati non salati + 10g di frutta a guscio o semi",
    "125g di yogurt al naturale o di latte p.s. o 200g di bevanda vegetale + 10g di frutta a guscio o semi",
    "125g di yogurt... + frutta fresca (vedi \"FRUTTA\")",
    "125g di yogurt... + 10g di cioccolato",
    "125g di yogurt... + 10-15g di cereali",
    "125g di yogurt... + 10-15g di biscotti",
    "125g di yogurt... + 1 weetabix",
    "125g di yogurt... + 5g di farina di cocco + 5g di frutta disidratata",
    "125g di yogurt... + 5g di farina di cocco + 5g di semi o frutta a guscio",
    "125g di yogurt... + 5g di farina di cocco + 5g cioccolato",
    "125g di yogurt... + 10g di frutta disidratata + 5g di semi o frutta a guscio",
    "125g di yogurt... + 1 galletta con il cioccolato o 1 una spalmata di crema di frutta a guscio o di semi",
    "125g di yogurt... + 5-10g di frutta a guscio o semi + 1 cucchiaino da caffè di miele o marmellata (5g)",
    "125g di yogurt... + 20g di marmellata (1 cucchiaino da tè)",
    "frappè: 125g di yogurt al naturale o latte p.s. o 200g di bevanda vegetale + frutta (vedi \"FRUTTA\")",
    "frappè: 200g di yogurt al naturale o latte p.s. o 300g di bevanda vegetale + un cucchiaino di cacao in polvere",
    "una barretta mix di cereali e frutta a guscio o semi 30g",
    "30g di cereali",
    "30g di biscotti",
    "30g di gallette ai cereali",
    "20g di gallette di cereali o 20-30g di pane + 1 cucchiaino (5-10g) di crema di frutta a guscio o di semi o 25-30g di avocado",
    "20g di cioccolato",
    "30g di pane + 1 cucchiaino da tè di olio extravergine di oliva",
    "30g di pane + 1 acciuga sottolio",
    "40g di focaccia",
    "40-50g di pizza margherita",
    "cracker (30g)",
    "taralli (30g)",
    "100g di ricotta di vacca + una spolverata di caffè o 80g di ricotta di vacca + un cucchiaino da caffè di miele o cacao in polvere o 20g di marmellata",
    "60g di ricotta di vacca + 10g di frutta a guscio o semi o relativa crema spalmabile",
    "30-40g di parmigiano",
    "½ pacchettino di cracker (15-20g) o 5-6 foglie di cracker o 20-30g pane o 2 gallette + 20g di parmigiano",
    "30g di gallette o 40g di pane + 10-20g di prosciutto o di bresaola",
    "30g di gallette o 40g di pane + 20-30g di fesa di tacchino arrosto",
    "20g di gallette o 30g di pane + 30g di ricotta o 50g di fiocchi di latte",
    "20g di gallette o 30g di pane + 30g di salmone affumicato",
    "20g di gallette o 30g di pane + 1-2 cucchiaini da the di marmellata",
    "20g di gallette o 30g di pane + 1 cucchiaio di crema di tonno",
    "30g di gallette o 40g di pane + 30g hummus",
    "25-30g di mais da fare a Pop-corn oppure una confezione da 20-25g di Pop-Corn già cotti",
    "25g patatine",
    "una coppetta o un cono gelato da circa 2 gusti (circa 60g) o uno stecco gelato o coppetta del bar",
    "una merendina/torta circa 30-40g",
  ],
  foodLists: {
    fruits: [
      { q: "500g", item: "cocomero" },
      { q: "400g", item: "melone d'inverno" },
      { q: "350g", item: "mele cotogne, mirtilli, pesche, pompelmo" },
      { q: "300g", item: "albicocche, fragole, nespole, prugne gialle, ribes" },
      { q: "250g", item: "arance, lamponi, melone d'estate, more, papaia, pere" },
      { q: "200g", item: "amarene, ananas, ciliegie, clementine, kiwi, mele, prugne rosse, papaya" },
      { q: "150g", item: "fichi, fichi d'india, mandaranci, mango, banane, kaki, melagrane, uva" },
      { q: "60g", item: "castagne fresche, 50g di castagne arrostite, 80g di castagne bollite, 35g di castagne disidratate" },
      { q: "50g", item: "prugne disidr." },
      { q: "40g", item: "datteri disidr., fichi disidr., pesche disidr, uva disidr." },
    { q: "30g", item: "albicocche disidr., cocco" },
    ],
    nutsAndSeeds: [
      { q: "10g", item: "frutta a guscio: anacardi, arachidi, mandorle dolci secche, nocciole secche, noci, pinoli, pistacchi" },
      { q: "10g", item: "semi: zucca, lino, papavero, sesamo, chia, girasole..." },
      { q: "25-30g", item: "avocado" },
    ]
  }
};

// --- PREPARAZIONE DATI PER I MENU ---
// Prepara le opzioni per i menu a tendina di pranzo e cena
const carbsOptions = dietData.lunchDinner.carbs.map(c => `${c.item} (${c.q})`);

const proteinsOptions = Object.values(dietData.lunchDinner.proteins)
  .flat() // Unisce tutte le categorie (pesce, legumi, carne, ecc.)
  .map(p => `${p.item} (${p.q})`);

const vegOptions = [
  ...dietData.lunchDinner.vegetables.groups.map(g => `Verdure ${g.color} (es. ${g.items.split(', ')[0]})`),
  "Verdure miste (150-200g)"
];


// --- Componenti Icona SVG ---

const IconMeal = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 15.5a2.5 2.5 0 01-2.5 2.5h-11a2.5 2.5 0 01-2.5-2.5v-3.38A1.5 1.5 0 015.62 10.5h12.76a1.5 1.5 0 011.12 1.62v3.38zM8.5 10.5V6.25a1.25 1.25 0 112.5 0V10.5m-2.5 0h2.5m2.5 0V6.25a1.25 1.25 0 112.5 0V10.5m-2.5 0h2.5m2.5 0V6.25a1.25 1.25 0 112.5 0V10.5m-2.5 0h2.5" />
  </svg>
);

const IconSnack = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 12.5a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 7.5V3.5m0 0a2 2 0 100-4 2 2 0 000 4z" />
  </svg>
);

const IconFoodList = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
  </svg>
);

const IconChevronDown = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
  </svg>
);

const IconDiary = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18c-2.305 0-4.408.867-6 2.292m0-14.25v14.25" />
  </svg>
);

const IconPlus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

const IconMinus = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 12h-15" />
  </svg>
);

const IconTrash = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12.578 0c-.275.043-.546.09-.812.14a48.097 48.097 0 00-3.478.397m16.866 0L20.5 5.79V4.25a2.25 2.25 0 00-2.25-2.25H5.75A2.25 2.25 0 003.5 4.25v1.54l.722 12.141A2.25 2.25 0 008.084 21.75h7.832a2.25 2.25 0 002.244-2.077L20.5 5.79z" />
  </svg>
);

const IconReset = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
  </svg>
);

// --- NUOVA ICONA ---
const IconCalendar = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

// --- Componenti UI Generici ---

/**
 * Un componente a fisarmonica (accordion) che mostra/nasconde i figli.
 */
const AccordionItem = ({ title, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="mb-2 bg-white rounded-lg shadow-md overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center w-full p-4 font-semibold text-left text-gray-800"
      >
        <span>{title}</span>
        <span className={isOpen ? 'rotate-180' : ''}>
          <IconChevronDown />
        </span>
      </button>
      {isOpen && (
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          {children}
        </div>
      )}
    </div>
  );
};

/**
 * Un componente per renderizzare una lista di stringhe semplici.
 */
const SimpleList = ({ items }) => (
  <ul className="list-disc pl-5 space-y-1 text-gray-700">
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
);

/**
 * Un componente per renderizzare una lista di item con quantità.
 */
const QuantityList = ({ items }) => (
  <ul className="space-y-2 text-gray-700">
    {items.map((item, index) => (
      <li key={index} className="flex">
        <span className="font-bold w-24 flex-shrink-0">{item.q}</span>
        <span>{item.item}</span>
      </li>
    ))}
  </ul>
);

// --- Componenti Schermata ---

/**
 * Schermata per Colazione, Pranzo e Cena.
 */
const MealsScreen = () => (
  <div className="space-y-4">
    <AccordionItem title="Colazione" defaultOpen={true}>
      <p className="text-sm text-gray-600 mb-3">Scegli una delle seguenti opzioni:</p>
      <SimpleList items={dietData.breakfast} />
    </AccordionItem>
    
    <AccordionItem title="Pranzo e Cena" defaultOpen={true}>
      <div className="space-y-4">
        <p className="p-3 bg-blue-100 text-blue-800 rounded-lg text-center font-medium">
          Componi il pasto con: <br />
          1 opzione Carboidrati + 1 opzione Proteine + Verdure + Grassi
        </p>

        <AccordionItem title="Gruppo Carboidrati">
          <QuantityList items={dietData.lunchDinner.carbs} />
        </AccordionItem>

        <AccordionItem title="Gruppo Proteine">
           <p className="text-sm text-gray-600 mb-3">Scegli una delle seguenti opzioni, alternando durante la settimana come indicato.</p>
           <div className="space-y-3">
              <AccordionItem title="Pesce (3-4 volte/settimana)">
                <QuantityList items={dietData.lunchDinner.proteins.fish} />
              </AccordionItem>
              <AccordionItem title="Legumi (3-4 volte/settimana)">
                <QuantityList items={dietData.lunchDinner.proteins.legumes} />
              </AccordionItem>
              <AccordionItem title="Carne (Bianca 2-3/sett, Rossa 1-2/sett)">
                <QuantityList items={dietData.lunchDinner.proteins.meat} />
              </AccordionItem>
              <AccordionItem title="Formaggi (2-3 volte/settimana)">
                <QuantityList items={dietData.lunchDinner.proteins.cheese} />
              </AccordionItem>
              <AccordionItem title="Uova (1-2 volte/settimana)">
                <QuantityList items={dietData.lunchDinner.proteins.eggs} />
              </AccordionItem>
              <AccordionItem title="Carne Trasformata (1-2 volte/settimana)">
                <QuantityList items={dietData.lunchDinner.proteins.processedMeat} />
              </AccordionItem>
           </div>
        </AccordionItem>

        <AccordionItem title="Gruppo Verdure (150-200g)">
          {dietData.lunchDinner.vegetables.groups.map((group, index) => (
            <div key={index} className="mb-2">
              <h4 className={`font-bold text-${group.color.toLowerCase()}-600`}>{group.color}</h4>
              <p className="text-sm text-gray-700">{group.items}</p>
            </div>
          ))}
        </AccordionItem>

        <AccordionItem title="Gruppo Grassi">
          <SimpleList items={dietData.lunchDinner.fats} />
        </AccordionItem>

        <AccordionItem title="Piatti Unici Standard (Alternative)">
          <SimpleList items={dietData.lunchDinner.singleDishes} />
        </AccordionItem>
      </div>
    </AccordionItem>
  </div>
);

/**
 * Schermata per gli Spuntini.
 */
const SnacksScreen = () => (
  <div>
    <h2 className="text-xl font-bold text-gray-800 mb-3">2 Spuntini Giornalieri</h2>
    <p className="text-sm text-gray-600 mb-4">Scegli 2 opzioni dalla lista seguente, da spartire durante la giornata.</p>
    <div className="p-4 bg-white rounded-lg shadow-md">
      <SimpleList items={dietData.snacks} />
    </div>
  </div>
);

/**
 * Schermata per le liste di riferimento (Frutta, Frutta a guscio).
 */
const FoodListsScreen = () => (
  <div className="space-y-4">
    <h2 className="text-xl font-bold text-gray-800 mb-3">Liste Alimenti di Riferimento</h2>
    <AccordionItem title="Frutta Fresca e Disidratata" defaultOpen={true}>
      <p className="text-sm text-gray-600 mb-3">Le seguenti quantità indicano una porzione di frutta.</p>
      <QuantityList items={dietData.foodLists.fruits} />
    </AccordionItem>
    <AccordionItem title="Frutta a Guscio, Semi e Altro" defaultOpen={true}>
       <p className="text-sm text-gray-600 mb-3">Le seguenti quantità indicano una porzione.</p>
      <QuantityList items={dietData.foodLists.nutsAndSeeds} />
    </AccordionItem>
  </div>
);

// --- NUOVI COMPONENTI PER IL DIARIO ---

/**
 * Un form per aggiungere una voce al diario.
 * Mostra un dropdown se 'options' è fornito, altrimenti un input di testo.
 */
const LogEntryForm = ({ mealType, onAddEntry, options }) => {
  const [entry, setEntry] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (entry.trim()) {
      onAddEntry(mealType, entry.trim());
      setEntry(""); // Resetta al placeholder
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-2">
      {(options && options.length > 0) ? (
        <select
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-lg text-sm bg-white"
        >
          <option value="" disabled>Seleziona un'opzione...</option>
          {options.map((item, index) => (
            <option key={index} value={item}>
              {/* Mostra una versione abbreviata se l'item è troppo lungo */}
              {item.length > 50 ? item.substring(0, 50) + "..." : item}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          placeholder="Cosa hai mangiato? (es. Riso + Pollo)"
          className="flex-1 p-2 border border-gray-300 rounded-lg text-sm"
        />
      )}
      <button type="submit" className="px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
        Aggiungi
      </button>
    </form>
  );
};

/**
 * NUOVO: Form per Pranzo e Cena con 3 dropdown
 */
const MealBuilderForm = ({ mealType, onAddEntry }) => {
  const [carb, setCarb] = useState("");
  const [protein, setProtein] = useState("");
  const [veg, setVeg] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (carb && protein && veg) {
      const mealEntry = `${carb} + ${protein} + ${veg}`;
      onAddEntry(mealType, mealEntry);
      // Resetta i campi
      setCarb("");
      setProtein("");
      setVeg("");
    } else {
      // Potremmo mostrare un piccolo avviso, per ora non fa nulla
      console.warn("Per favore, seleziona tutte e tre le opzioni.");
    }
  };

  const SelectMenu = ({ value, onChange, options, placeholder }) => (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-2 border border-gray-300 rounded-lg text-sm bg-white mb-2"
    >
      <option value="" disabled>{placeholder}</option>
      {options.map((item, index) => (
        <option key={index} value={item}>
          {item.length > 50 ? item.substring(0, 50) + "..." : item}
        </option>
      ))}
    </select>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 mb-2">
      <SelectMenu
        value={carb}
        onChange={setCarb}
        options={carbsOptions}
        placeholder="Seleziona Carboidrati..."
      />
      <SelectMenu
        value={protein}
        onChange={setProtein}
        options={proteinsOptions}
        placeholder="Seleziona Proteine..."
      />
      <SelectMenu
        value={veg}
        onChange={setVeg}
        options={vegOptions}
        placeholder="Seleziona Verdure..."
      />
      <button type="submit" className="w-full px-3 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
        Aggiungi Pasto
      </button>
    </form>
  );
};

/**
 * Schermata per il Diario, Tracciamento Acqua e Note.
 */
const DiaryScreen = ({ 
  log, onAddEntry, onRemoveEntry, 
  waterCount, onWaterChange, 
  notes, onNotesChange,
  onSaveDay, onNewDay 
}) => {
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);

  const handleSave = () => {
    onSaveDay();
    setShowSaveConfirm(true);
    setTimeout(() => setShowSaveConfirm(false), 2000); // Nasconde dopo 2 sec
  };

  return (
    <div className="space-y-4">
      
      {/* Tracciamento Acqua */}
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Tracciamento Acqua</h3>
        <div className="flex items-center justify-between">
          <span className="text-gray-700">Bicchieri d'acqua (ca. 200ml)</span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onWaterChange(waterCount > 0 ? waterCount - 1 : 0)}
              className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300 transition-colors"
              aria-label="Rimuovi un bicchiere"
            >
              <IconMinus />
            </button>
            <span className="text-xl font-bold w-10 text-center">{waterCount}</span>
            <button
              onClick={() => onWaterChange(waterCount + 1)}
              className="p-2 bg-blue-500 rounded-full text-white hover:bg-blue-600 transition-colors"
              aria-label="Aggiungi un bicchiere"
            >
              <IconPlus />
            </button>
             <button
              onClick={() => onWaterChange(0)}
              className="p-2 bg-red-100 rounded-full text-red-600 hover:bg-red-200 transition-colors"
              aria-label="Azzera"
            >
              <IconReset />
            </button>
          </div>
        </div>
      </div>

      {/* Diario Alimentare */}
      <AccordionItem title="Diario Alimentare" defaultOpen={true}>
        <div className="space-y-3">
          {/* Colazione */}
          <AccordionItem title="Colazione">
            <LogEntryForm mealType="colazione" onAddEntry={onAddEntry} options={dietData.breakfast} />
            <LoggedItemsList items={log.colazione} mealType="colazione" onRemoveEntry={onRemoveEntry} />
          </AccordionItem>
          
          {/* Pranzo */}
          <AccordionItem title="Pranzo">
            <MealBuilderForm mealType="pranzo" onAddEntry={onAddEntry} />
            <LoggedItemsList items={log.pranzo} mealType="pranzo" onRemoveEntry={onRemoveEntry} />
          </AccordionItem>

          {/* Cena */}
          <AccordionItem title="Cena">
            <MealBuilderForm mealType="cena" onAddEntry={onAddEntry} />
            <LoggedItemsList items={log.cena} mealType="cena" onRemoveEntry={onRemoveEntry} />
          </AccordionItem>

          {/* Spuntino 1 */}
          <AccordionItem title="Spuntino 1">
            <LogEntryForm mealType="spuntino1" onAddEntry={onAddEntry} options={dietData.snacks} />
            <LoggedItemsList items={log.spuntino1} mealType="spuntino1" onRemoveEntry={onRemoveEntry} />
          </AccordionItem>

          {/* Spuntino 2 */}
          <AccordionItem title="Spuntino 2">
            <LogEntryForm mealType="spuntino2" onAddEntry={onAddEntry} options={dietData.snacks} />
            <LoggedItemsList items={log.spuntino2} mealType="spuntino2" onRemoveEntry={onRemoveEntry} />
          </AccordionItem>
        </div>
      </AccordionItem>

      {/* Note Giornaliere */}
      <div className="p-4 bg-white rounded-lg shadow-md">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Note Giornaliere</h3>
        <textarea
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          rows="4"
          placeholder="Come ti senti? Hai fatto attività fisica?..."
          className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Pulsanti di Salvataggio */}
      <div className="p-4 bg-white rounded-lg shadow-md space-y-3">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Azioni Giornaliere</h3>
        <div className="flex gap-3">
          <button
            onClick={handleSave}
            className="flex-1 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
          >
            Salva Giornata
          </button>
          <button
            onClick={onNewDay}
            className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
          >
            Nuovo Giorno (Azzera)
          </button>
        </div>
        {showSaveConfirm && (
          <p className="text-sm text-green-600 text-center font-medium">Giornata salvata nello storico!</p>
        )}
      </div>
    </div>
  );
};

/**
 * Mostra le voci del diario per un pasto.
 */
const LoggedItemsList = ({ items, mealType, onRemoveEntry, isEditing = false }) => {
  if (items.length === 0) {
    return <p className="text-sm text-gray-500 italic">Nessuna voce aggiunta.</p>;
  }
  return (
    <ul className="list-disc pl-5 space-y-1 text-gray-700">
      {items.map((item, index) => (
        <li key={index} className="flex justify-between items-center group">
          <span>{item}</span>
          <button
            onClick={() => onRemoveEntry(mealType, index)}
            className={`p-1 rounded-full text-red-500 ${isEditing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'} hover:bg-red-100 transition-opacity`}
            aria-label="Rimuovi voce"
          >
            <IconTrash />
          </button>
        </li>
      ))}
    </ul>
  );
};

/**
 * NUOVO: Componente per una singola voce dello storico (ORA COMPLETAMENTE MODIFICABILE)
 */
const HistoryEntryItem = ({ entry, onDeleteHistoryEntry, onUpdateHistoryEntry }) => {
  const [isEditing, setIsEditing] = useState(false);
  // Stato locale per tutte le modifiche
  const [editData, setEditData] = useState(entry);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);


  const entryDate = new Date(entry.date);
  // Aggiunge 1 giorno alla data perché new Date() interpreta "YYYY-MM-DD" come UTC a mezzanotte,
  // che può essere il giorno prima nel fuso orario locale.
  entryDate.setDate(entryDate.getDate() + 1);

  const displayDate = entryDate.toLocaleDateString('it-IT', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const DailyLogView = ({ items, title }) => {
    if (!items || items.length === 0) return null;
    return (
      <>
        <h4 className="font-semibold text-gray-700 mt-2">{title}</h4>
        <ul className="list-disc pl-5 space-y-1 text-sm text-gray-600">
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      </>
    );
  };

  // --- Funzioni di modifica locali ---
  const handleEditWater = (newCount) => {
    setEditData(prev => ({ ...prev, waterCount: newCount < 0 ? 0 : newCount }));
  };

  const handleEditAddEntry = (mealType, item) => {
    setEditData(prev => ({
      ...prev,
      log: {
        ...prev.log,
        [mealType]: [...(prev.log[mealType] || []), item] // Aggiunto || [] per sicurezza
      }
    }));
  };

  const handleEditRemoveEntry = (mealType, indexToRemove) => {
    setEditData(prev => ({
      ...prev,
      log: {
        ...prev.log,
        [mealType]: prev.log[mealType].filter((_, index) => index !== indexToRemove)
      }
    }));
  };

  const handleEditNotes = (newNotes) => {
    setEditData(prev => ({ ...prev, notes: newNotes }));
  };
  // ---

  const handleSaveEdit = () => {
    onUpdateHistoryEntry(editData);
    setIsEditing(false);
    setShowSaveConfirm(true);
    setTimeout(() => setShowSaveConfirm(false), 2000);
  };

  const handleCancelEdit = () => {
    setEditData(entry); // Resetta allo stato originale
    setIsEditing(false);
  };

  return (
    <AccordionItem key={entry.date} title={displayDate}>
      <div className="space-y-2">
        {isEditing ? (
          // --- VISTA DI MODIFICA ---
          <div className="space-y-4">
            {/* Modifica Acqua */}
            <div className="p-3 bg-gray-100 rounded-lg">
              <h3 className="text-md font-semibold text-gray-800 mb-2">Modifica Acqua</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleEditWater(editData.waterCount - 1)}
                  className="p-2 bg-gray-200 rounded-full text-gray-700 hover:bg-gray-300"
                >
                  <IconMinus />
                </button>
                <input
                  type="number"
                  value={editData.waterCount}
                  onChange={(e) => handleEditWater(parseInt(e.target.value) || 0)}
                  className="w-16 text-center p-1 border rounded"
                />
                <button
                  onClick={() => handleEditWater(editData.waterCount + 1)}
                  className="p-2 bg-blue-500 rounded-full text-white hover:bg-blue-600"
                >
                  <IconPlus />
                </button>
              </div>
            </div>

            {/* Modifica Pasti */}
            <div className="p-3 bg-gray-100 rounded-lg space-y-3">
              <h3 className="text-md font-semibold text-gray-800 mb-2">Modifica Pasti</h3>
              <AccordionItem title="Colazione">
                <LogEntryForm mealType="colazione" onAddEntry={handleEditAddEntry} options={dietData.breakfast} />
                <LoggedItemsList items={editData.log.colazione} mealType="colazione" onRemoveEntry={handleEditRemoveEntry} isEditing={true} />
              </AccordionItem>
              <AccordionItem title="Pranzo">
                <MealBuilderForm mealType="pranzo" onAddEntry={handleEditAddEntry} />
                <LoggedItemsList items={editData.log.pranzo} mealType="pranzo" onRemoveEntry={handleEditRemoveEntry} isEditing={true} />
              </AccordionItem>
              <AccordionItem title="Cena">
                <MealBuilderForm mealType="cena" onAddEntry={handleEditAddEntry} />
                <LoggedItemsList items={editData.log.cena} mealType="cena" onRemoveEntry={handleEditRemoveEntry} isEditing={true} />
              </AccordionItem>
              <AccordionItem title="Spuntino 1">
                <LogEntryForm mealType="spuntino1" onAddEntry={handleEditAddEntry} options={dietData.snacks} />
                <LoggedItemsList items={editData.log.spuntino1} mealType="spuntino1" onRemoveEntry={handleEditRemoveEntry} isEditing={true} />
              </AccordionItem>
              <AccordionItem title="Spuntino 2">
                <LogEntryForm mealType="spuntino2" onAddEntry={handleEditAddEntry} options={dietData.snacks} />
                <LoggedItemsList items={editData.log.spuntino2} mealType="spuntino2" onRemoveEntry={handleEditRemoveEntry} isEditing={true} />
              </AccordionItem>
            </div>

            {/* Modifica Note */}
            <div className="p-3 bg-gray-100 rounded-lg">
              <h3 className="text-md font-semibold text-gray-800 mb-2">Modifica Note</h3>
              <textarea
                value={editData.notes}
                onChange={(e) => handleEditNotes(e.target.value)}
                rows="4"
                className="w-full p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            {/* Pulsanti Salva/Annulla */}
            <div className="flex gap-2 mt-4">
              <button
                onClick={handleSaveEdit}
                className="px-3 py-1 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600"
              >
                Salva Modifiche
              </button>
              <button
                onClick={handleCancelEdit}
                className="px-3 py-1 bg-gray-300 text-gray-800 rounded-lg text-sm font-medium hover:bg-gray-400"
              >
                Annulla
              </button>
            </div>
          </div>
        ) : (
          // --- VISTA DI LETTURA ---
          <div>
            <p className="font-semibold"><strong>Bicchieri d'acqua:</strong> {entry.waterCount}</p>

            <DailyLogView items={entry.log.colazione} title="Colazione" />
            <DailyLogView items={entry.log.pranzo} title="Pranzo" />
            <DailyLogView items={entry.log.cena} title="Cena" />
            <DailyLogView items={entry.log.spuntino1} title="Spuntino 1" />
            <DailyLogView items={entry.log.spuntino2} title="Spuntino 2" />

            <h4 className="font-semibold text-gray-700 mt-2">Note:</h4>
            <p className="text-sm text-gray-600 whitespace-pre-wrap">
              {entry.notes || <span className="italic">Nessuna nota.</span>}
            </p>
            
            {showSaveConfirm && (
              <p className="text-sm text-green-600 text-center font-medium mt-2">Modifiche salvate!</p>
            )}

            <button
              onClick={() => setIsEditing(true)}
              className="mt-3 text-sm text-blue-500 hover:text-blue-700"
            >
              Modifica Giornata
            </button>

            <hr className="my-3" />

            <button
              onClick={() => onDeleteHistoryEntry(entry.date)}
              className="text-sm text-red-500 hover:text-red-700"
            >
              Elimina questa giornata
            </button>
          </div>
        )}
      </div>
    </AccordionItem>
  );
};

/**
 * NUOVO: Schermata per lo Storico
 */
const HistoryScreen = ({ logHistory, onDeleteHistoryEntry, onUpdateHistoryEntry }) => {
  if (logHistory.length === 0) {
    return (
      <div className="text-center text-gray-500 p-8">
        <IconCalendar className="h-12 w-12 mx-auto mb-3" />
        <h2 className="text-xl font-semibold mb-2">Nessuno storico trovato</h2>
        <p>Completa il tuo diario giornaliero e clicca "Salva Giornata" per vederlo apparire qui.</p>
      </div>
    );
  }

  // Rimuovo DailyLogView da qui perché è stato spostato in HistoryEntryItem
  // const DailyLogView = ({ items, title }) => { ... };

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800 mb-3">Storico Giornaliero</h2>
      {logHistory.map((entry) => (
        <HistoryEntryItem
          key={entry.date}
          entry={entry}
          onDeleteHistoryEntry={onDeleteHistoryEntry}
          onUpdateHistoryEntry={onUpdateHistoryEntry}
        />
      ))}
    </div>
  );
};


// --- Componente Principale App ---

// Hook personalizzato per salvare lo stato in localStorage
const usePersistentState = (key, defaultValue) => {
  const [state, setState] = useState(() => {
    const storedValue = localStorage.getItem(key);
    try {
      return storedValue ? JSON.parse(storedValue) : defaultValue;
    } catch (error) {
      console.error("Errore nel parsing del localStorage:", error);
      return defaultValue;
    }
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(state));
  }, [key, state]);

  return [state, setState];
};

// Funzione per gestire le notifiche
const useDailyNotification = () => {
  useEffect(() => {
    // Chiede il permesso al primo caricamento
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  useEffect(() => {
    // Controlla se mostrare la notifica all'apertura dell'app
    if (Notification.permission === 'granted') {
      const today = new Date().toISOString().split('T')[0];
      const lastNotificationDate = localStorage.getItem('lastNotificationDate');

      if (lastNotificationDate !== today) {
        // Mostra la notifica
        new Notification('Diario Alimentare', {
          body: 'Ricorda di compilare il tuo diario per oggi!',
          icon: '/favicon.ico' // Opzionale: aggiungi un'icona
        });
        // Aggiorna la data dell'ultima notifica
        localStorage.setItem('lastNotificationDate', today);
      }
    }
  }, []); // Esegui solo al caricamento dell'app
};

export default function App() {
  const [activeTab, setActiveTab] = useState('diario'); // 'diario', 'meals', 'snacks', 'foods', 'history'
  
  // Attiva l'hook delle notifiche
  useDailyNotification();

  // Usa lo state persistente (chiave v3 per i nuovi spuntini)
  const defaultLog = { colazione: [], pranzo: [], cena: [], spuntino1: [], spuntino2: [] };
  const [log, setLog] = usePersistentState('dietLog_v3', defaultLog);
  const [waterCount, setWaterCount] = usePersistentState('waterCount_v3', 0);
  const [notes, setNotes] = usePersistentState('dietNotes_v3', "");
  const [logHistory, setLogHistory] = usePersistentState('dietLogHistory_v3', []); // NUOVO

  // Funzioni per aggiornare lo stato
  const handleAddEntry = (mealType, entry) => {
    setLog(prevLog => ({
      ...prevLog,
      [mealType]: [...prevLog[mealType], entry]
    }));
  };

  const handleRemoveEntry = (mealType, indexToRemove) => {
    setLog(prevLog => ({
      ...prevLog,
      [mealType]: prevLog[mealType].filter((_, index) => index !== indexToRemove)
    }));
  };

  // NUOVE FUNZIONI PER LO STORICO
  const handleSaveDay = () => {
    const today = new Date().toISOString().split('T')[0]; // Salva come YYYY-MM-DD
    const newEntry = { date: today, log, notes, waterCount };

    setLogHistory(prevHistory => {
      const existingIndex = prevHistory.findIndex(entry => entry.date === today);
      if (existingIndex > -1) {
        // Aggiorna la voce esistente
        const updatedHistory = [...prevHistory];
        updatedHistory[existingIndex] = newEntry;
        return updatedHistory;
      } else {
        // Aggiunge una nuova voce (in cima)
        return [newEntry, ...prevHistory];
      }
    });
  };

  const handleNewDay = () => {
    handleSaveDay(); // Salva prima di azzerare
    setLog(defaultLog);
    setWaterCount(0);
    setNotes("");
  };

  const handleDeleteHistoryEntry = (dateToDelete) => {
    setLogHistory(prevHistory => prevHistory.filter(entry => entry.date !== dateToDelete));
  };

  // FUNZIONE AGGIORNATA PER MODIFICARE L'INTERA VOCE
  const handleUpdateHistoryEntry = (updatedEntry) => {
    setLogHistory(prevHistory =>
      prevHistory.map(entry =>
        entry.date === updatedEntry.date ? updatedEntry : entry
      )
    );
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'diario':
        return <DiaryScreen 
                  log={log} 
                  onAddEntry={handleAddEntry} 
                  onRemoveEntry={handleRemoveEntry}
                  waterCount={waterCount}
                  onWaterChange={setWaterCount}
                  notes={notes}
                  onNotesChange={setNotes}
                  onSaveDay={handleSaveDay}
                  onNewDay={handleNewDay}
                />;
      case 'meals':
        return <MealsScreen />;
      case 'snacks':
        return <SnacksScreen />;
      case 'foods':
        return <FoodListsScreen />;
      case 'history': // NUOVO
        return <HistoryScreen 
                  logHistory={logHistory} 
                  onDeleteHistoryEntry={handleDeleteHistoryEntry} 
                  onUpdateHistoryEntry={handleUpdateHistoryEntry}
                />;
      default:
        return <DiaryScreen 
                  log={log} 
                  onAddEntry={handleAddEntry} 
                  onRemoveEntry={handleRemoveEntry}
                  waterCount={waterCount}
                  onWaterChange={setWaterCount}
                  notes={notes}
                  onNotesChange={setNotes}
                  onSaveDay={handleSaveDay}
                  onNewDay={handleNewDay}
                />;
    }
  };

  const TabButton = ({ tabId, label, icon }) => {
    const isActive = activeTab === tabId;
    return (
      <button
        onClick={() => setActiveTab(tabId)}
        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 ${isActive ? 'text-blue-600' : 'text-gray-500'}`}
      >
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </button>
    );
  };

  return (
    // Contenitore esterno che simula un telefono
    <div className="w-full max-w-md mx-auto mt-10 mb-10 bg-gray-100 rounded-2xl shadow-xl overflow-hidden h-[850px] flex flex-col font-sans">
      
      {/* Header dell'App */}
      <header className="bg-blue-600 text-white p-4 rounded-t-2xl shadow-lg">
        <h1 className="text-2xl font-bold text-center">{dietData.patient}</h1>
        <p className="text-sm text-center text-blue-100">Piano di {dietData.provider}</p>
      </header>

      {/* Contenuto scrollabile */}
      <main className="flex-1 overflow-y-auto p-4 bg-gray-100">
        {renderTabContent()}
      </main>

      {/* Barra di Navigazione Inferiore (Tab Bar) */}
      <nav className="border-t border-gray-200 bg-white rounded-b-2xl shadow-inner">
        <div className="flex justify-around">
          <TabButton
            tabId="diario"
            label="Diario"
            icon={<IconDiary />}
          />
          <TabButton
            tabId="meals"
            label="Pasti"
            icon={<IconMeal />}
          />
          <TabButton
            tabId="snacks"
            label="Spuntini"
            icon={<IconSnack />}
          />
          <TabButton
            tabId="foods"
            label="Alimenti"
            icon={<IconFoodList />}
          />
          <TabButton
            tabId="history"
            label="Storico"
            icon={<IconCalendar />}
          />
        </div>
      </nav>
    </div>
  );
}