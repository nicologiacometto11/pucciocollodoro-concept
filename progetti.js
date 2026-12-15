/* Elenco progetti condiviso da tutti i concept.
   Dati controllati sulle schede di www.pucciocollodoro.it (anno, luogo, tipologia, superficie, foto).
   Campi: t = tipologia del sito (per i filtri), uso = destinazione più precisa, where = zona,
   m = superficie, f = credito foto, mat = materiali citati nella scheda,
   xy = punto sulla mappa schematica del concept Isola (solo se la zona è nota dalla scheda). */
const U='https://www.pucciocollodoro.it/wp-content/uploads/';
const SITE='https://www.pucciocollodoro.it/portfolio-item/';
const PROGETTI=[
 {id:'mati',s:'casa-mati',n:'Casa Matì',c:'Palermo',y:2025,t:'Residenziale',uso:'Residenza',where:'Vicino al Politeama',m:'',f:'Carlo Oriente',mat:'Rovere, marmo, vetro, cementine siciliane, resina',img:'2025/07/23-I-Casa-Matti-I-Palermo-I-2025-I-%C2%A9CarloOriente2025-scaled.jpg',xy:[314,128],
  d:"Un appartamento dei primi anni Trenta nei pressi del Politeama. Eliminati i vecchi controsoffitti, riemergono le falde inclinate del tetto. La scala è rivestita in marmo, con parapetto in vetro, e i primi gradini si fondono in un mobile in rovere per la zona TV."},
 {id:'archi',s:'due-archi-1633',n:'Due Archi',c:'Gela',y:2025,t:'Commerciale',uso:'Pizzeria',where:'Centro storico',m:'',f:'Benedetto Tarantino',mat:'Pietra, marmorino, ceramica smaltata, tessuto',img:'2026/06/TC_2508_%C2%A9-Benedetto-Tarantino.jpg',xy:[362,336],
  d:"Il restyling di una pizzeria con oltre trent'anni di storia, nel centro storico di Gela. Il nome e gli archi restano; sul soffitto, 440 pezzi di stoffa quadrati sostenuti da una rete da pesca invisibile."},
 {id:'crocchia',s:'crocchia',n:'Crocchia',c:'Palermo',y:2025,t:'Commerciale',uso:'Ristorante',where:'',m:'meno di 20 m²',f:'Alberto Mineo',mat:'',img:'2025/11/%40Alberto-Mineo-IMG_1278-48-1.jpg',
  d:"Un locale di meno di 20 m², con cucina a vista in meno di 5 m² e un angolo bar dedicato alla mixology. Il concept è una scatola nella scatola: un sistema di volumi che crea contrasto con luci e colori."},
 {id:'m5',s:'m5-original-luxury-1354',n:'M5 Original Luxury',c:'Palermo',y:2025,t:'Commerciale',uso:'Boutique',where:'',m:'35 m²',f:'Alberto Mineo',mat:'Legno naturale, vetro, gres effetto travertino, metallo dorato',img:'2025/03/%40Alberto-Mineo_IMG_1343-3.jpg',
  d:"Una boutique di borse, gioielli e vini pregiati: la prima al mondo di questo tipo, con una vetrina refrigerante in legno naturale, una teca centrale in vetro e una scala in metallo dorato."},
 {id:'demetra',s:'casa-demetra-1455',n:'Casa Demetra',c:'Palermo',y:2025,t:'Residenziale',uso:'Residenza',where:'',m:'',f:'Benedetto Tarantino',mat:'Legno massello, metallo nero',img:'2025/04/TCN6682_%C2%A9-Benedetto-Tarantino-1.jpg',
  d:"Una casa degli anni Quaranta resa contemporanea. Un ampio open space con libreria sospesa, con fianchi in legno massello e ripiani in metallo verniciato nero."},
 {id:'cortile',s:'cortile-pantelleria',n:'Cortile Pantelleria',c:'Palermo',y:2024,t:'Commerciale',uso:'Ristorante e sala degustazione',where:'La Cala',m:'',f:'Benedetto Tarantino',mat:'Pietra lavica, gres a spina, piastrelle verde petrolio',img:'2025/03/TCN8376_%C2%A9-Benedetto-Tarantino-1.jpg',xy:[452,286],
  d:"Ristorante e sala di degustazione di vini e cocktail, a pochi passi dal porticciolo della Cala. Murature riportate alla luce, pietra lavica, gres a spina bicolore e un bancone in piastrelle verde petrolio."},
 {id:'seta',s:'casa-seta-1249',n:'Casa Seta',c:'Palermo',y:2024,t:'Residenziale',uso:'Residenza',where:'',m:'230 m²',f:'Benedetto Tarantino',mat:'Rovere, legni scuri, marmo nero Marquinia',img:'2024/11/01_TCN7605_%C2%A9-Benedetto-Tarantino.jpg',
  d:"Due appartamenti uniti in un'unica residenza minimale, con un'isola in marmo nero Marquinia, rovere naturale e legni scuri."},
 {id:'toh',s:'talking-of-hair-1514',n:'Talking of Hair',c:'Palermo',y:2024,t:'Commerciale',uso:'Salone',where:'Vicino al Politeama',m:'',f:'Benedetto Tarantino',mat:'Specchio, legno su misura, ferro, pietra spazzolata',img:'2025/06/TCN6867_%C2%A9-Benedetto-Tarantino.jpg',xy:[286,96],
  d:"Un salone a pochi passi dal Politeama, costruito attorno a un grande arco vetrato, con strutture laterali ad arco rivestite da superfici a specchio, arredi in legno su misura e una hair spa al secondo livello."},
 {id:'unf',s:'unforgettable-1219',n:'Unforgettable',c:'Palermo',y:2024,t:'Commerciale',uso:'Negozio',where:'Zona via Libertà',m:'50 m²',f:'Benedetto Tarantino',mat:'Resina',img:'2024/07/D4_2369_%C2%A9-Benedetto-Tarantino.jpg',xy:[281,62],
  d:"Uno spazio dedicato al mondo dei più piccoli: pavimento in resina chiara, una parete in resina tortora che termina in una morbida curva verso la zona cassa e una grande parete in legno per l'esposizione."},
 {id:'floro',s:'casa-floro-1122',n:'Casa Floro',c:'Gela',y:2024,t:'Residenziale',uso:'Residenza',where:'Periferia nord-ovest',m:'160 m²',f:'Benedetto Tarantino',mat:'Rovere, Fenix, gray stone',img:'2024/01/D4_3256_%C2%A9-Benedetto-Tarantino.jpg',
  d:"Una zona giorno ripensata attorno alla doppia esposizione, in un complesso residenziale degli anni Settanta. Parquet in rovere a spina ungherese, un'isola in Fenix antracite e una parete in gray stone e rovere."},
 {id:'ferro',s:'studio-medico-ferro',n:'Studio Medico Ferro',c:'Palermo',y:2023,t:'Sanitario',uso:'Studio medico',where:'Via Libertà',m:'230 m²',f:'Benedetto Tarantino',mat:'Legno laccato, rovere',img:'2023/06/05.1-1.jpg',xy:[272,32],
  d:"Due unità immobiliari accorpate in un unico studio medico a pochi passi dal Politeama, con un grande desk d'accoglienza in legno laccato e una finitura rossa che si ripete in tutto l'ambiente."},
 {id:'capo',s:'dimora-del-capo-1024',n:'Dimora del Capo',c:'Palermo',y:2023,t:'Ricettivo',uso:'Casa vacanze',where:'Nei pressi del Mercato del Capo',m:'35 m²',f:'Benedetto Tarantino',mat:'Rovere naturale, rattan',img:'2023/08/1-scaled.jpg',xy:[232,234],
  d:"Una casa vacanze di circa 35 m² dotata di ogni comfort. Arredi su misura che diventano contenitori, porte scorrevoli che permettono diverse configurazioni dello spazio, rovere naturale e rattan."},
 {id:'levante',s:'casa-levante',n:'Casa Levante',c:'Gela',y:2023,t:'Residenziale',uso:'Residenza',where:'Ultimo piano sul golfo',m:'110 m²',f:'Benedetto Tarantino',mat:'Rovere naturale, Fenix',img:'2023/05/1.jpg',
  d:"Un appartamento all'ultimo piano con vista sul golfo: rovere naturale e inserti laccati arancio pastello, con particolare attenzione alla luce delle ore crepuscolari."},
 {id:'vitina',s:'donna-vitina-cucina-mediterranea',n:'Donna Vitina',c:'Gela',y:2022,t:'Commerciale',uso:'Ristorante',where:'Lungomare Federico II',m:'110 m²',f:'Puccio Collodoro Architetti',mat:'Rovere, travertino, vetro bronzato, finiture dorate',img:'2022/10/04.jpg',xy:[420,450],
  d:"Un ristorante con due grandissime vetrate sul mare di Gela. Rovere, travertino, vetro bronzato e un soffitto in reti metalliche dorate che richiama le reti dei pescatori siciliani."},
 {id:'mura',s:'casa-mura',n:'Casa Mura',c:'Gela',y:2022,t:'Residenziale',uso:'Residenza',where:'Vista sul golfo e sul parco archeologico',m:'160 m²',f:'Nanni Culotta',mat:'Teak, rovere',img:'2022/04/02.jpg',
  d:"Un attico con aperture su tutti e quattro i lati, con vista sul golfo e sul parco archeologico delle Mura Timoleontee. Palette pastello, cucina verde salvia, teak a spina di pesce e una camera dal rosa cipria predominante."},
 {id:'arcipelago',s:'arcipelago',n:'Arcipelago',c:'Carini',y:2022,t:'Commerciale',uso:'Centro commerciale',where:'Carini',m:'7.700 m²',f:'Benedetto Tarantino',mat:'',img:'2022/06/5D4_2744_%C2%A9-Benedetto-Tarantino.jpg',
  d:"Un ex edificio industriale degli anni Settanta riconvertito in polo commerciale, con una facciata in alluminio che richiama i tronchi degli alberi e una grande ledwall."},
 {id:'medici',s:'casa-medici',n:'Casa Medici',c:'Palermo',y:2021,t:'Residenziale',uso:'Residenza',where:'Zona via Libertà',m:'160 m²',f:'Benedetto Tarantino',mat:'Rovere, noce canaletto, Fenix',img:'2021/10/03_%C2%A9-Benedetto-Tarantino-1.jpg',xy:[246,52],
  d:"La casa di una giovane famiglia di medici, a due passi da piazza Politeama: un open space caldo tra parquet in rovere e noce canaletto, con un'isola monolitica in Fenix antracite."},
 {id:'panto',s:'panto-rooftop-boutique-rooms',n:'Pànto',c:'Palermo',y:2021,t:'Ricettivo',uso:'Rooftop boutique rooms',where:'Tra la Vucciria e piazza San Domenico',m:'130 m²',f:'',mat:'Rovere, marmo Billiemi, resina vellutata',img:'2021/03/02-1.jpg',xy:[350,262],
  d:"Tre mini suite a pochi passi dalla Vucciria e da piazza San Domenico, con soppalchi e doppie altezze. Minimalismo mediterraneo d'ispirazione giapponese: rovere naturale, marmo Billiemi e resina vellutata."},
 {id:'melania',s:'melania-caruso-flagship-store',n:'Melania Caruso',c:'Palermo',y:2020,t:'Commerciale',uso:'Flagship store',where:'',m:'210 m²',f:'',mat:'Marmo bianco, resina e tessuto rosa cipria, metallo dorato, parquet',img:'2020/08/01-Copertina--scaled.jpg',
  d:"Il flagship store di Monnalisa. Marmo bianco, resina e tessuto rosa cipria, metallo dorato e parquet; un volume monocromatico rosa si innesta tra i due livelli e contiene la scala e il banco."},
 {id:'torino',s:'gran-cafe-torino',n:'Gran Cafè Torino',c:'Palermo',y:2020,t:'Commerciale',uso:'Caffetteria',where:'Via Roma angolo via Torino',m:'190 m²',f:'Benedetto Tarantino',mat:'Lamiera microforata, mattoni a vista',img:'2020/06/01-SALA_%C2%A9-Benedetto-Tarantino.jpg',xy:[371,470],
  d:"Un locale in un edificio storico dei primi del Novecento, all'angolo tra via Roma e via Torino. Lamiera microforata verde pastello, rosa antico, setti portanti in mattoni e forme morbide che richiamano lo stile Liberty."}
];
// dal più recente; a parità di anno resta l'ordine scritto sopra
PROGETTI.sort((a,b)=>b.y-a.y);
