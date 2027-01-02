/* INGLESE: la versione inglese di tutto il sito. Si apre con ?lang=en.
   Per aggiungere un testo si scrive qui: "frase italiana":"English sentence". Se una frase non c'è, resta in italiano.
   Progetto nuovo: la descrizione va in PROGETTI_EN e le note sui materiali in USO_EN, con lo stesso id di progetti.js. */
const EN=new URLSearchParams(location.search).get('lang')==='en';

const TESTI_EN={
 // menu, tasti e apertura
 "Progetti":"Projects","Contatti":"Contact","Apri il menu":"Open the menu","Chiudi il menu":"Close the menu","Avvia il video":"Play the video","Chiudi":"Close",
 "Video degli interni progettati dallo studio: Casa Matì a Palermo e altri lavori":"Video of interiors designed by the studio: Casa Matì in Palermo and other projects",
 "Architetti a Palermo e Gela. Progettiamo case, locali e negozi che hanno un carattere tutto loro.":"Architects in Palermo and Gela. We design homes, restaurants and shops with a character all their own.",
 // progetti
 "Progetti precedenti":"Previous projects","Progetti successivi":"Next projects","Filtra per tipologia":"Filter by type","Filtra per materiale":"Filter by material","Lavori in corso":"In progress",
 "Tutti":"All","Residenziale":"Residential","Commerciale":"Commercial","Sanitario":"Healthcare","Ricettivo":"Hospitality",
 "Materiale":"Material","Legno":"Wood","Marmo":"Marble","Pietra":"Stone","Resina":"Resin","Ceramica":"Ceramic","Metallo":"Metal",
 "Luogo":"Location","Tipologia":"Type","Superficie":"Floor area","← Precedente":"← Previous","Successivo →":"Next →","meno di 20 m²":"under 20 m²","7.700 m²":"7,700 m²",
 // studio
 "È uno studio di progettazione architettonica e comunicazione, con base a Palermo e Gela, che nasce dalla volontà dei due partner, Gianluca Puccio e Andrea Collodoro, di creare un luogo di ricerca e sperimentazione verso nuovi linguaggi espressivi applicati all'architettura e al design.":"An architecture and communication studio based in Palermo and Gela, born from the desire of its two partners, Gianluca Puccio and Andrea Collodoro, to create a place for research and experimentation into new expressive languages applied to architecture and design.",
 "I due partner dello studio, Gianluca Puccio e Andrea Collodoro, accanto a una scala in metallo rosso":"The studio's two partners, Gianluca Puccio and Andrea Collodoro, beside a red metal staircase",
 "Il lavoro costante a contatto con diverse realtà consente uno sviluppo teorico, estetico e tecnologico capace di elaborare e realizzare prodotti a qualsiasi scala progettuale.":"Working constantly with different kinds of clients and contexts drives a theoretical, aesthetic and technological growth that lets us develop and build at any scale of design.",
 "Il monitoraggio costante del processo produttivo, con particolare attenzione alla scelta dei materiali e alla cura dei dettagli, è uno dei principi fondanti dello Studio, che insieme al continuo dialogo con il cliente consente di ottenere un progetto identitario e sartoriale.":"Closely following every stage of production, with particular attention to the choice of materials and the care of details, is one of the Studio's founding principles. Together with an ongoing dialogue with the client, it leads to a tailor-made project with its own identity.",
 "Lo Studio si occupa di progettazione architettonica in larga e piccola scala, dallo studio del paesaggio all'interior design, alla comunicazione visiva.":"The Studio works on architecture at large and small scale, from landscape to interior design and visual communication.",
 "Socio fondatore":"Founding partner","Architetto":"Architect",
 // discipline
 "Dalla piccola alla grande scala.":"From small to large scale.","Architettura":"Architecture","Interni":"Interiors","Paesaggio":"Landscape","Comunicazione":"Communication",
 "Progettazione architettonica in larga e piccola scala.":"Architectural design at large and small scale.",
 "Case, locali, negozi e strutture ricettive, con arredi su misura.":"Homes, restaurants, shops and hospitality, with custom-made furniture.",
 "Lo studio del paesaggio come parte del progetto.":"Landscape as part of the project.",
 "La comunicazione visiva, accanto al progetto.":"Visual communication, alongside the project.",
 "Casa Patio, Palermo: scala in legno e vetro che sale lungo una parete in gres":"Casa Patio, Palermo: a wood and glass staircase rising along a stoneware wall",
 "Casa Matì, Palermo: zona pranzo con boiserie in rovere e cementine":"Casa Matì, Palermo: dining area with oak panelling and cement tiles",
 "Pànto, Palermo: terrazza con piante affacciata sui tetti della città":"Pànto, Palermo: a planted terrace overlooking the city's rooftops",
 "Crocchia, Palermo: insegna al neon e bancone con il marchio":"Crocchia, Palermo: neon sign and counter with the logo",
 // press
 "Premi e riconoscimenti":"Awards","Pubblicazioni":"Publications","Pubblicazioni precedenti":"Previous publications","Pubblicazioni successive":"Next publications",
 "Cerchiamo persone curiose. Invia un unico PDF (max 5 MB) con cover letter, CV e alcuni esempi dei tuoi lavori a":"We are looking for curious people. Send a single PDF (max 5 MB) with a cover letter, your CV and some examples of your work to",
 // contatti
 "Parliamo del":"Let's talk about","tuo progetto":"your project",
 "Nome e cognome":"Full name","Che tipo di progetto?":"What kind of project?","Casa":"Home","Ristorante o bar":"Restaurant or bar","Negozio":"Shop","Struttura ricettiva":"Hotel or guest house","Altro":"Other",
 "Raccontaci qualcosa":"Tell us about it","Dove si trova, quanti metri quadri, cosa vorresti cambiare":"Where it is, how many square metres, what you would like to change",
 "Ho letto la":"I have read the","Invia richiesta":"Send request",
 "Compila nome, email e la casella della privacy per inviare.":"Fill in your name, email and the privacy box to send.","Invio in corso…":"Sending…",
 "Grazie, la richiesta è partita. Ti rispondiamo per email.":"Thank you, your request has been sent. We will reply by email.",
 "L'invio non è riuscito.":"Your request could not be sent.","Mandala per email":"Send it by email",": il testo è già pronto.":": the text is ready.",
 "follower":"followers",
 // pagina Lavori in corso
 "Lavori in corso — Puccio Collodoro Architetti":"In progress — Puccio Collodoro Architetti","← Tutti i progetti":"← All projects","Immagine precedente":"Previous image","Immagine successiva":"Next image",
 "Ville":"Villas","La facciata sulla strada":"The street façade","Il portico e la piscina":"The porch and the pool","Il soggiorno a doppia altezza":"The double-height living room",
 "La villa vista dal giardino":"The villa seen from the garden","Il salotto all'aperto e la piscina":"The outdoor lounge and the pool","Le vetrate sulla terrazza":"The windows onto the terrace",
 "La scala nel soggiorno":"The staircase in the living room","La parete del camino":"The fireplace wall","La cucina all'aperto":"The outdoor kitchen",
 "Città":"City","Nome del progetto":"Project name","Didascalia della prima immagine":"Caption of the first image","Didascalia della seconda immagine":"Caption of the second image",
 "I progetti a cui lo studio Puccio Collodoro Architetti sta lavorando.":"The projects Puccio Collodoro Architetti is working on.",
 // pagina non trovata
 "Pagina non trovata — Puccio Collodoro Architetti":"Page not found — Puccio Collodoro Architetti","Questa stanza non c'è.":"This room doesn't exist.",
 "La pagina che cerchi è stata spostata, oppure l'indirizzo è sbagliato.":"The page you are looking for has moved, or the address is wrong.","Torna all'ingresso":"Back home",
 // privacy
 "Come lo studio Puccio Collodoro Architetti tratta i dati di chi visita il sito o scrive allo studio.":"How Puccio Collodoro Architetti handles the data of people who visit the site or write to the studio.",
 "← Torna":"← Back","al sito":"to the site",
 "Usiamo i tuoi dati solo per risponderti e per lavorare al tuo progetto. Niente pubblicità, niente statistiche, niente cookie.":"We use your data only to reply to you and to work on your project. No advertising, no analytics, no cookies.",
 "Chi tratta i dati":"Who handles your data",
 "Il titolare del trattamento è lo studio professionale Puccio Collodoro Architetti, via XII Gennaio 18, 90141 Palermo,":"The data controller is the professional practice Puccio Collodoro Architetti, via XII Gennaio 18, 90141 Palermo, Italy,",
 "Il responsabile della protezione dei dati è l'avv. Francesco La Rosa, corso Vittorio Emanuele 242 scala B, 93012 Gela (CL), PEC":"The data protection officer is Francesco La Rosa, lawyer, corso Vittorio Emanuele 242 scala B, 93012 Gela (CL), Italy, certified email",
 "Questa informativa è resa ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR) e riguarda solo questo sito.":"This notice is given under Article 13 of Regulation (EU) 2016/679 (GDPR) and covers this website only.",
 "Se ci scrivi dal modulo":"If you write to us through the form",
 "Riceviamo il nome, l'email, il tipo di progetto e il messaggio che scrivi. Nome ed email servono per risponderti: senza, il modulo non parte. Nel messaggio non inserire dati delicati, per esempio sulla salute.":"We receive your name, email, type of project and the message you write. We need your name and email to reply: without them the form cannot be sent. Please do not include sensitive data in the message, for example about your health.",
 "Li usiamo per rispondere alla tua richiesta e preparare un eventuale incarico. La base giuridica è l'art. 6, par. 1, lett. b) del GDPR: dare seguito a una richiesta fatta da te.":"We use them to answer your request and to prepare a possible assignment. The legal basis is Article 6(1)(b) of the GDPR: acting on a request you have made.",
 "Il modulo passa da FormSubmit, un servizio esterno di Devro Labs che trasforma la richiesta in un'email per lo studio (":"The form goes through FormSubmit, an external service by Devro Labs that turns your request into an email to the studio (",
 "la sua informativa":"its privacy notice",
 "). Se preferisci non usarlo, scrivici direttamente a":"). If you prefer not to use it, write to us directly at","o chiamaci.":"or call us.",
 "Se ci mandi il tuo CV":"If you send us your CV",
 "I dati che invii a":"The data you send to",
 "servono solo a valutare la tua candidatura. Anche qui la base giuridica è l'art. 6, par. 1, lett. b) del GDPR.":"are used only to assess your application. Here too the legal basis is Article 6(1)(b) of the GDPR.",
 "Se visiti il sito":"If you visit the site",
 "Il sito non usa cookie, né strumenti di statistica o di pubblicità. Per questo non trovi nessun banner.":"The site uses no cookies and no analytics or advertising tools. That is why there is no banner.",
 "Le pagine sono ospitate su GitHub Pages, di GitHub Inc. (Stati Uniti), che registra l'indirizzo IP di chi le visita per motivi di sicurezza (":"The pages are hosted on GitHub Pages, by GitHub Inc. (United States), which logs visitors' IP addresses for security reasons (",
 "). La base giuridica è il legittimo interesse ad avere un sito sicuro e funzionante, art. 6, par. 1, lett. f) del GDPR.":"). The legal basis is the legitimate interest in having a secure, working website, Article 6(1)(f) of the GDPR.",
 "I link a social, mappe e riviste portano su altri siti, che hanno regole proprie. Finché non li apri, non ricevono nulla da qui.":"Links to social networks, maps and magazines lead to other sites, which have their own rules. Until you open them, they receive nothing from here.",
 "Chi li vede e dove vanno":"Who sees your data and where it goes",
 "Vedono i tuoi dati le persone dello studio e i fornitori che usiamo: FormSubmit per il modulo, GitHub per ospitare il sito, il servizio di posta per le email. Alcuni possono trattarli fuori dall'Unione europea. Non li vendiamo e non li diamo ad altri, salvo obblighi di legge.":"Your data is seen by the people in the studio and by the providers we use: FormSubmit for the form, GitHub to host the site, the mail service for emails. Some of them may process it outside the European Union. We do not sell it or give it to anyone else, unless the law requires it.",
 "Non prendiamo decisioni automatizzate e non facciamo profilazione.":"We make no automated decisions and do no profiling.",
 "Per quanto li teniamo":"How long we keep it",
 "Le richieste: per il tempo che serve a rispondere e a seguirle.":"Requests: for as long as it takes to answer and follow them up.",
 "Se nasce un incarico: per la sua durata e per altri 10 anni.":"If it leads to an assignment: for its duration and a further 10 years.",
 "Le candidature: per il tempo che serve a valutarle.":"Applications: for as long as it takes to assess them.",
 "I tuoi diritti":"Your rights",
 "Puoi chiederci in ogni momento di vedere i tuoi dati, correggerli, cancellarli, limitarne l'uso o riceverli in un formato leggibile da altri programmi. Puoi anche opporti al trattamento basato sul legittimo interesse (artt. 15-21 del GDPR).":"You can ask us at any time to see your data, correct it, delete it, restrict its use or receive it in a format other programs can read. You can also object to processing based on legitimate interest (Articles 15-21 of the GDPR).",
 "Basta scrivere a":"Just write to",
 ". Se pensi che qualcosa non vada, puoi fare reclamo al":". If you think something is wrong, you can complain to the",
 "Garante per la protezione dei dati personali":"Italian Data Protection Authority",
 "Ultimo aggiornamento: 29 dicembre 2026":"Last updated: 29 December 2026. If the two versions differ, the Italian one applies."
};

// frasi che contengono un nome o un numero
const FORME_EN=[
 [/^(.+) · (.+)$/,(a,b)=>`${dillo(a)} · ${dillo(b)}`],
 [/^(\d+),(\d+k\+)$/,(a,b)=>`${a}.${b}`], // follower: in inglese la virgola diventa punto
 [/^Vincitore con (.+)$/,x=>`Winner with ${x}`],
 [/^Materiale: (.+)$/,m=>`Material: ${dillo(m)}`],
 [/^(.+)\. Materiale in evidenza: (.+)$/,(a,m)=>`${a}. Featured material: ${dillo(m[0].toUpperCase()+m.slice(1)).toLowerCase()}`],
 [/^Foto (\d+)$/,n=>`Photo ${n}`],
 [/^(.+), foto (\d+) di (\d+)$/,(a,n,t)=>`${a}, photo ${n} of ${t}`],
 [/^Immagini di (.+)$/,x=>`Images of ${dillo(x)}`],
 [/^(.+), immagine (\d+)$/,(a,n)=>`${dillo(a)}, image ${n}`]
];

const PROGETTI_EN={
 mati:"An early 1930s apartment near the Politeama theatre. With the old false ceilings removed, the sloping planes of the roof come back into view. The staircase is clad in marble, with a glass parapet, and its first steps merge into an oak unit for the TV area.",
 archi:"The restyling of a pizzeria with over thirty years of history, in the old town of Gela. The name and the arches remain; on the ceiling, 440 squares of fabric are held up by an invisible fishing net.",
 crocchia:"A venue of under 20 m², with an open kitchen in less than 5 m² and a bar corner devoted to mixology. The concept is a box within a box: a system of volumes that creates contrast through light and colour.",
 m5:"A boutique for bags, jewellery and fine wines: the first of its kind in the world, with a refrigerated display cabinet in natural wood, a central glass case and a staircase in golden metal.",
 demetra:"A 1940s home made contemporary. A large open space with a suspended bookcase, with solid wood sides and black painted metal shelves.",
 cortile:"A restaurant and tasting room for wines and cocktails, a few steps from the small harbour of La Cala. Original masonry brought back to light, lava stone, two-tone herringbone stoneware and a counter in petrol green tiles.",
 seta:"Two apartments joined into a single minimalist home, with an island in black Marquinia marble, natural oak and dark woods.",
 toh:"A hair salon a few steps from the Politeama theatre, built around a large glazed arch, with arched side structures clad in mirrored surfaces, custom-made wooden furniture and a hair spa on the second level.",
 unf:"A space devoted to the world of little ones: a pale resin floor, a dove-grey resin wall that ends in a soft curve towards the till, and a large wooden wall for display.",
 floro:"A living area rethought around its double exposure, in a 1970s residential complex. Oak parquet in Hungarian herringbone, an island in anthracite Fenix and a wall in gray stone and oak.",
 patio:"A small building of several apartments becomes a single home on two levels, with a double-height space and a winter garden in place of the old shared staircase. The new staircase is in steel and wood, with a glass parapet; a second one, an iron spiral, leads to the terrace.",
 zummo:"The bakery doubles in size by joining the premises next door: a continuous path from the counter to the displays, with the workshop always in view. Marmorino walls, wooden displays and neutral-toned Norr cladding.",
 ciccio:"A corner venue with large windows, designed as a stage: the spotlights are on the counter in chromed corrugated sheet metal. In the dining room, a wrought-iron installation creates an oasis immersed in greenery.",
 smorta:"A tattoo studio in an old ground-floor cellar. The entrance is light, with a wall of limestone blocks hand-chiselled by the client; the waiting, drawing and tattoo rooms turn to black, marked by cuts of light.",
 ferro:"Two units joined into a single medical practice a few steps from the Politeama theatre, with a large reception desk in lacquered wood and a red finish repeated throughout.",
 capo:"A holiday home of about 35 m² with every comfort. Custom-made furniture that doubles as storage, sliding doors that allow different layouts of the space, natural oak and rattan.",
 levante:"A top-floor apartment overlooking the gulf: natural oak and pastel orange lacquered inserts, with particular attention to the light of the twilight hours.",
 vitina:"A restaurant with two enormous windows onto the sea of Gela. Oak, travertine, bronzed glass and a ceiling of golden metal mesh that recalls the nets of Sicilian fishermen.",
 mura:"A penthouse open on all four sides, with views over the gulf and the archaeological park of the Timoleontean Walls. A pastel palette, a sage green kitchen, herringbone teak and a bedroom where powder pink prevails.",
 arcipelago:"A former 1970s industrial building converted into a retail centre, with an aluminium façade that recalls tree trunks and a large LED wall.",
 another:"An old workshop in the historic centre becomes a 30 m² fast-food restaurant. A yellow resin box is crossed by a tunnel of ever smaller black metal arches, playing on Borromini's forced perspective.",
 guaca:"A 30 m² Mexican takeaway that recalls the courtyard of a village. A sharp cut of colour separates the resin till area from the sales area in yellow and white tiles; on one wall, a large mural by local street artists.",
 medici:"The home of a young family of doctors, a short walk from piazza Politeama: a warm open space between oak parquet and canaletto walnut, with a monolithic island in anthracite Fenix.",
 panto:"Three mini suites a few steps from the Vucciria market and piazza San Domenico, with mezzanines and double-height spaces. Mediterranean minimalism with a Japanese inspiration: natural oak, Billiemi marble and velvety resin.",
 melania:"The Monnalisa flagship store. White marble, powder pink resin and fabric, golden metal and parquet; a monochrome pink volume slots between the two levels and holds the staircase and the counter.",
 torino:"A café in a historic early twentieth-century building, on the corner of via Roma and via Torino. Pastel green perforated sheet metal, antique pink, load-bearing brick walls and soft shapes that recall the Liberty style.",
 seaview:"Three mini apartments overlooking the gulf, in the former Hotel Ponte. Custom-made oak furniture with anthracite inserts and pastel wall units, in a different shade for each apartment; in the largest, a wall of wooden slats screens the sleeping area.",
 erasmus:"A top-floor restaurant between large windows over the city, with travel as its guiding thread. Counter, furniture and tables in pale elm against grey resin; behind the counter, a multi-layered world map."
};

const USO_EN={
 mati:{rovere:"Hungarian herringbone parquet from the living room to the bedrooms, and a full-height door in oak slats and glass.",marmo:"The first steps of the staircase, in marble, merge into the oak unit for the TV area.",resina:"Resin floor in the kitchen and dining area.",ceramica:"A carpet of early twentieth-century Sicilian cement tiles, salvaged from the old home."},
 panto:{rovere:"Natural oak for the headboards and for the staircase leading to the kitchen.",marmo:"A monolithic marble washbasin, handmade to measure, resting on a long suspended shelf; Billiemi marble on the entrance walls.",resina:"Velvet-effect resin, on the entrance floor too."},
 capo:{rovere:"Natural oak and rattan in the bedroom volume and the kitchen block."},
 demetra:{rovere:"A suspended bookcase with solid wood sides.",metallo:"Shelves in black painted metal."},
 mura:{rovere:"Herringbone teak parquet in the living room, the same teak in the bedrooms."},
 floro:{rovere:"Natural oak parquet in Hungarian herringbone and custom-made furniture in the living area.",pietra:"A large wall in gray stone slabs and natural oak, and stone-effect stoneware in the kitchen."},
 levante:{rovere:"Natural oak in the living room, the floor, the laundry and the main bedroom."},
 medici:{rovere:"Oak parquet, and canaletto walnut for the kitchen and bookcases."},
 seta:{rovere:"Natural oak and dark woods in the living area.",marmo:"An island in black Marquinia marble at the centre of the kitchen."},
 m5:{rovere:"A refrigerated display cabinet finished in natural wood.",metallo:"A metal staircase with a golden finish."},
 toh:{rovere:"All the wooden furniture is custom-made.",pietra:"Brushed stone, next to the iron staircase and the mirrored surfaces.",metallo:"An iron staircase, for a bold contrast of materials."},
 vitina:{rovere:"A large oak display wall with a travertine background.",metallo:"A golden finish on the kitchen volume and the till counter."},
 unf:{resina:"A pale resin floor and a dove-grey resin wall that holds the display niche."},
 cortile:{pietra:"Historic masonry brought back to light and wall cladding in lava stone.",ceramica:"Two-tone herringbone stoneware and a counter in petrol green tiles."},
 archi:{pietra:"The stone of the load-bearing walls, hidden by earlier works, has been brought back into view.",ceramica:"The oven is clad in green glazed tiles."},
 torino:{metallo:"Pastel green perforated sheet metal runs through every room; in antique pink in the tea room."},
 melania:{marmo:"White marble, chosen with powder pink resin and fabric, golden metal and natural parquet.",resina:"Powder pink resin and fabric, for the shop's \"pop\" finishes.",metallo:"Golden metal."},
 patio:{rovere:"The natural oak of the staircase, at the heart of the house.",ceramica:"Large-format grey porcelain stoneware throughout the house, on the staircase wall too.",metallo:"A spiral staircase entirely in iron, leading to the terrace."},
 zummo:{rovere:"Wooden displays and furniture, to bring out the freshly baked bread."},
 ciccio:{ceramica:"Stoneware floor with a geometric pattern.",metallo:"The counter is in chromed corrugated sheet metal; in the dining room, a wrought-iron installation."},
 smorta:{pietra:"A wall of limestone blocks, hand-chiselled by the client."},
 another:{marmo:"Black and white marble floor, laid in herringbone.",resina:"A yellow box, finished entirely in resin.",metallo:"A tunnel of ever smaller black metal arches."},
 guaca:{resina:"Resin marks out the till area.",ceramica:"Yellow and white tiles for the sales area."},
 seaview:{rovere:"Custom-made natural oak furniture and a wall of wooden slats."},
 erasmus:{rovere:"Counter, furniture and tables in pale elm.",resina:"Grey resin walls, continuous with the floor."},
 ferro:{rovere:"A bench entirely in natural oak and a large desk in lacquered wood."},
 crocchia:{ceramica:"The same tiles on walls and counters, in two colour variants."},
 arcipelago:{metallo:"A façade entirely clad in aluminium."}
};

// spazi e a capo non contano, nel confronto tra le frasi
const liscia=s=>s.replace(/\s+/g,' ').trim();
let schede=false;
function dillo(s){
  // le descrizioni dei progetti si agganciano per id: se cambia l'italiano, l'inglese resta collegato
  if(!schede&&typeof PROGETTI!=='undefined'&&typeof USO!=='undefined'){schede=true;
    PROGETTI.forEach(p=>{if(PROGETTI_EN[p.id])TESTI_EN[liscia(p.d)]=PROGETTI_EN[p.id];
      for(const m in USO[p.id])if(USO_EN[p.id]?.[m])TESTI_EN[liscia(USO[p.id][m])]=USO_EN[p.id][m]})}
  const k=liscia(s);if(Object.hasOwn(TESTI_EN,k))return TESTI_EN[k];
  for(const [r,f] of FORME_EN){const m=k.match(r);if(m)return f(...m.slice(1))}
  return s;
}
// il tasto della lingua porta alla stessa sezione nell'altra lingua
addEventListener('click',e=>{const a=e.target.closest?.('a.lingua');if(!a)return;
  const s=[...document.querySelectorAll('section[id]')].filter(x=>x.getBoundingClientRect().top<innerHeight/2).pop();
  a.href=(EN?location.pathname:'?lang=en')+(s?'#'+s.id:'')},true);

if(EN){
  document.documentElement.lang='en';
  const ATTR=['aria-label','alt','placeholder'];
  const testo=n=>{const s=n.data;if(!s.trim()||/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName))return;
    const v=dillo(s);if(v!==s&&v!==liscia(s))n.data=s.match(/^\s*/)[0]+v+s.match(/\s*$/)[0]};
  const attr=(el,a)=>{const s=el.getAttribute(a);if(!s)return;const v=dillo(s);if(v!==s)el.setAttribute(a,v)};
  const elemento=el=>{ATTR.forEach(a=>attr(el,a));if(el.matches('meta[name=description]'))attr(el,'content');if(el.nodeName!=='A')return;
    const h=el.getAttribute('href')||'';
    if(el.matches('.lingua')){if(el.lang!=='it'){el.lang=el.hreflang='it';el.textContent='IT';el.setAttribute('aria-label','Versione italiana');el.href=location.pathname}}
    else if(/^[\w-]+\.html(#|$)/.test(h))el.setAttribute('href',h.replace('.html','.html?lang=en'))};
  const nodo=n=>{if(n.nodeType===3)testo(n);else if(n.nodeType===1){elemento(n);n.childNodes.forEach(nodo)}};
  // traduce man mano che la pagina si costruisce e quando cambia qualcosa, prima che si veda
  new MutationObserver(l=>l.forEach(m=>{if(m.type==='attributes')attr(m.target,m.attributeName);else if(m.type==='characterData')testo(m.target);else m.addedNodes.forEach(nodo)}))
    .observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR});
}
