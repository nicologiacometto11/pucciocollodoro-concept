/* PRESS: premi e pubblicazioni della sezione Press di Percorso. Per aggiornarla basta cambiare questo file.
   Premi: n = denominazione, p = riga sotto, link = pagina ufficiale ('' se non c'è), logo = logo o grafica ufficiale,
          foto = foto del progetto premiato (si vede solo finché il premio è uno). */
const PREMI=[
 {n:"BIG SEE Interior Design Award 2021",p:"Vincitore con Gran Cafè Torino, Palermo",link:"https://bigsee.eu/gran-cafe-torino-palermo/",logo:"premi/big-see.webp",foto:"foto/torino/1.webp"}
];
/* Pubblicazioni, le prime sei si vedono subito: r = rivista, p = didascalia, link = articolo ('' se non c'è),
   img = copertina, oppure una foto del progetto finché la copertina non c'è. */
const PUBBLICAZIONI=[
 {r:"Ambiente Cucina",p:"Casa Matì, Palermo",link:"https://www.ambientecucinaweb.it/lanima-autentica-di-una-casa-palermitana/",img:"foto/mati/7.webp"},
 {r:"ARKT",p:"Another Burger, Palermo",link:"https://arkt.space/en/renovating-an-old-workshop-in-minimal-pop-style/",img:"foto/another/2.webp"},
 {r:"Area",p:"Dimora del Capo, Palermo",link:"https://www.area-arch.it/dimora-del-capo-by-puccio-collodoro-architetti/",img:"foto/capo/2.webp"},
 {r:"HomeWorldDesign",p:"Pànto, Palermo",link:"https://homeworlddesign.com/panto-rooftop-boutique-rooms-by-puccio-collodoro-architetti/",img:"foto/panto/6.webp"},
 {r:"FoodInSpace",p:"Gran Cafè Torino, Palermo",link:"https://www.foodinspace.net/project/gran-caffe-torino-palermo-italy/",img:"foto/torino/6.webp"},
 {r:"Floornature",p:"Casa Mura, Gela",link:"https://www.floornature.com/pucciocollodoro-architetti-designs-casa-mura-gela-sicily-pen-17081/",img:"foto/mura/3.webp"},
 {r:"ARQA",p:"Seaview Apartments, Palermo",link:"https://arqa.com/arqa-comunidad/sea-view-appartaments.html",img:"foto/seaview/3.webp"},
 {r:"ARKT",p:"Donna Vitina, Gela",link:"https://arkt.space/en/donna-vitina-cucina-mediterranea/",img:"foto/vitina/2.webp"},
 {r:"e-architect",p:"Seaview Apartments, Palermo",link:"https://www.e-architect.com/italy/seaview-apartments-in-palermo-sicily",img:"foto/seaview/1.webp"},
 {r:"Ambiente Cucina",p:"Dimora del Capo, Palermo",link:"https://www.ambientecucinaweb.it/le-funzioni-fluide-di-una-mini-casa/",img:"foto/capo/4.webp"},
 {r:"FoodInSpace",p:"Guacamholy Mexi.Co, Palermo",link:"https://www.foodinspace.net/project/guacamholy-palermo-italy/",img:"foto/guaca/5.webp"},
 {r:"Floornature",p:"Melania Caruso, Palermo",link:"https://www.floornature.com/puccio-collodoro-architetti-minimalist-pop-project-melania-c-15718/",img:"foto/melania/4.webp"},
 {r:"ARKT",p:"Unforgettable, Palermo",link:"https://arkt.space/en/unforgattable-a-new-conceptual-project-by-puccio-collodoro-architetti/",img:"foto/unf/1.webp"},
 {r:"Ambiente Cucina",p:"Pànto, Palermo",link:"https://www.ambientecucinaweb.it/un-bb-con-vista-nel-cuore-di-palermo/",img:"foto/panto/5.webp"},
 {r:"ARKT",p:"Ciccio's Burger, Palermo",link:"https://arkt.space/en/ciccios-burger/",img:"foto/ciccio/4.webp"},
 {r:"Floornature",p:"Seaview Apartments, Palermo",link:"https://www.floornature.com/seaview-apartments-interior-design-project-palermo-pucciocol-15218/",img:"foto/seaview/5.webp"},
 {r:"ARKT",p:"Smorta Tattoo, Gela",link:"https://arkt.space/en/smorta-tatto-from-an-ordinary-cellar-to-an-extraordinary-creative-space/",img:"foto/smorta/2.webp"},
 {r:"Ambiente Cucina",p:"Casa Medici, Palermo",link:"https://www.ambientecucinaweb.it/superfici-soft-touch-in-un-open-space-a-palermo/",img:"foto/medici/2.webp"},
 {r:"ARKT",p:"Casa Floro, Gela",link:"https://arkt.space/en/casa-floro-modernity-and-elegance-in-a-70s-residence/",img:"foto/floro/3.webp"},
 {r:"Floornature",p:"Gran Cafè Torino, Palermo",link:"https://www.floornature.com/pucciocollodoro-architetti-interior-design-gran-cafe-torino-15534/",img:"foto/torino/2.webp"},
 {r:"ARKT",p:"Casa Levante, Gela",link:"https://arkt.space/en/levante-house-between-sky-and-sea/",img:"foto/levante/5.webp"},
 {r:"HomeWorldDesign",p:"Seaview Apartments, Palermo",link:"https://homeworlddesign.com/sea-view-apartments-palermo-puccio-collodoro-architetti/",img:"foto/seaview/7.webp"},
 {r:"ARKT",p:"Studio Medico Ferro, Palermo",link:"https://arkt.space/en/a-hi-tech-medical-office-in-the-heart-of-palermo/",img:"foto/ferro/3.webp"},
 {r:"Floornature",p:"Pànto, Palermo",link:"https://www.floornature.com/pucciocollodoro-architetti-panto-ndash-rooftop-boutique-room-16299/",img:"foto/panto/2.webp"},
 {r:"ARKT",p:"Dimora del Capo, Palermo",link:"https://arkt.space/en/dimora-del-capo-refined-holiday-space-in-the-heart-of-palermo/",img:"foto/capo/5.webp"},
 {r:"ARQA",p:"Gran Cafè Torino, Palermo",link:"https://arqa.com/arqa-comunidad/gran-caffe-torino.html",img:"foto/torino/5.webp"},
 {r:"Ambiente Cucina",p:"Seaview Apartments, Palermo",link:"https://www.ambientecucinaweb.it/i-tre-colori-dellospitalita/",img:"foto/seaview/2.webp"}
];
