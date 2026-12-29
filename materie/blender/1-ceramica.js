// Disegna la cementina ispirata al pavimento di Casa Matì: losanghe grigie, coppie di petali, bottone ocra.
// Uso: node 1-ceramica.js <cartella di uscita>   (serve sharp)
const sharp=require(process.env.HOME+'/strumenti-siti/node_modules/sharp'),out=process.argv[2];
const figura=(c,giro)=>`<g transform="rotate(${giro})">
 <path d="M-46 0L0-46L46 0L0 46Z" fill="${c.crema}"/>
 <path d="M-40 0C-36-7-28-17-17-17C-15-22-9-25-6-19L0-13L6-19C9-25 15-22 17-17C28-17 36-7 40 0C36 7 28 17 17 17C15 22 9 25 6 19L0 13L-6 19C-9 25-15 22-17 17C-28 17-36 7-40 0Z" fill="${c.ocra}"/>
 ${[1,-1].map(s=>`<path transform="scale(1 ${s})" d="M-19-20C-14-29-7-28-5-22L0-17L5-22C7-28 14-29 19-20L13-28C9-34 5-32 3-29L0-33L-3-29C-5-32-9-34-13-28Z" fill="${c.bruno}"/>`).join('')}
 <path d="M0 0C-5-10-14-14-21-12.500C-29-10-34-4-37 0C-34 4-29 10-21 12.500C-14 14-5 10 0 0Z" fill="${c.petalo}"/><path d="M0 0C5-10 14-14 21-12.500C29-10 34-4 37 0C34 4 29 10 21 12.500C14 14 5 10 0 0Z" fill="${c.petalo}"/></g>`;
const piastra=c=>`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 100 100"><rect width="100" height="100" fill="${c.fascia}"/>
 ${[[0,50,90],[100,50,90],[50,0,0],[50,100,0]].map(([x,y,g])=>`<g transform="translate(${x} ${y})">${figura(c,g)}</g>`).join('')}
 <circle cx="50" cy="50" r="5.200" fill="${c.ocra}"/>${[[0,0],[100,0],[0,100],[100,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5.200" fill="${c.ocra}"/>`).join('')}</svg>`;
const vera={fascia:'#978B7D',crema:'#E3DCCF',ocra:'#C08A35',bruno:'#6E4438',petalo:'#EEE8DC'};
const pagina={fascia:'#2B534E',crema:'#376660',ocra:'#2F5C56',bruno:'#254A45',petalo:'#3F716A'}; // stesso disegno, toni del verde petrolio
(async()=>{await sharp(Buffer.from(piastra(pagina))).webp({quality:88}).toFile(out+'/ceramica-pagina.webp');
const t=await sharp(Buffer.from(piastra(vera)),{density:150}).resize(700,700).png().toBuffer(),N=1400,sp=[];
for(let y=-1;y<2;y++)for(let x=-1;x<2;x++)sp.push([x*700+350,y*700+350]);
// 2 x 2 piastrelle sfalsate di mezzo passo, con la grana del cemento
const gr=Buffer.alloc(N*N*3);let q=1;const caso=()=>(q=q*48271%2147483647)/2147483647;for(let i=0;i<N*N;i++){const v=128+(caso()+caso()-1)*26;gr[i*3]=gr[i*3+1]=gr[i*3+2]=v}
const grande=await sharp({create:{width:2800,height:2800,channels:3,background:'#fff'}}).composite(sp.map(([x,y])=>({input:t,left:x+700,top:y+700}))).png().toBuffer();
const base=await sharp(grande).extract({left:700,top:700,width:N,height:N}).png().toBuffer();
const fuga=(col,l)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}">${[350,1050].map(v=>`<path d="M${v} 0V${N}M0 ${v}H${N}" stroke="${col}" stroke-width="${l}"/>`).join('')}</svg>`);
await sharp(base).composite([{input:await sharp(gr,{raw:{width:N,height:N,channels:3}}).blur(1.1).png().toBuffer(),blend:'soft-light'},{input:fuga('#6b6156',4)}]).png().toFile(out+'/ceramica-lastra.png');
await sharp({create:{width:N,height:N,channels:3,background:'#fff'}}).composite([{input:fuga('#000',7)}]).blur(2.2).png().toFile(out+'/ceramica-rilievo.png')})();
