/* Materiali usati in ogni progetto, condivisi da Materia e Percorso. */
const MATERIALI={rovere:'Legno',marmo:'Marmo',pietra:'Pietra',resina:'Resina',ceramica:'Ceramica',metallo:'Metallo'};
// note sull'uso dei materiali, riprese dalle schede dei progetti sul sito
const USO={
 mati:{rovere:"Parquet a spina di pesce ungherese dal living alla zona notte, e una porta a tutta altezza in listelli di rovere e vetro.",marmo:"I primi gradini della scala, in marmo, si fondono nel mobile in rovere per la zona TV.",resina:"Pavimento in resina nella zona cucina e pranzo.",ceramica:"Un tappeto di cementine siciliane dei primi del Novecento, recuperate dalla vecchia abitazione."},
 panto:{rovere:"Rovere naturale per le testate dei letti e per la scala che porta alla cucina.",marmo:"Un lavabo monolitico in marmo, realizzato a mano su misura, appoggiato a una lunga mensola sospesa; marmo Billiemi sulle pareti dell'ingresso.",resina:"Resina a effetto velluto, anche nel pavimento dell'ingresso."},
 capo:{rovere:"Rovere naturale e rattan nel volume della camera da letto e nel blocco cucina."},
 demetra:{rovere:"Una libreria sospesa con fianchi in legno massello.",metallo:"Ripiani in metallo verniciato nero."},
 mura:{rovere:"Parquet in teak a spina di pesce nel living, lo stesso teak nella zona notte."},
 floro:{rovere:"Parquet a spina ungherese in rovere naturale e arredi su misura nella zona living.",pietra:"Una grande parete in lastre di gray stone e rovere naturale, e gres effetto pietra nella zona cucina."},
 levante:{rovere:"Rovere naturale nel living, nel pavimento, nella lavanderia e nella camera padronale."},
 medici:{rovere:"Parquet in rovere e noce canaletto per cucina e librerie."},
 seta:{rovere:"Rovere naturale e legni scuri nella zona giorno.",marmo:"Un'isola in marmo nero Marquinia al centro della cucina."},
 m5:{rovere:"Una vetrina refrigerante rifinita in legno naturale.",metallo:"Una scala in metallo con finitura dorata."},
 toh:{rovere:"Tutti gli arredi in legno sono su misura.",pietra:"Pietra spazzolata, accanto alla scala in ferro e alle superfici a specchio.",metallo:"Una scala in ferro, per un contrasto materico deciso."},
 vitina:{rovere:"Una grande parete espositiva in rovere con sfondo in travertino.",metallo:"Finitura dorata sul volume della cucina e sul banco cassa."},
 unf:{resina:"Pavimento in resina chiara e una parete in resina color tortora che ospita la nicchia espositiva."},
 cortile:{pietra:"Murature storiche riportate alla luce e rivestimenti murali in pietra lavica.",ceramica:"Gres a spina di pesce bicolore e un bancone in piastrelle verde petrolio."},
 archi:{pietra:"La pietra dei muri portanti, nascosta da interventi precedenti, è stata riportata a vista.",ceramica:"Il forno è rivestito in piastrelle smaltate verdi."},
 torino:{metallo:"Lamiera microforata verde pastello attraversa tutti gli ambienti; in rosa antico nella sala da tè."},
 melania:{marmo:"Marmo bianco, scelto con resina e tessuto rosa cipria, metallo dorato e parquet naturale.",resina:"Resina e tessuto rosa cipria, per le finiture \"pop\" del negozio.",metallo:"Metallo dorato."},
 patio:{rovere:"Il rovere naturale della scala, al centro della casa.",ceramica:"Gres porcellanato grigio di grande formato in tutta la casa, anche sulla parete della scala.",metallo:"Una scala a chiocciola interamente in ferro, che porta alla terrazza."},
 zummo:{rovere:"Espositori e arredi in legno, per mettere in risalto il pane appena sfornato."},
 ciccio:{ceramica:"Pavimento in gres con motivo geometrico.",metallo:"Il bancone è in lamiera ondulata cromata; nella sala, un'installazione in ferro battuto."},
 smorta:{pietra:"Una parete in blocchi di pietra calcarea, scalfiti a mano dal committente."},
 another:{marmo:"Pavimento in marmo bianco e nero, posato a spina di pesce.",resina:"Una scatola gialla, tutta rifinita in resina.",metallo:"Un tunnel di archi in metallo nero, sempre più piccoli."},
 guaca:{resina:"La resina identifica la zona cassa.",ceramica:"Piastrelle gialle e bianche per la zona vendita."},
 seaview:{rovere:"Arredi su misura in rovere naturale e una parete di listelli in legno."},
 erasmus:{rovere:"Bancone, mobili e tavoli in olmo chiaro.",resina:"Pareti in resina grigia, in continuità con il pavimento."},
 ferro:{rovere:"Una seduta interamente in rovere naturale e un grande desk in legno laccato."},
 crocchia:{ceramica:"Le stesse piastrelle su pareti e banconi, in due varianti di colore."},
 arcipelago:{metallo:"Una facciata interamente rivestita in alluminio."}
};
// foto (posizione in foto.js, ed eventuale inquadratura) in cui il materiale si vede meglio; se manca vale la copertina
const VISTA={mati:{rovere:2,marmo:3,resina:6,ceramica:[1,"50% 100%"]},panto:{rovere:2,marmo:1,resina:1},capo:{rovere:1},demetra:{rovere:3,metallo:3},floro:{rovere:1},levante:{rovere:2},seta:{rovere:2,marmo:1},m5:{metallo:1},toh:{pietra:1,metallo:3},vitina:{rovere:1,metallo:4},cortile:{pietra:1,ceramica:3},archi:{pietra:1,ceramica:5},torino:{metallo:2},patio:{rovere:1,ceramica:5,metallo:4},ciccio:{ceramica:4,metallo:1},smorta:{pietra:2},another:{resina:3},guaca:{ceramica:4},seaview:{rovere:2},melania:{marmo:[5,"50% 100%"],resina:4,metallo:1},ferro:{rovere:4},erasmus:{resina:1}};
