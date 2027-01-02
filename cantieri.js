/* LAVORI IN CORSO: l'elenco della pagina in-corso.html. Per aggiornarla basta cambiare questo file.
   Un blocco { } per progetto, nella sua categoria il primo è il primo che si vede:
     n = nome, c = città, d = una riga di descrizione (città e descrizione possono restare vuote)
     t = categoria: 'Ville', 'Residenziale' o 'Commerciale' ; il titolo compare nella pagina appena c'è un lavoro dentro
     foto = due o tre immagini: ['cantieri/nome-1.webp','Didascalia'] ; la didascalia può restare vuota ''
   Se al posto del file c'è '' si vede un disegno tecnico, in attesa della foto.
   Dopo una modifica aumenta il numero in in-corso.html (cantieri.js?v=2), se no chi è già passato vede l'elenco vecchio. */
const CANTIERI=[
 {n:'Villa Sabri',c:'',t:'Ville',d:'',foto:[
  ['cantieri/sabri-1.webp','La facciata sulla strada'],
  ['cantieri/sabri-2.webp','Il portico e la piscina'],
  ['cantieri/sabri-3.webp','Il soggiorno a doppia altezza']]},
 {n:'Villa Satoofrio',c:'',t:'Ville',d:'',foto:[
  ['cantieri/satoofrio-1.webp','La villa vista dal giardino'],
  ['cantieri/satoofrio-2.webp','Il salotto all\'aperto e la piscina'],
  ['cantieri/satoofrio-3.webp','Le vetrate sulla terrazza']]},
 {n:'Villa Biodo',c:'',t:'Ville',d:'',foto:[
  ['cantieri/biodo-1.webp','La scala nel soggiorno'],
  ['cantieri/biodo-2.webp','La parete del camino'],
  ['cantieri/biodo-3.webp','La cucina all\'aperto']]}
];
