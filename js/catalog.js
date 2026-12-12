/* =============================================
   ARTICOCLIMA — Catálogo de Produtos
   =============================================
   Para atualizar produtos, edite o array PRODUCTS abaixo.
   Para adicionar imagens, coloque os ficheiros em:
     assets/products/NOME-DO-FICHEIRO.jpg
   e atualize o campo "image" de cada produto.
   ============================================= */

/* tradução de textos gerados aqui (mensagens WhatsApp) — t() vem do js/i18n.js */
const tr = s => (typeof t === 'function' ? t(s) : s);

/* imagens partilhadas por série (3 fotos reais por modelo) */
const IMG = {
  sensira:         ['assets/products/daikin-sensira-1.jpg','assets/products/daikin-sensira-2.jpg','assets/products/daikin-sensira-3.jpg'],
  comfora:         ['assets/products/daikin-confora-1.jpg','assets/products/daikin-confora-2.jpg','assets/products/daikin-confora-3.jpg'],
  perfera:         ['assets/products/daikin-perfera-1.jpg','assets/products/daikin-perfera-2.jpg','assets/products/daikin-perfera-3.jpg','assets/products/daikin-perfera-4.jpg'],
  stylishBranco:    ['assets/products/daikin-stylish-branco-5.webp','assets/products/daikin-stylish-branco-4.webp','assets/products/daikin-stylish-branco-6.webp','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishSilver:    ['assets/products/daikin-stylish-silver-5.webp','assets/products/daikin-stylish-silver-4.webp','assets/products/daikin-stylish-silver-6.webp','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishBlack:     ['assets/products/daikin-stylish-black-5.webp','assets/products/daikin-stylish-black-4.webp','assets/products/daikin-stylish-black-6.webp','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishChampagne: ['assets/products/daikin-stylish-madeira-clara-1.jpg','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishCaramel:   ['assets/products/daikin-stylish-madeira-escura-1.jpg','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishJade:      ['assets/products/daikin-stylish-cinzento-1.jpg','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishSkyblue:   ['assets/products/daikin-stylish-azul-1.jpg','assets/products/daikin-stylish-novas-cores.jpg'],
  stylishWalnut:    ['assets/products/daikin-stylish-castanho-1.jpg','assets/products/daikin-stylish-novas-cores.jpg'],
  emuraBranco:     ['assets/products/daikin-emura-branco-6.webp','assets/products/daikin-emura-branco-4.webp','assets/products/daikin-emura-branco-5.webp','assets/products/daikin-emura-branco-7.webp'],
  emuraSilver:     ['assets/products/daikin-emura-silver-6.webp','assets/products/daikin-emura-silver-4.webp','assets/products/daikin-emura-silver-5.webp','assets/products/daikin-emura-silver-7.webp'],
  emuraBlack:      ['assets/products/daikin-emura-black-4.webp','assets/products/daikin-emura-black-5.webp'],
  bosch3200i:      ['assets/products/bosch-3200i-new-1.jpg','assets/products/bosch-3200i-new-2.jpg','assets/products/bosch-3200i-new-3.jpg','assets/products/bosch-3200i-new-4.jpg','assets/products/bosch-3200i-new-5.jpg','assets/products/bosch-3200i-new-6.jpg'],
  bosch6000i:      ['assets/products/bosch-6000i-1.webp','assets/products/bosch-6000i-2.webp','assets/products/bosch-6000i-3.webp','assets/products/bosch-6000i-4.webp'],
  bosch7000iBranco: ['assets/products/bosch-7000i-branco-1.webp','assets/products/bosch-7000i-branco-2.webp','assets/products/bosch-7000i-branco-3.webp'],
  bosch7000iSilver: ['assets/products/bosch-7000i-silver-1.webp','assets/products/bosch-7000i-silver-2.webp','assets/products/bosch-7000i-silver-3.webp'],
  bosch7000iBlack:  ['assets/products/bosch-7000i-black-1.webp','assets/products/bosch-7000i-black-2.webp','assets/products/bosch-7000i-black-3.webp'],
  artic:           ['assets/products/daitsu-artic-kz-1.jpg','assets/products/daitsu-artic-kz-2.jpg','assets/products/daitsu-artic-kz-3.jpg','assets/products/daitsu-artic-kz-4.jpg','assets/products/daitsu-artic-kz-5.jpg','assets/products/daitsu-artic-kz-6.jpg','assets/products/daitsu-artic-kz-7.jpg','assets/products/daitsu-artic-kz-8.jpg','assets/products/daitsu-artic-kz-9.jpg'],
  samsungComfort:       ['assets/products/samsung-windfree-comfort-s2-1.png','assets/products/samsung-windfree-comfort-s2-2.png','assets/products/samsung-windfree-comfort-s2-3.png','assets/products/samsung-windfree-comfort-s2-4.png','assets/products/samsung-windfree-comfort-s2-5.png','assets/products/samsung-windfree-comfort-s2-6.png','assets/products/samsung-windfree-comfort-s2-7.png','assets/products/samsung-windfree-comfort-s2-8.png','assets/products/samsung-windfree-comfort-s2-9.png','assets/products/samsung-windfree-comfort-s2-10.png'],
  samsungCebu:          ['assets/products/samsung-cebu-s2-1.png','assets/products/samsung-cebu-s2-2.png','assets/products/samsung-cebu-s2-3.png','assets/products/samsung-cebu-s2-4.png','assets/products/samsung-cebu-s2-5.png','assets/products/samsung-cebu-s2-6.png','assets/products/samsung-cebu-s2-7.png','assets/products/samsung-cebu-s2-8.png','assets/products/samsung-cebu-s2-9.png','assets/products/samsung-cebu-s2-10.png'],
};

const PRODUCTS = [

  /* ===================================================
     DAIKIN — Sensira (gama entrada)
     =================================================== */
  { id:'daikin-sensira-ftxf20', brand:'daikin', series:'Sensira', model:'FTXF20',
    btu:7000,  kw:2.0, energyCool:'A++', energyHeat:'A+', noiseIn:21, noiseOut:46,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },
  { id:'daikin-sensira-ftxf25', brand:'daikin', series:'Sensira', model:'FTXF25',
    btu:9000,  kw:2.5, energyCool:'A++', energyHeat:'A+', noiseIn:22, noiseOut:47,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },
  { id:'daikin-sensira-ftxf35', brand:'daikin', series:'Sensira', model:'FTXF35',
    btu:12000, kw:3.5, energyCool:'A++', energyHeat:'A+', noiseIn:25, noiseOut:49,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },
  { id:'daikin-sensira-ftxf42', brand:'daikin', series:'Sensira', model:'FTXF42',
    btu:15000, kw:4.2, energyCool:'A++', energyHeat:'A+', noiseIn:28, noiseOut:51,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },
  { id:'daikin-sensira-ftxf50', brand:'daikin', series:'Sensira', model:'FTXF50',
    btu:18000, kw:5.0, energyCool:'A+', energyHeat:'A', noiseIn:30, noiseOut:52,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },
  { id:'daikin-sensira-ftxf60', brand:'daikin', series:'Sensira', model:'FTXF60',
    btu:24000, kw:7.0, energyCool:'A+', energyHeat:'A', noiseIn:35, noiseOut:57,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },
  { id:'daikin-sensira-ftxf71', brand:'daikin', series:'Sensira', model:'FTXF71',
    btu:28000, kw:8.2, energyCool:'A+', energyHeat:'A', noiseIn:39, noiseOut:60,
    tech:['Inverter','R-32','WiFi integrado'], features:['WiFi integrado','Modo seco','Timer','Auto-restart','Filtro básico'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.sensira[0], images:IMG.sensira },

  /* ===================================================
     DAIKIN — Comfora (gama intermédia)
     =================================================== */
  { id:'daikin-comfora-ftxp20', brand:'daikin', series:'Comfora', model:'FTXP20',
    btu:7000,  kw:2.0, energyCool:'A+++', energyHeat:'A++', noiseIn:20, noiseOut:46,
    tech:['Inverter','R-32','WiFi opcional'], features:['Modo I-Feel','Coanda','Filtro PM2.5','Timer semanal'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.comfora[0], images:IMG.comfora },
  { id:'daikin-comfora-ftxp25', brand:'daikin', series:'Comfora', model:'FTXP25',
    btu:9000,  kw:2.5, energyCool:'A+++', energyHeat:'A++', noiseIn:21, noiseOut:47,
    tech:['Inverter','R-32','WiFi opcional'], features:['Modo I-Feel','Coanda','Filtro PM2.5','Timer semanal'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.comfora[0], images:IMG.comfora },
  { id:'daikin-comfora-ftxp35', brand:'daikin', series:'Comfora', model:'FTXP35',
    btu:12000, kw:3.5, energyCool:'A+++', energyHeat:'A++', noiseIn:23, noiseOut:49,
    tech:['Inverter','R-32','WiFi opcional'], features:['Modo I-Feel','Coanda','Filtro PM2.5','Timer semanal'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.comfora[0], images:IMG.comfora },
  { id:'daikin-comfora-ftxp50', brand:'daikin', series:'Comfora', model:'FTXP50',
    btu:18000, kw:5.0, energyCool:'A+++', energyHeat:'A++', noiseIn:31, noiseOut:54,
    tech:['Inverter','R-32','WiFi opcional'], features:['Modo I-Feel','Coanda','Filtro PM2.5','Timer semanal'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.comfora[0], images:IMG.comfora },
  { id:'daikin-comfora-ftxp60', brand:'daikin', series:'Comfora', model:'FTXP60',
    btu:24000, kw:7.0, energyCool:'A+++', energyHeat:'A++', noiseIn:35, noiseOut:58,
    tech:['Inverter','R-32','WiFi opcional'], features:['Modo I-Feel','Coanda','Filtro PM2.5','Timer semanal'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.comfora[0], images:IMG.comfora },
  { id:'daikin-comfora-ftxp71', brand:'daikin', series:'Comfora', model:'FTXP71',
    btu:28000, kw:8.2, energyCool:'A+++', energyHeat:'A++', noiseIn:40, noiseOut:61,
    tech:['Inverter','R-32','WiFi opcional'], features:['Modo I-Feel','Coanda','Filtro PM2.5','Timer semanal'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.comfora[0], images:IMG.comfora },

  /* ===================================================
     DAIKIN — Perfera (gama premium)
     =================================================== */
  { id:'daikin-perfera-ftxm20', brand:'daikin', series:'Perfera', model:'FTXM20',
    btu:7000,  kw:2.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:19, noiseOut:44,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },
  { id:'daikin-perfera-ftxm25', brand:'daikin', series:'Perfera', model:'FTXM25',
    btu:9000,  kw:2.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:20, noiseOut:46,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },
  { id:'daikin-perfera-ftxm35', brand:'daikin', series:'Perfera', model:'FTXM35',
    btu:12000, kw:3.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:22, noiseOut:48,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },
  { id:'daikin-perfera-ftxm42', brand:'daikin', series:'Perfera', model:'FTXM42',
    btu:15000, kw:4.2, energyCool:'A+++', energyHeat:'A+++', noiseIn:26, noiseOut:50,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },
  { id:'daikin-perfera-ftxm50', brand:'daikin', series:'Perfera', model:'FTXM50',
    btu:18000, kw:5.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:28, noiseOut:52,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },
  { id:'daikin-perfera-ftxm60', brand:'daikin', series:'Perfera', model:'FTXM60',
    btu:24000, kw:7.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:33, noiseOut:56,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },
  { id:'daikin-perfera-ftxm71', brand:'daikin', series:'Perfera', model:'FTXM71',
    btu:28000, kw:8.2, energyCool:'A+++', energyHeat:'A+++', noiseIn:38, noiseOut:59,
    tech:['Inverter','R-32','WiFi integrado'], features:['I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.perfera[0], images:IMG.perfera },

  /* ===================================================
     DAIKIN — Stylish (design, 3 cores)
     =================================================== */
  { id:'daikin-stylish-ftxa20', brand:'daikin', series:'Stylish', model:'FTXA20',
    btu:7000,  kw:2.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:20, noiseOut:46,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design premium','I-Feel','Coanda','Filtro PM2.5','Controlo por app','8 cores'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'},{name:'Madeira Clara',hex:'#C8B888'},{name:'Madeira Escura',hex:'#A07838'},{name:'Cinzento',hex:'#909098'},{name:'Azul',hex:'#5BAFBC'},{name:'Castanho',hex:'#5C2E18'}], notice:'5 novas cores',
    awards:['assets/products/award-epa-2022.jpg','assets/products/award-epa-2021.jpg','assets/products/award-if-2018.jpg','assets/products/award-reddot-gooddesign.jpg'],
    image:IMG.stylishBranco[0], images:IMG.stylishBranco,
    colorGallery:{'Branco':IMG.stylishBranco,'Prateado':IMG.stylishSilver,'Preto':IMG.stylishBlack,'Madeira Clara':IMG.stylishChampagne,'Madeira Escura':IMG.stylishCaramel,'Cinzento':IMG.stylishJade,'Azul':IMG.stylishSkyblue,'Castanho':IMG.stylishWalnut},
    colorPrices:{'Branco':1759,'Prateado':1827,'Preto':1827,'Madeira Clara':2103,'Madeira Escura':2103,'Cinzento':2103,'Azul':2103,'Castanho':2103} },
  { id:'daikin-stylish-ftxa25', brand:'daikin', series:'Stylish', model:'FTXA25',
    btu:9000,  kw:2.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:21, noiseOut:47,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design premium','I-Feel','Coanda','Filtro PM2.5','Controlo por app','8 cores'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'},{name:'Madeira Clara',hex:'#C8B888'},{name:'Madeira Escura',hex:'#A07838'},{name:'Cinzento',hex:'#909098'},{name:'Azul',hex:'#5BAFBC'},{name:'Castanho',hex:'#5C2E18'}],
    awards:['assets/products/award-epa-2022.jpg','assets/products/award-epa-2021.jpg','assets/products/award-if-2018.jpg','assets/products/award-reddot-gooddesign.jpg'],
    image:IMG.stylishBranco[0], images:IMG.stylishBranco,
    colorGallery:{'Branco':IMG.stylishBranco,'Prateado':IMG.stylishSilver,'Preto':IMG.stylishBlack,'Madeira Clara':IMG.stylishChampagne,'Madeira Escura':IMG.stylishCaramel,'Cinzento':IMG.stylishJade,'Azul':IMG.stylishSkyblue,'Castanho':IMG.stylishWalnut},
    colorPrices:{'Branco':1888,'Prateado':1968,'Preto':1968,'Madeira Clara':2202,'Madeira Escura':2202,'Cinzento':2202,'Azul':2202,'Castanho':2202} },
  { id:'daikin-stylish-ftxa35', brand:'daikin', series:'Stylish', model:'FTXA35',
    btu:12000, kw:3.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:23, noiseOut:49,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design premium','I-Feel','Coanda','Filtro PM2.5','Controlo por app','8 cores'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'},{name:'Madeira Clara',hex:'#C8B888'},{name:'Madeira Escura',hex:'#A07838'},{name:'Cinzento',hex:'#909098'},{name:'Azul',hex:'#5BAFBC'},{name:'Castanho',hex:'#5C2E18'}],
    awards:['assets/products/award-epa-2022.jpg','assets/products/award-epa-2021.jpg','assets/products/award-if-2018.jpg','assets/products/award-reddot-gooddesign.jpg'],
    image:IMG.stylishBranco[0], images:IMG.stylishBranco,
    colorGallery:{'Branco':IMG.stylishBranco,'Prateado':IMG.stylishSilver,'Preto':IMG.stylishBlack,'Madeira Clara':IMG.stylishChampagne,'Madeira Escura':IMG.stylishCaramel,'Cinzento':IMG.stylishJade,'Azul':IMG.stylishSkyblue,'Castanho':IMG.stylishWalnut},
    colorPrices:{'Branco':2189,'Prateado':2282,'Preto':2282,'Madeira Clara':2515,'Madeira Escura':2515,'Cinzento':2515,'Azul':2515,'Castanho':2515} },
  { id:'daikin-stylish-ftxa42', brand:'daikin', series:'Stylish', model:'FTXA42',
    btu:15000, kw:4.2, energyCool:'A+++', energyHeat:'A+++', noiseIn:26, noiseOut:51,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design premium','I-Feel','Coanda','Filtro PM2.5','Controlo por app','8 cores'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'},{name:'Madeira Clara',hex:'#C8B888'},{name:'Madeira Escura',hex:'#A07838'},{name:'Cinzento',hex:'#909098'},{name:'Azul',hex:'#5BAFBC'},{name:'Castanho',hex:'#5C2E18'}],
    awards:['assets/products/award-epa-2022.jpg','assets/products/award-epa-2021.jpg','assets/products/award-if-2018.jpg','assets/products/award-reddot-gooddesign.jpg'],
    image:IMG.stylishBranco[0], images:IMG.stylishBranco,
    colorGallery:{'Branco':IMG.stylishBranco,'Prateado':IMG.stylishSilver,'Preto':IMG.stylishBlack,'Madeira Clara':IMG.stylishChampagne,'Madeira Escura':IMG.stylishCaramel,'Cinzento':IMG.stylishJade,'Azul':IMG.stylishSkyblue,'Castanho':IMG.stylishWalnut},
    colorPrices:{'Branco':2768,'Prateado':2872,'Preto':2872,'Madeira Clara':3100,'Madeira Escura':3100,'Cinzento':3100,'Azul':3100,'Castanho':3100} },
  { id:'daikin-stylish-ftxa50', brand:'daikin', series:'Stylish', model:'FTXA50',
    btu:18000, kw:5.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:29, noiseOut:54,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design premium','I-Feel','Coanda','Filtro PM2.5','Controlo por app','8 cores'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'},{name:'Madeira Clara',hex:'#C8B888'},{name:'Madeira Escura',hex:'#A07838'},{name:'Cinzento',hex:'#909098'},{name:'Azul',hex:'#5BAFBC'},{name:'Castanho',hex:'#5C2E18'}],
    awards:['assets/products/award-epa-2022.jpg','assets/products/award-epa-2021.jpg','assets/products/award-if-2018.jpg','assets/products/award-reddot-gooddesign.jpg'],
    image:IMG.stylishBranco[0], images:IMG.stylishBranco,
    colorGallery:{'Branco':IMG.stylishBranco,'Prateado':IMG.stylishSilver,'Preto':IMG.stylishBlack,'Madeira Clara':IMG.stylishChampagne,'Madeira Escura':IMG.stylishCaramel,'Cinzento':IMG.stylishJade,'Azul':IMG.stylishSkyblue,'Castanho':IMG.stylishWalnut},
    colorPrices:{'Branco':3290,'Prateado':3407,'Preto':3407,'Madeira Clara':3622,'Madeira Escura':3622,'Cinzento':3622,'Azul':3622,'Castanho':3622} },

  /* ===================================================
     DAIKIN — Emura (design icónico, 3 cores)
     =================================================== */
  { id:'daikin-emura-ftxj20', brand:'daikin', series:'Emura', model:'FTXJ20',
    btu:7000,  kw:2.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:19, noiseOut:45,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design icónico','I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-emura-if-2022.jpg','assets/products/award-emura-reddot-2022.jpg'],
    image:IMG.emuraBranco[0], images:IMG.emuraBranco,
    colorGallery:{'Branco':IMG.emuraBranco,'Prateado':IMG.emuraSilver,'Preto':IMG.emuraBlack},
    colorPrices:{'Branco':1962,'Prateado':2128,'Preto':2128} },
  { id:'daikin-emura-ftxj25', brand:'daikin', series:'Emura', model:'FTXJ25',
    btu:9000,  kw:2.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:20, noiseOut:47,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design icónico','I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-emura-if-2022.jpg','assets/products/award-emura-reddot-2022.jpg'],
    image:IMG.emuraBranco[0], images:IMG.emuraBranco,
    colorGallery:{'Branco':IMG.emuraBranco,'Prateado':IMG.emuraSilver,'Preto':IMG.emuraBlack},
    colorPrices:{'Branco':2048,'Prateado':2226,'Preto':2226} },
  { id:'daikin-emura-ftxj35', brand:'daikin', series:'Emura', model:'FTXJ35',
    btu:12000, kw:3.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:22, noiseOut:49,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design icónico','I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-emura-if-2022.jpg','assets/products/award-emura-reddot-2022.jpg'],
    image:IMG.emuraBranco[0], images:IMG.emuraBranco,
    colorGallery:{'Branco':IMG.emuraBranco,'Prateado':IMG.emuraSilver,'Preto':IMG.emuraBlack},
    colorPrices:{'Branco':2343,'Prateado':2540,'Preto':2540} },
  { id:'daikin-emura-ftxj42', brand:'daikin', series:'Emura', model:'FTXJ42',
    btu:15000, kw:4.2, energyCool:'A+++', energyHeat:'A+++', noiseIn:25, noiseOut:52,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design icónico','I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-emura-if-2022.jpg','assets/products/award-emura-reddot-2022.jpg'],
    image:IMG.emuraBranco[0], images:IMG.emuraBranco,
    colorGallery:{'Branco':IMG.emuraBranco,'Prateado':IMG.emuraSilver,'Preto':IMG.emuraBlack},
    colorPrices:{'Branco':3007,'Prateado':3124,'Preto':3124} },
  { id:'daikin-emura-ftxj50', brand:'daikin', series:'Emura', model:'FTXJ50',
    btu:18000, kw:5.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:28, noiseOut:54,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['Design icónico','I-Feel','Coanda','Filtro PM2.5','Purificador de ar','Controlo por app'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-emura-if-2022.jpg','assets/products/award-emura-reddot-2022.jpg'],
    image:IMG.emuraBranco[0], images:IMG.emuraBranco,
    colorGallery:{'Branco':IMG.emuraBranco,'Prateado':IMG.emuraSilver,'Preto':IMG.emuraBlack},
    colorPrices:{'Branco':3487,'Prateado':3653,'Preto':3653} },

  /* ===================================================
     BOSCH — Climate 3200i (gama entrada, A++)
     =================================================== */
  { id:'bosch-3200i-26', brand:'bosch', series:'Climate 3200i', model:'CL3200i-Set 26 WE',
    btu:9000,  kw:2.6, energyCool:'A++', energyHeat:'A+++', noiseIn:22, noiseOut:56,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Auto-limpeza iClean (56°C, só monosplit)','Follow-Me','Super Ionizador','Filtro alta densidade + catalítico','Golden Fin anticorrosivo','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], isNew:true, awards:['assets/products/award-bosch-3200i-german-design-2026.jpg'],
    image:IMG.bosch3200i[0], images:IMG.bosch3200i },
  { id:'bosch-3200i-35', brand:'bosch', series:'Climate 3200i', model:'CL3200i-Set 35 WE',
    btu:12000, kw:3.5, energyCool:'A++', energyHeat:'A+++', noiseIn:22, noiseOut:55,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Auto-limpeza iClean (56°C, só monosplit)','Follow-Me','Super Ionizador','Filtro alta densidade + catalítico','Golden Fin anticorrosivo','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], isNew:true, awards:['assets/products/award-bosch-3200i-german-design-2026.jpg'],
    image:IMG.bosch3200i[0], images:IMG.bosch3200i },
  { id:'bosch-3200i-53', brand:'bosch', series:'Climate 3200i', model:'CL3200i-Set 53 WE',
    btu:18000, kw:5.3, energyCool:'A++', energyHeat:'A+++', noiseIn:31, noiseOut:57,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Auto-limpeza iClean (56°C, só monosplit)','Follow-Me','Super Ionizador','Filtro alta densidade + catalítico','Golden Fin anticorrosivo','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], isNew:true, awards:['assets/products/award-bosch-3200i-german-design-2026.jpg'],
    image:IMG.bosch3200i[0], images:IMG.bosch3200i },
  { id:'bosch-3200i-70', brand:'bosch', series:'Climate 3200i', model:'CL3200i-Set 70 WE',
    btu:24000, kw:7.0, energyCool:'A++', energyHeat:'A+++', noiseIn:35, noiseOut:60,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Auto-limpeza iClean (56°C, só monosplit)','Follow-Me','Super Ionizador','Filtro alta densidade + catalítico','Golden Fin anticorrosivo','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], isNew:true, awards:['assets/products/award-bosch-3200i-german-design-2026.jpg'],
    image:IMG.bosch3200i[0], images:IMG.bosch3200i },

  /* ===================================================
     BOSCH — Climate 6000i (gama intermédia, A+++)
     =================================================== */
  { id:'bosch-6000i-26', brand:'bosch', series:'Climate 6000i', model:'CL6000i-Set 26 WE',
    btu:9000,  kw:2.6, energyCool:'A+++', energyHeat:'A++', noiseIn:22, noiseOut:57,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Ionizador integrado','Sensor de movimento','Controlo de humidade','Filtro BIO + imans','Golden Fin anticorrosivo','Swing 3D','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.bosch6000i[0], images:IMG.bosch6000i },
  { id:'bosch-6000i-35', brand:'bosch', series:'Climate 6000i', model:'CL6000i-Set 35 WE',
    btu:12000, kw:3.5, energyCool:'A+++', energyHeat:'A++', noiseIn:22, noiseOut:58,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Ionizador integrado','Sensor de movimento','Controlo de humidade','Filtro BIO + imans','Golden Fin anticorrosivo','Swing 3D','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.bosch6000i[0], images:IMG.bosch6000i },
  { id:'bosch-6000i-53', brand:'bosch', series:'Climate 6000i', model:'CL6000i-Set 53 WE',
    btu:18000, kw:5.3, energyCool:'A+++', energyHeat:'A+', noiseIn:23, noiseOut:56,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Ionizador integrado','Sensor de movimento','Controlo de humidade','Filtro BIO + imans','Golden Fin anticorrosivo','Swing 3D','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.bosch6000i[0], images:IMG.bosch6000i },
  { id:'bosch-6000i-70', brand:'bosch', series:'Climate 6000i', model:'CL6000i-Set 70 WE',
    btu:24000, kw:7.0, energyCool:'A+++', energyHeat:'A+', noiseIn:33, noiseOut:59,
    tech:['Inverter','R-32','WiFi vendido à parte'],
    features:['Ionizador integrado','Sensor de movimento','Controlo de humidade','Filtro BIO + imans','Golden Fin anticorrosivo','Swing 3D','Módulo WiFi vendido à parte (HomeCom Easy)'],
    colors:[{name:'Branco',hex:'#EFEFEF'}],
    image:IMG.bosch6000i[0], images:IMG.bosch6000i },

  /* ===================================================
     BOSCH — Climate 7000i (gama topo, A+++ / WiFi integrado)
     Preços Tabela Bosch abril 2026 c/ IVA
     =================================================== */
  { id:'bosch-7000i-20', brand:'bosch', series:'Climate 7000i', model:'CL7000i-Set 20 WE',
    btu:7000,  kw:2.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:23, noiseOut:53,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['WiFi integrado (HomeCom Easy)','Sensor de presença','Controlo de humidade','Ionizador avançado','Golden Fin anticorrosivo','Swing 3D','Monitorização de energia','Follow-Me'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-bosch-7000i-if-2025.jpg'],
    image:IMG.bosch7000iBranco[0], images:IMG.bosch7000iBranco,
    colorGallery:{'Branco':IMG.bosch7000iBranco,'Prateado':IMG.bosch7000iSilver,'Preto':IMG.bosch7000iBlack} },
  { id:'bosch-7000i-26', brand:'bosch', series:'Climate 7000i', model:'CL7000i-Set 26 WE',
    btu:9000,  kw:2.5, energyCool:'A+++', energyHeat:'A+++', noiseIn:24, noiseOut:56,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['WiFi integrado (HomeCom Easy)','Sensor de presença','Controlo de humidade','Ionizador avançado','Golden Fin anticorrosivo','Swing 3D','Monitorização de energia','Follow-Me'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-bosch-7000i-if-2025.jpg'],
    image:IMG.bosch7000iBranco[0], images:IMG.bosch7000iBranco,
    colorGallery:{'Branco':IMG.bosch7000iBranco,'Prateado':IMG.bosch7000iSilver,'Preto':IMG.bosch7000iBlack} },
  { id:'bosch-7000i-35', brand:'bosch', series:'Climate 7000i', model:'CL7000i-Set 35 WE',
    btu:12000, kw:3.4, energyCool:'A+++', energyHeat:'A+++', noiseIn:24, noiseOut:56,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['WiFi integrado (HomeCom Easy)','Sensor de presença','Controlo de humidade','Ionizador avançado','Golden Fin anticorrosivo','Swing 3D','Monitorização de energia','Follow-Me'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-bosch-7000i-if-2025.jpg'],
    image:IMG.bosch7000iBranco[0], images:IMG.bosch7000iBranco,
    colorGallery:{'Branco':IMG.bosch7000iBranco,'Prateado':IMG.bosch7000iSilver,'Preto':IMG.bosch7000iBlack} },
  { id:'bosch-7000i-41', brand:'bosch', series:'Climate 7000i', model:'CL7000i-Set 41 WE',
    btu:14000, kw:4.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:28, noiseOut:56,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['WiFi integrado (HomeCom Easy)','Sensor de presença','Controlo de humidade','Ionizador avançado','Golden Fin anticorrosivo','Swing 3D','Monitorização de energia','Follow-Me'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-bosch-7000i-if-2025.jpg'],
    image:IMG.bosch7000iBranco[0], images:IMG.bosch7000iBranco,
    colorGallery:{'Branco':IMG.bosch7000iBranco,'Prateado':IMG.bosch7000iSilver,'Preto':IMG.bosch7000iBlack} },
  { id:'bosch-7000i-53', brand:'bosch', series:'Climate 7000i', model:'CL7000i-Set 53 WE',
    btu:18000, kw:5.0, energyCool:'A+++', energyHeat:'A+++', noiseIn:28, noiseOut:56,
    tech:['Inverter','R-32','WiFi integrado'],
    features:['WiFi integrado (HomeCom Easy)','Sensor de presença','Controlo de humidade','Ionizador avançado','Golden Fin anticorrosivo','Swing 3D','Monitorização de energia','Follow-Me'],
    colors:[{name:'Branco',hex:'#F0F0F0'},{name:'Prateado',hex:'#B8B8C0'},{name:'Preto',hex:'#2C2C2E'}], awards:['assets/products/award-bosch-7000i-if-2025.jpg'],
    image:IMG.bosch7000iBranco[0], images:IMG.bosch7000iBranco,
    colorGallery:{'Branco':IMG.bosch7000iBranco,'Prateado':IMG.bosch7000iSilver,'Preto':IMG.bosch7000iBlack} },

  /* ===================================================
     DAITSU — Série ARTIC (DS-KZ)
     Classe A+++ arref. / A++ aquec. | WiFi incluído | IA+
     Preços Tabela 2025 c/ IVA
     =================================================== */
  {
    id: 'daitsu-artic-9',
    brand: 'daitsu', series: 'ARTIC', model: 'DS-9KZ',
    btu: 9000, kw: 2.64,
    energyCool: 'A+++', energyHeat: 'A++',
    noiseIn: 36, noiseOut: 53,
    tech: ['Inverter', 'R-32', 'WiFi incluído', 'A+++'],
    features: [
      'Classe A+++ arrefecimento / A++ aquecimento',
      'WiFi incluído',
      'Controlo por Voz',
      'Inteligência Artificial (IA+)',
      'Modo Gentle Air — brisa suave sem correntes diretas',
      'Auto-limpeza do evaporador',
      'Sensor I Feel no telecomando',
      'Swing automático horizontal e vertical',
      'Modo super silencioso (reduz até 2 dB)',
      'Contacto seco ON/OFF',
    ],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }], isNew: true,
    image: IMG.artic[1], images: IMG.artic,
  },
  {
    id: 'daitsu-artic-12',
    brand: 'daitsu', series: 'ARTIC', model: 'DS-12KZ',
    btu: 12000, kw: 3.52,
    energyCool: 'A+++', energyHeat: 'A++',
    noiseIn: 36, noiseOut: 55,
    tech: ['Inverter', 'R-32', 'WiFi incluído', 'A+++'],
    features: [
      'Classe A+++ arrefecimento / A++ aquecimento',
      'WiFi incluído',
      'Controlo por Voz',
      'Inteligência Artificial (IA+)',
      'Modo Gentle Air — brisa suave sem correntes diretas',
      'Auto-limpeza do evaporador',
      'Sensor I Feel no telecomando',
      'Swing automático horizontal e vertical',
      'Modo super silencioso (reduz até 2 dB)',
      'Contacto seco ON/OFF',
    ],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }], isNew: true,
    image: IMG.artic[1], images: IMG.artic,
  },
  {
    id: 'daitsu-artic-18',
    brand: 'daitsu', series: 'ARTIC', model: 'DS-18KZ',
    btu: 18000, kw: 5.14,
    energyCool: 'A+++', energyHeat: 'A++',
    noiseIn: 41, noiseOut: 55,
    tech: ['Inverter', 'R-32', 'WiFi incluído', 'A+++'],
    features: [
      'Classe A+++ arrefecimento / A++ aquecimento',
      'WiFi incluído',
      'Controlo por Voz',
      'Inteligência Artificial (IA+)',
      'Modo Gentle Air — brisa suave sem correntes diretas',
      'Auto-limpeza do evaporador',
      'Sensor I Feel no telecomando',
      'Swing automático horizontal e vertical',
      'Modo super silencioso (reduz até 2 dB)',
      'Contacto seco ON/OFF',
    ],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }], isNew: true,
    image: IMG.artic[1], images: IMG.artic,
  },
  {
    id: 'daitsu-artic-24',
    brand: 'daitsu', series: 'ARTIC', model: 'DS-24KZ',
    btu: 24000, kw: 6.45,
    energyCool: 'A+++', energyHeat: 'A++',
    noiseIn: 45, noiseOut: 59,
    tech: ['Inverter', 'R-32', 'WiFi incluído', 'A+++'],
    features: [
      'Classe A+++ arrefecimento / A++ aquecimento',
      'WiFi incluído',
      'Controlo por Voz',
      'Inteligência Artificial (IA+)',
      'Modo Gentle Air — brisa suave sem correntes diretas',
      'Auto-limpeza do evaporador',
      'Sensor I Feel no telecomando',
      'Swing automático horizontal e vertical',
      'Modo super silencioso (reduz até 2 dB)',
      'Contacto seco ON/OFF',
    ],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }], isNew: true,
    image: IMG.artic[1], images: IMG.artic,
  },

  /* ===================================================
     SAMSUNG — WindFree® Comfort S2
     =================================================== */
  { id:'samsung-windfree-comfort-25', brand:'samsung', series:'WindFree® Comfort S2', model:'AR60F09C1AW',
    btu:8500, kw:2.5, energyCool:'A++', energyHeat:'A++', noiseIn:38, noiseOut:45, seer:7.9, scop:4.6,
    tech:['Inverter','R-32','WindFree™','Wi-Fi SmartThings'],
    features:['Tecnologia WindFree™ — sem correntes de ar frio','Filtro Easy Plus + Freeze Wash','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], image:IMG.samsungComfort[0], images:IMG.samsungComfort },
  { id:'samsung-windfree-comfort-35', brand:'samsung', series:'WindFree® Comfort S2', model:'AR60F12C1AW',
    btu:12000, kw:3.5, energyCool:'A++', energyHeat:'A++', noiseIn:40, noiseOut:46, seer:7.6, scop:4.6,
    tech:['Inverter','R-32','WindFree™','Wi-Fi SmartThings'],
    features:['Tecnologia WindFree™ — sem correntes de ar frio','Filtro Easy Plus + Freeze Wash','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], image:IMG.samsungComfort[0], images:IMG.samsungComfort },
  { id:'samsung-windfree-comfort-50', brand:'samsung', series:'WindFree® Comfort S2', model:'AR60F18C1AW',
    btu:17000, kw:5.0, energyCool:'A++', energyHeat:'A+', noiseIn:41, noiseOut:51, seer:7.2, scop:4.1,
    tech:['Inverter','R-32','WindFree™','Wi-Fi SmartThings'],
    features:['Tecnologia WindFree™ — sem correntes de ar frio','Filtro Easy Plus + Freeze Wash','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], image:IMG.samsungComfort[0], images:IMG.samsungComfort },
  { id:'samsung-windfree-comfort-65', brand:'samsung', series:'WindFree® Comfort S2', model:'AR60F24C1AW',
    btu:22000, kw:6.5, energyCool:'A++', energyHeat:'A+', noiseIn:45, noiseOut:54, seer:7.0, scop:4.3,
    tech:['Inverter','R-32','WindFree™','Wi-Fi SmartThings'],
    features:['Tecnologia WindFree™ — sem correntes de ar frio','Filtro Easy Plus + Freeze Wash','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Branco',hex:'#EFEFEF'}], image:IMG.samsungComfort[0], images:IMG.samsungComfort },

  /* ===================================================
     SAMSUNG — Cebu S2 (gama entrada com Wi-Fi)
     =================================================== */
  { id:'samsung-cebu-20', brand:'samsung', series:'Cebu S2', model:'AR50F07C1AH',
    btu:6800, kw:2.0, energyCool:'A++', energyHeat:'A+', noiseIn:37, noiseOut:45, seer:7.6, scop:4.2,
    tech:['Inverter','R-32','Wi-Fi SmartThings'],
    features:['Controlo Wi-Fi integrado (app SmartThings)','Filtro Easy Plus','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Champagne',hex:'#C8B89A'}], image:IMG.samsungCebu[0], images:IMG.samsungCebu },
  { id:'samsung-cebu-25', brand:'samsung', series:'Cebu S2', model:'AR50F09C1AH',
    btu:8500, kw:2.5, energyCool:'A++', energyHeat:'A+', noiseIn:37, noiseOut:45, seer:7.4, scop:4.2,
    tech:['Inverter','R-32','Wi-Fi SmartThings'],
    features:['Controlo Wi-Fi integrado (app SmartThings)','Filtro Easy Plus','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Champagne',hex:'#C8B89A'}], image:IMG.samsungCebu[0], images:IMG.samsungCebu },
  { id:'samsung-cebu-35', brand:'samsung', series:'Cebu S2', model:'AR50F12C1AH',
    btu:12000, kw:3.5, energyCool:'A++', energyHeat:'A+', noiseIn:38, noiseOut:46, seer:7.0, scop:4.2,
    tech:['Inverter','R-32','Wi-Fi SmartThings'],
    features:['Controlo Wi-Fi integrado (app SmartThings)','Filtro Easy Plus','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Champagne',hex:'#C8B89A'}], image:IMG.samsungCebu[0], images:IMG.samsungCebu },
  { id:'samsung-cebu-43', brand:'samsung', series:'Cebu S2', model:'AR50F15C1AH',
    btu:14700, kw:4.3, energyCool:'A++', energyHeat:'A+', noiseIn:41, noiseOut:48, seer:7.6, scop:4.4,
    tech:['Inverter','R-32','Wi-Fi SmartThings'],
    features:['Controlo Wi-Fi integrado (app SmartThings)','Filtro Easy Plus','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Champagne',hex:'#C8B89A'}], image:IMG.samsungCebu[0], images:IMG.samsungCebu },
  { id:'samsung-cebu-50', brand:'samsung', series:'Cebu S2', model:'AR50F18C1AH',
    btu:17000, kw:5.0, energyCool:'A++', energyHeat:'A+', noiseIn:41, noiseOut:51, seer:7.0, scop:4.1,
    tech:['Inverter','R-32','Wi-Fi SmartThings'],
    features:['Controlo Wi-Fi integrado (app SmartThings)','Filtro Easy Plus','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Champagne',hex:'#C8B89A'}], image:IMG.samsungCebu[0], images:IMG.samsungCebu },
  { id:'samsung-cebu-65', brand:'samsung', series:'Cebu S2', model:'AR50F24C1AH',
    btu:22000, kw:6.5, energyCool:'A++', energyHeat:'A+', noiseIn:45, noiseOut:54, seer:6.8, scop:4.3,
    tech:['Inverter','R-32','Wi-Fi SmartThings'],
    features:['Controlo Wi-Fi integrado (app SmartThings)','Filtro Easy Plus','Controlo Remoto Solar Cell','Compressor Duplo Rotativo','Compatível com Multi-Split FJM'],
    colors:[{name:'Champagne',hex:'#C8B89A'}], image:IMG.samsungCebu[0], images:IMG.samsungCebu },


];

/* =============================================
   HELPERS
   ============================================= */

const ENERGY_META = {
  'A+++': { cls: 'energy--appp', label: 'A+++' },
  'A++':  { cls: 'energy--app',  label: 'A++' },
  'A+':   { cls: 'energy--ap',   label: 'A+' },
  'A':    { cls: 'energy--a',    label: 'A' },
};

const BRAND_LABEL = { daikin: 'Daikin', bosch: 'Bosch', daitsu: 'Daitsu', samsung: 'Samsung', ariston: 'Ariston' };

const AC_ICON = `<svg viewBox="0 0 96 44" width="96" height="44" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
  <rect x="2" y="6" width="92" height="28" rx="5"/>
  <line x1="10" y1="15" x2="62" y2="15"/>
  <line x1="10" y1="20" x2="62" y2="20"/>
  <line x1="10" y1="25" x2="62" y2="25"/>
  <circle cx="76" cy="20" r="6"/>
  <line x1="2"  y1="34" x2="94" y2="34"/>
  <line x1="20" y1="34" x2="20" y2="40"/>
  <line x1="76" y1="34" x2="76" y2="40"/>
</svg>`;

/* Ícone do WhatsApp para os cartões dos catálogos */
const WA_PATH = 'M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z';
function waIcon(size) { return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="currentColor" aria-hidden="true"><path d="${WA_PATH}"/></svg>`; }

function energyBadge(cls) {
  if (!cls) return '';   /* classe ainda por confirmar → sem selo */
  const m = ENERGY_META[cls] || { cls: 'energy--a', label: cls };
  return `<span class="energy-badge ${m.cls}">${m.label}</span>`;
}

function formatBtu(btu) {
  return btu.toLocaleString('pt-PT') + ' BTU';
}

function kwStr(kw) {
  return kw.toFixed(1).replace('.', ',') + ' kW';
}

function btuLabel(btu) {
  return (btu / 1000) + 'k BTU';
}

/* =============================================
   GROUP BY SERIES
   ============================================= */

function groupBySeries(products) {
  const map = new Map();
  products.forEach(p => {
    const key = p.brand + '::' + p.series;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(p);
  });
  map.forEach(arr => arr.sort((a, b) => a.btu - b.btu));
  return [...map.values()];
}

function seriesKey(p) {
  return p.brand + '--' + p.series.toLowerCase().replace(/[\s/]+/g, '-');
}

/* =============================================
   SERIES CARD TEMPLATE
   ============================================= */
/* Link do WhatsApp com o modelo e a potência já escritos (mesma mensagem da janela de detalhes) */
function acWaLink(p) {
  return 'https://wa.me/351964501776?text=' + encodeURIComponent(
    `${tr('Olá ARTICOCLIMA! 👋')}\n` +
    `${tr('Tenho interesse no modelo')} ${BRAND_LABEL[p.brand]} ${p.series} ${p.model} (${formatBtu(p.btu)}).\n` +
    tr('Podiam dar-me mais informações e disponibilidade?')
  );
}

function seriesCardHTML(group, info) {
  const first = group[0];
  const sk = seriesKey(first);

  const btuPills = group.map((p, i) =>
    `<button class="btu-pill${i === 0 ? ' active' : ''}" data-sk="${sk}" data-idx="${i}">${btuLabel(p.btu)}</button>`
  ).join('');

  const hasColors = first.colors.length > 1;
  const colorDots = hasColors
    ? first.colors.map(c => `<span class="color-dot" style="background:${c.hex}" title="${c.name}"></span>`).join('')
    : '';

  const tagline = first.tech.map(x => `<span>${x}</span>`).join(' · ');

  /* Cartão com a informação sempre à vista (igual ao das bombas de calor e dos painéis solares) */
  if (info) {
    const badges = (first.isNew || first.notice) ? `
        <div class="badge-new-row">
          ${first.isNew ? `<span class="badge-new">Novo Modelo</span>
          ${first.compareWith ? `<button class="badge-whats-new" data-compare="${sk}">O que tem de novo?</button>` : ''}` : ''}
          ${first.notice ? `<span class="badge-notice">${first.notice}</span>` : ''}
        </div>` : '';
    return `
    <article class="series-card series-card--info" data-brand="${first.brand}" data-btus="${group.map(p => p.btu).join(',')}" data-sk="${sk}">
      <div class="series-card__img">${badges}
        <button class="sc-compare-btn" data-sk="${sk}">+ Comparar</button>
        <img src="${first.image}" alt="${BRAND_LABEL[first.brand]} ${first.series}" class="series-card__photo" onload="this.nextElementSibling.style.display='none'" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="series-card__fallback" style="display:none">${AC_ICON}</div>
      </div>
      <div class="series-card__info">
        <span class="series-card__brand">${BRAND_LABEL[first.brand]}</span>
        <h3 class="series-card__name">${first.series}</h3>
        <p class="series-card__tagline">${tagline}</p>
        <div class="series-card__meta">
          <span id="sc-energy-${sk}">${energyBadge(first.energyCool)}</span>
          <div class="btu-pills">${btuPills}</div>
        </div>${hasColors ? `
        <div class="series-card__color-row">
          <span class="series-card__color-label">Cores</span>
          <div class="series-card__color-dots">${colorDots}</div>
        </div>` : ''}
        <div class="series-card__footer">
          <button class="btn btn--primary btn--sm sc-detail-btn" data-sk="${sk}" data-idx="0">Ver detalhes →</button>
          <a class="series-card__quote" id="sc-quote-${sk}" href="${acWaLink(first)}" target="_blank" rel="noopener">${waIcon(15)} Pedir orçamento →</a>
        </div>
      </div>
    </article>`;
  }

  return `
    <article class="series-card" data-brand="${first.brand}" data-btus="${group.map(p => p.btu).join(',')}" data-sk="${sk}">
      <div class="series-card__img">
        ${(first.isNew || first.notice) ? `
          <div class="badge-new-row">
            ${first.isNew ? `<span class="badge-new">Novo Modelo</span>
            ${first.compareWith ? `<button class="badge-whats-new" data-compare="${sk}">O que tem de novo?<\/button>` : ''}` : ''}
            ${first.notice ? `<span class="badge-notice">${first.notice}</span>` : ''}
          </div>` : ''}
        <img src="${first.image}" alt="${BRAND_LABEL[first.brand]} ${first.series}" class="series-card__photo" onerror="this.style.display='none'">
        <div class="series-card__fallback">${AC_ICON}</div>
        <div class="series-card__img-overlay">
          <div class="series-card__img-overlay-left">
            <span class="series-card__brand">${BRAND_LABEL[first.brand]}</span>
            <h3 class="series-card__name">${first.series}</h3>
          </div>
          <span id="sc-energy-${sk}">${energyBadge(first.energyCool)}</span>
          <p class="series-card__tagline">${tagline}</p>
          <div class="series-card__btu-section">
            <span class="series-card__btu-label">Potência disponível</span>
            <div class="btu-pills">${btuPills}</div>
          </div>
          ${hasColors ? `
          <div class="series-card__color-row">
            <span class="series-card__color-label">Cores</span>
            <div class="series-card__color-dots">${colorDots}</div>
          </div>` : ''}
          <div class="series-card__footer">
            <button class="btn btn--primary btn--sm sc-detail-btn" data-sk="${sk}" data-idx="0">Ver detalhes →</button>
            <button class="sc-compare-btn" data-sk="${sk}">+ Comparar</button>
          </div>
        </div>
      </div>
      <div class="series-card__body"></div>
    </article>`;
}

/* =============================================
   MODAL TEMPLATE
   ============================================= */
function modalHTML(p) {
  /* gallery: use colorGallery[first color] or images or fallback to single image */
  const initGallery = (p.colorGallery && p.colors[0])
    ? (p.colorGallery[p.colors[0].name] || p.images || [p.image])
    : (p.images || [p.image]);

  const colorSwatches = p.colors.map((c, i) => `
    <button class="cswatch ${i === 0 ? 'active' : ''}"
      style="background:${c.hex}"
      title="${c.name}"
      data-color="${c.name}">
    </button>`).join('');

  const thumbsHTML = initGallery.map((src, i) => `
    <button class="modal__thumb${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Foto ${i + 1}">
      <img src="${src}" alt="Foto ${i + 1}" loading="lazy">
    </button>`).join('');

  const featureList = p.features.map(f => `<li>${f}</li>`).join('');
  const techTags = p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('');

  const waMsg = encodeURIComponent(
    `${tr('Olá ARTICOCLIMA! 👋')}\n` +
    `${tr('Tenho interesse no modelo')} ${BRAND_LABEL[p.brand]} ${p.series} ${p.model} (${formatBtu(p.btu)}).\n` +
    tr('Podiam dar-me mais informações e disponibilidade?')
  );

  return `
    <div class="modal__layout">
      <div class="modal__img-col">
        <div class="modal__img-wrap brand-bg--white" id="modalImgWrap">
          <img src="${initGallery[0]}" alt="${BRAND_LABEL[p.brand]} ${p.series} ${p.model}" id="modalImg" onerror="this.style.display='none'" style="cursor:zoom-in">
          <div class="product-card__fallback modal__fallback">${AC_ICON}</div>
          <button class="modal__zoom-btn" id="modalZoomBtn" aria-label="Ampliar imagem">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </button>
        </div>
        ${initGallery.length > 1 ? `
        <div class="modal__thumbs" id="modalThumbs">${thumbsHTML}</div>` : ''}
      </div>

      <div class="modal__info-col">
        <div class="modal__header-row">
          <div class="modal__title-block">
            <p class="modal__brand-name">${BRAND_LABEL[p.brand]}</p>
            <p class="modal__series-name">${p.series}</p>
            <h2 class="modal__model-name">${p.model}</h2>
          </div>
          <div class="modal__energy-row">
            <div class="modal__energy-item">
              ${energyBadge(p.energyCool)}
              <span>Arrefecimento</span>
            </div>
            <div class="modal__energy-item">
              ${energyBadge(p.energyHeat)}
              <span>Aquecimento</span>
            </div>
          </div>
        </div>

        <div class="modal__details-grid">
          <div class="modal__specs">
            <div class="spec-row">
              <span class="spec-row__label">Potência</span>
              <span class="spec-row__val">${kwStr(p.kw)} · ${formatBtu(p.btu)}</span>
            </div>
            <div class="spec-row">
              <span class="spec-row__label">Ruído interior</span>
              <span class="spec-row__val">${p.noiseIn} dB(A)</span>
            </div>
            <div class="spec-row">
              <span class="spec-row__label">Ruído exterior</span>
              <span class="spec-row__val">${p.noiseOut} dB(A)</span>
            </div>
            <div class="spec-row">
              <span class="spec-row__label">Tecnologia</span>
              <span class="spec-row__val tech-row">${techTags}</span>
            </div>
          </div>
          <div class="modal__features-col">
            <div class="modal__features">
              <p class="modal__features-label">Características</p>
              <ul>${featureList}</ul>
            </div>
            ${p.awards ? `
            <div class="modal__awards">
              <div class="modal__awards-grid">
                ${p.awards.map((src, i, arr) => `<img src="${src}" alt="Prémio" class="award-img${(arr.length % 2 !== 0 && i === arr.length - 1) ? ' award-img--wide' : ''}">`).join('')}
              </div>
            </div>` : ''}
          </div>
        </div>

        ${p.colors.length > 1 ? `
        <div class="modal__color-section">
          <p class="modal__color-label">Cores disponíveis</p>
          <div class="modal__color-swatches">${colorSwatches}</div>
        </div>` : ''}

        ${p.brand === 'daitsu' ? `
        <div class="modal__video">
          <iframe src="https://www.youtube.com/embed/cKnXyHA9D9E"
            title="Daitsu ARTIC Plus — Vídeo Promocional"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy" frameborder="0"></iframe>
        </div>` : ''}

        ${p.brand === 'samsung' ? `
        <div class="modal__video">
          <iframe src="https://www.youtube.com/embed/t8bPYmTbTuM"
            title="Samsung WindFree™ — Vídeo Promocional"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen loading="lazy" frameborder="0"></iframe>
        </div>` : ''}

        <div class="modal__cta">
          <div class="modal__btn-row">
            <a href="index.html#contacto" class="btn btn--primary modal-close-trigger">Pedir Orçamento →</a>
            <a href="https://wa.me/351964501776?text=${waMsg}" target="_blank" rel="noopener" class="btn btn--whatsapp">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>`;
}

/* =============================================
   CATALOG INIT
   ============================================= */
(function initCatalog() {
  const grid      = document.getElementById('catalogGrid');
  const modal     = document.getElementById('catalogModal');
  const modalBody = document.getElementById('modalBody');
  const closeBtn  = document.getElementById('modalClose');
  const brandTabs = document.querySelectorAll('.ctab');
  const btuSel    = document.getElementById('btuFilter');

  if (!grid) return;

  /* Uma fila por marca: a grelha deixa de deslizar como um todo; cada fila desliza sozinha */
  grid.classList.add('catalog__grid--rows');
  grid.parentElement.classList.add('catalog__scroll-wrap--rows');
  const BRAND_ORDER = [...brandTabs].map(t => t.dataset.brand).filter(b => b !== 'all');

  function rowHTML(brand, groups) {
    const n = groups.length;
    return `
      <section class="catalog-row" data-brand="${brand}">
        <div class="catalog-row__head">
          <h2 class="catalog-row__title">${BRAND_LABEL[brand] || brand}</h2>
          <span class="catalog-row__count">${n} <span>${n === 1 ? 'modelo' : 'modelos'}</span></span>
        </div>
        <div class="catalog-row__wrap">
          <button class="catalog__arrow-btn catalog__arrow-btn--left catalog-row__arrow" data-dir="-1" aria-label="Modelos anteriores" hidden>‹</button>
          <div class="catalog-row__track">${groups.map(g => seriesCardHTML(g, true)).join('')}</div>
          <button class="catalog__arrow-btn catalog__arrow-btn--right catalog-row__arrow" data-dir="1" aria-label="Ver mais modelos" hidden>›</button>
        </div>
      </section>`;
  }

  /* Setas só quando há mais modelos para esse lado */
  function updateRowArrows(row) {
    const t = row.querySelector('.catalog-row__track');
    const [l, r] = row.querySelectorAll('.catalog-row__arrow');
    const max = t.scrollWidth - t.clientWidth;
    l.hidden = t.scrollLeft <= 4;
    r.hidden = max <= 4 || t.scrollLeft >= max - 4;
  }

  const allGroups = groupBySeries(PRODUCTS);
  let activeBrand = 'all';
  let activeBtu   = 'all';

  /* ---- Compare state ---- */
  const compareItems = []; // { group, btuidx }

  function syncCompareButtons() {
    grid.querySelectorAll('.sc-compare-btn').forEach(btn => {
      const inList = compareItems.some(i => seriesKey(i.group[0]) === btn.dataset.sk);
      btn.classList.toggle('active', inList);
      btn.textContent = inList ? '✓ Adicionado' : '+ Comparar';
      btn.disabled = !inList && compareItems.length >= 4;
    });
  }

  function addToCompare(sk) {
    if (compareItems.some(i => seriesKey(i.group[0]) === sk)) return;
    if (compareItems.length >= 4) return;
    const group = allGroups.find(g => seriesKey(g[0]) === sk);
    if (!group) return;
    const detailBtn = grid.querySelector(`.sc-detail-btn[data-sk="${sk}"]`);
    const btuidx = detailBtn ? parseInt(detailBtn.dataset.idx, 10) : 0;
    compareItems.push({ group, btuidx });
    syncCompareButtons();
    renderCompareBar();
  }

  function removeFromCompare(sk) {
    const idx = compareItems.findIndex(i => seriesKey(i.group[0]) === sk);
    if (idx !== -1) compareItems.splice(idx, 1);
    syncCompareButtons();
    renderCompareBar();
  }

  function renderCompareBar() {
    const bar = document.getElementById('compareBar');
    if (!bar) return;
    const count = compareItems.length;
    if (count === 0) { bar.classList.remove('visible'); return; }
    bar.classList.add('visible');
    const thumbs = compareItems.map(item => {
      const p = item.group[item.btuidx];
      const sk = seriesKey(p);
      return `<div class="cbar__thumb">
        <img src="${p.image}" alt="${p.series}" onerror="this.style.display='none'">
        <button class="cbar__thumb-remove" data-sk="${sk}" aria-label="Remover">✕</button>
      </div>`;
    }).join('');
    bar.innerHTML = `<div class="cbar__inner container">
      <div class="cbar__thumbs">${thumbs}</div>
      <div class="cbar__actions">
        <span class="cbar__count">${count}/4 <span>selecionados</span></span>
        <button class="btn btn--primary btn--sm" id="openCmpBtn"${count < 2 ? ' disabled' : ''}>Comparar →</button>
        <button class="cbar__clear">Limpar</button>
      </div>
    </div>`;
    bar.querySelectorAll('.cbar__thumb-remove').forEach(b =>
      b.addEventListener('click', e => { e.stopPropagation(); removeFromCompare(b.dataset.sk); })
    );
    bar.querySelector('#openCmpBtn')?.addEventListener('click', openFullCompare);
    bar.querySelector('.cbar__clear')?.addEventListener('click', () => {
      compareItems.length = 0;
      syncCompareButtons();
      renderCompareBar();
    });
  }

  /* ---- Full Compare Modal ---- */
  function openFullCompare() {
    const cfm = document.getElementById('compareFullModal');
    if (!cfm) return;
    renderCompareTable();
    cfm.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeFullCompare() {
    const cfm = document.getElementById('compareFullModal');
    if (!cfm) return;
    cfm.classList.remove('open');
    document.body.style.overflow = '';
  }

  function renderCompareTable() {
    const cfm = document.getElementById('compareFullModal');
    if (!cfm) return;
    const items = compareItems;

    const headerCols = items.map(item => {
      const p = item.group[item.btuidx];
      const sk = seriesKey(p);
      return `<th>
        <div class="cmp-col-hdr">
          <div class="cmp-col-img"><img src="${p.image}" alt="${p.series}" onerror="this.style.display='none'"></div>
          <div class="cmp-col-name">${BRAND_LABEL[p.brand]}<br><strong>${p.series}</strong></div>
          <button class="cmp-col-remove" data-sk="${sk}" aria-label="Remover">✕</button>
        </div>
      </th>`;
    }).join('');

    const specRows = [
      { label: 'Modelo / Potência', fn: (p, item) => {
        const sk = seriesKey(p);
        const opts = item.group.map((g, i) =>
          `<option value="${i}"${i === item.btuidx ? ' selected' : ''}>${btuLabel(g.btu)} — ${g.model}</option>`
        ).join('');
        return `<select class="cmp-btu-sel" data-sk="${sk}">${opts}</select>`;
      }},
      { label: 'Potência',              fn: p => `${p.btu.toLocaleString('pt-PT')} BTU · ${p.kw} kW` },
      { label: 'Classe energética (arref.)', fn: p => energyBadge(p.energyCool) },
      { label: 'Classe energética (aquec.)', fn: p => energyBadge(p.energyHeat) },
      { label: 'Ruído interior',        fn: p => `${p.noiseIn} dB(A)` },
      { label: 'Ruído exterior',        fn: p => `${p.noiseOut} dB(A)` },
      { label: 'Tecnologia',            fn: p => p.tech.join('<br>') },
      { label: 'Características',       fn: p => p.features.map(f => `• <span>${f}</span>`).join('<br>') },
    ];

    const rows = specRows.map(row => {
      const cells = items.map(item => `<td>${row.fn(item.group[item.btuidx], item)}</td>`).join('');
      return `<tr><th class="cmp-row-label">${row.label}</th>${cells}</tr>`;
    }).join('');

    const ctaRow = `<tr class="cmp-cta-row"><th></th>${items.map(() =>
      `<td><a href="index.html#contacto" class="btn btn--primary btn--sm">Pedir orçamento →</a></td>`
    ).join('')}</tr>`;

    cfm.querySelector('.cfm-table-wrap').innerHTML = `
      <table class="cfm-table">
        <thead><tr><th></th>${headerCols}</tr></thead>
        <tbody>${rows}${ctaRow}</tbody>
      </table>`;

    cfm.querySelectorAll('.cmp-btu-sel').forEach(sel => {
      sel.addEventListener('change', () => {
        const item = compareItems.find(i => seriesKey(i.group[0]) === sel.dataset.sk);
        if (item) { item.btuidx = parseInt(sel.value); renderCompareTable(); }
      });
    });
    cfm.querySelectorAll('.cmp-col-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        removeFromCompare(btn.dataset.sk);
        if (compareItems.length === 0) closeFullCompare();
        else renderCompareTable();
      });
    });
  }

  /* ---- Render ---- */
  function render() {
    const filtered = allGroups.filter(group => {
      const brandOk = activeBrand === 'all' || group[0].brand === activeBrand;
      const btuOk   = activeBtu  === 'all' || group.some(p => p.btu === parseInt(activeBtu, 10));
      return brandOk && btuOk;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="catalog__empty">Nenhum modelo encontrado com os filtros selecionados.</p>`;
      return;
    }
    const order = [...new Set([...BRAND_ORDER, ...filtered.map(g => g[0].brand)])];
    grid.innerHTML = order.map(b => {
      const gs = filtered.filter(g => g[0].brand === b);
      return gs.length ? rowHTML(b, gs) : '';
    }).join('');
    syncCompareButtons();
    requestAnimationFrame(() => grid.querySelectorAll('.catalog-row').forEach(updateRowArrows));
  }

  /* ---- Card interactions (event delegation) ---- */
  grid.addEventListener('click', e => {
    /* Setas de cada fila */
    const arrow = e.target.closest('.catalog-row__arrow');
    if (arrow) {
      const track = arrow.parentElement.querySelector('.catalog-row__track');
      const card = track.querySelector('.series-card');
      track.scrollBy({ left: Number(arrow.dataset.dir) * (card ? card.offsetWidth + 20 : 340), behavior: 'smooth' });
      return;
    }

    /* Clicar na foto abre os detalhes da potência escolhida */
    const photo = e.target.closest('.series-card--info .series-card__img');
    if (photo && !e.target.closest('button, a')) {
      const btn = photo.closest('.series-card').querySelector('.sc-detail-btn');
      const group = allGroups.find(g => seriesKey(g[0]) === btn.dataset.sk);
      if (group) openModal(group[parseInt(btn.dataset.idx, 10)].id);
      return;
    }

    /* Mobile: tap on card toggles the description overlay */
    if (window.matchMedia('(max-width: 720px)').matches) {
      const card = e.target.closest('.series-card');
      if (card && !e.target.closest('a, button, .color-dot')) {
        const wasTapped = card.classList.contains('is-tapped');
        grid.querySelectorAll('.series-card.is-tapped').forEach(c => c.classList.remove('is-tapped'));
        if (!wasTapped) card.classList.add('is-tapped');
        return;
      }
    }

    /* Compare button */
    const cmpBtn = e.target.closest('.sc-compare-btn');
    if (cmpBtn) {
      e.stopPropagation();
      const sk = cmpBtn.dataset.sk;
      if (compareItems.some(i => seriesKey(i.group[0]) === sk)) removeFromCompare(sk);
      else addToCompare(sk);
      return;
    }

    /* BTU pill */
    const pill = e.target.closest('.btu-pill');
    if (pill) {
      e.stopPropagation();
      const sk  = pill.dataset.sk;
      const idx = parseInt(pill.dataset.idx, 10);
      const group = allGroups.find(g => seriesKey(g[0]) === sk);
      if (!group) return;
      const p = group[idx];

      grid.querySelectorAll(`.btu-pill[data-sk="${sk}"]`).forEach(b => b.classList.remove('active'));
      pill.classList.add('active');


      const energyEl = document.getElementById(`sc-energy-${sk}`);
      if (energyEl) energyEl.innerHTML = energyBadge(p.energyCool);

      const detailBtn = grid.querySelector(`.sc-detail-btn[data-sk="${sk}"]`);
      if (detailBtn) detailBtn.dataset.idx = idx;

      /* "Pedir orçamento" passa a levar a potência escolhida */
      const quote = document.getElementById(`sc-quote-${sk}`);
      if (quote) quote.href = acWaLink(p);
      return;
    }

    /* "O que tem de novo?" button */
    const whatsNewBtn = e.target.closest('.badge-whats-new');
    if (whatsNewBtn) {
      e.stopPropagation();
      const sk = whatsNewBtn.dataset.compare;
      const group = allGroups.find(g => seriesKey(g[0]) === sk);
      if (group) openCompareModal(group[0]);
      return;
    }

    /* Detail button */
    const detailBtn = e.target.closest('.sc-detail-btn');
    if (detailBtn) {
      e.stopPropagation();
      const sk  = detailBtn.dataset.sk;
      const idx = parseInt(detailBtn.dataset.idx, 10);
      const group = allGroups.find(g => seriesKey(g[0]) === sk);
      if (group) openModal(group[idx].id);
      return;
    }

  });

  /* Setas das filas: atualizar ao deslizar e ao mudar o tamanho da janela */
  grid.addEventListener('scroll', e => { const row = e.target.closest && e.target.closest('.catalog-row'); if (row) updateRowArrows(row); }, true);
  window.addEventListener('resize', () => grid.querySelectorAll('.catalog-row').forEach(updateRowArrows));

  /* ---- Filters ---- */
  brandTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      brandTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeBrand = tab.dataset.brand;
      render();
    });
  });

  btuSel.addEventListener('change', () => {
    activeBtu = btuSel.value;
    render();
  });

  /* ---- Auto-filter from URL param (?brand=daikin#catalogo) ---- */
  const urlBrand = new URLSearchParams(location.search).get('brand');
  if (urlBrand) {
    const tab = [...brandTabs].find(t => t.dataset.brand === urlBrand);
    if (tab) {
      brandTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeBrand = urlBrand;
      render();
    }
  }

  /* ---- Modal ---- */
  function openModal(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;

    modalBody.innerHTML = modalHTML(p);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';

    /* gallery state */
    let currentGallery = (p.colorGallery && p.colors[0])
      ? (p.colorGallery[p.colors[0].name] || p.images || [p.image])
      : (p.images || [p.image]);
    let currentIdx = 0;

    const modalImg   = document.getElementById('modalImg');
    const modalThumbs = document.getElementById('modalThumbs');

    /* switch to photo by index */
    function switchToIdx(idx) {
      currentIdx = idx;
      modalImg.src = currentGallery[idx];
      modalImg.style.display = '';
      if (modalThumbs) {
        modalThumbs.querySelectorAll('.modal__thumb').forEach((t, i) => {
          t.classList.toggle('active', i === idx);
        });
      }
    }

    /* rebuild thumbnails when color changes */
    function rebuildThumbs(gallery) {
      currentGallery = gallery;
      currentIdx = 0;
      modalImg.src = gallery[0];
      modalImg.style.display = '';
      if (modalThumbs) {
        modalThumbs.innerHTML = gallery.map((src, i) => `
          <button class="modal__thumb${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Foto ${i + 1}">
            <img src="${src}" alt="Foto ${i + 1}" loading="lazy">
          </button>`).join('');
        bindThumbClicks();
      }
    }

    function bindThumbClicks() {
      if (!modalThumbs) return;
      modalThumbs.querySelectorAll('.modal__thumb').forEach(thumb => {
        thumb.addEventListener('click', () => switchToIdx(parseInt(thumb.dataset.idx, 10)));
      });
    }
    bindThumbClicks();

    /* lightbox */
    function openLightbox(startIdx) {
      let lbIdx = startIdx;
      const lb = document.createElement('div');
      lb.className = 'gal-lb-overlay';
      lb.innerHTML = `
        <button class="gal-lb-close" aria-label="Fechar">✕</button>
        <button class="gal-lb-prev" aria-label="Anterior">&#8249;</button>
        <img class="gal-lb-img" src="${currentGallery[lbIdx]}" alt="">
        <button class="gal-lb-next" aria-label="Seguinte">&#8250;</button>
        <span class="gal-lb-counter">${lbIdx + 1} / ${currentGallery.length}</span>`;
      document.body.appendChild(lb);

      const lbImg    = lb.querySelector('.gal-lb-img');
      const counter  = lb.querySelector('.gal-lb-counter');

      function goTo(idx) {
        lbIdx = (idx + currentGallery.length) % currentGallery.length;
        lbImg.src = currentGallery[lbIdx];
        counter.textContent = `${lbIdx + 1} / ${currentGallery.length}`;
      }

      if (currentGallery.length <= 1) {
        lb.querySelector('.gal-lb-prev').style.display = 'none';
        lb.querySelector('.gal-lb-next').style.display = 'none';
        lb.querySelector('.gal-lb-counter').style.display = 'none';
      }

      lb.querySelector('.gal-lb-close').addEventListener('click', () => lb.remove());
      lb.querySelector('.gal-lb-prev').addEventListener('click', e => { e.stopPropagation(); goTo(lbIdx - 1); });
      lb.querySelector('.gal-lb-next').addEventListener('click', e => { e.stopPropagation(); goTo(lbIdx + 1); });
      lb.addEventListener('click', e => { if (e.target === lb) lb.remove(); });

      function lbKey(e) {
        if (!document.body.contains(lb)) { document.removeEventListener('keydown', lbKey); return; }
        if (e.key === 'ArrowLeft')  goTo(lbIdx - 1);
        else if (e.key === 'ArrowRight') goTo(lbIdx + 1);
        else if (e.key === 'Escape') { lb.remove(); document.removeEventListener('keydown', lbKey); }
      }
      document.addEventListener('keydown', lbKey);
    }

    /* zoom button + main image click → lightbox */
    const zoomBtn = document.getElementById('modalZoomBtn');
    if (zoomBtn) zoomBtn.addEventListener('click', () => openLightbox(currentIdx));
    if (modalImg) modalImg.addEventListener('click', () => openLightbox(currentIdx));

    /* color swatches → switch gallery + update price */
    modalBody.querySelectorAll('.cswatch').forEach(sw => {
      sw.addEventListener('click', () => {
        modalBody.querySelectorAll('.cswatch').forEach(s => s.classList.remove('active'));
        sw.classList.add('active');
        const colorName = sw.dataset.color;
        if (p.colorGallery && p.colorGallery[colorName]) {
          rebuildThumbs(p.colorGallery[colorName]);
        }
      });
    });

    modal.querySelector('.modal__overlay').addEventListener('click', closeModal);
    modalBody.querySelectorAll('.modal-close-trigger').forEach(el => {
      el.addEventListener('click', closeModal);
    });
  }

  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeCompareModal(); } });

  /* ---- Compare Modal ---- */
  const compareModal = document.getElementById('compareModal');
  function openCompareModal(first) {
    const cw = first.compareWith;
    if (!cw) return;
    compareModal.querySelector('.cmp-title').textContent = `${first.series} vs ${cw.title}`;
    compareModal.querySelector('.cmp-tbody').innerHTML = cw.rows.map(r =>
      `<tr><td>${r[0]}</td><td>${r[1]}</td><td class="cmp-highlight">${r[2]}</td></tr>`
    ).join('');
    compareModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeCompareModal() {
    compareModal.classList.remove('open');
    document.body.style.overflow = '';
  }
  compareModal.querySelector('.cmp-overlay').addEventListener('click', closeCompareModal);
  compareModal.querySelector('.cmp-close').addEventListener('click', closeCompareModal);

  /* ---- Full Compare Modal wiring ---- */
  const compareFullModal = document.getElementById('compareFullModal');
  if (compareFullModal) {
    compareFullModal.querySelector('.cfm-overlay').addEventListener('click', closeFullCompare);
    compareFullModal.querySelector('.cfm-close').addEventListener('click', closeFullCompare);
  }

  /* ---- Init ---- */
  render();
})();

/* =============================================
   SOLAR AQS — PRODUCTS
   ============================================= */
const SOLAR_ICON = `<svg viewBox="0 0 96 96" width="48" height="48" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="4" stroke-linecap="round">
  <circle cx="48" cy="48" r="16"/>
  <line x1="48" y1="8"  x2="48" y2="22"/>
  <line x1="48" y1="74" x2="48" y2="88"/>
  <line x1="8"  y1="48" x2="22" y2="48"/>
  <line x1="74" y1="48" x2="88" y2="48"/>
  <line x1="22" y1="22" x2="31" y2="31"/>
  <line x1="65" y1="65" x2="74" y2="74"/>
  <line x1="74" y1="22" x2="65" y2="31"/>
  <line x1="31" y1="65" x2="22" y2="74"/>
</svg>`;

const SOLAR_PRODUCTS = [
  /* ---- BOSCH Solar FCC 220 Circuito Forçado ---- */
  {
    id: 'bosch-solar-fcc-forcado-300',
    brand: 'bosch', series: 'Solar FCC 220 Forçado', model: 'FCC 220 Kit Forçado 300L',
    capacity: 300, energyClass: 'A++',
    image: 'assets/products/bosch-solar-fcc-forcado.jpg',
    images: ['assets/products/bosch-solar-fcc-forcado.jpg'],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: 'Coletor plano · Circuito forçado',
    features: [
      '2× Coletor plano FCC 220-2V CTE (4,04 m² captação)',
      'Depósito inox W 300 EP C com serpentina',
      'Controlador solar B-SOL100-2',
      'Bomba de circulação forçada integrada',
      'Resistência elétrica de apoio 2000W',
      'Vasos de expansão solar e sanitário incluídos',
      'Líquido solar e acessórios de ligação incluídos',
    ],
    specs: [
      { label: 'Volume', val: '300 L' },
      { label: 'Coletores', val: '2 painéis planos FCC 220-2V' },
      { label: 'Área captação', val: '4,04 m²' },
      { label: 'Controlador', val: 'B-SOL100-2' },
      { label: 'Apoio elétrico', val: '2000 W' },
      { label: 'Circulação', val: 'Forçada (bomba)' },
    ],
  },
  {
    id: 'bosch-solar-fcc-forcado-500',
    brand: 'bosch', series: 'Solar FCC 220 Forçado', model: 'FCC 220 Kit Forçado 500L',
    capacity: 500, energyClass: 'A++',
    image: 'assets/products/bosch-solar-fcc-forcado.jpg',
    images: ['assets/products/bosch-solar-fcc-forcado.jpg'],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: 'Coletor plano · Circuito forçado',
    features: [
      '3× Coletor plano FCC 220-2V CTE (6,06 m² captação)',
      'Depósito inox W 500 EP C com serpentina',
      'Controlador solar B-SOL100-2',
      'Bomba de circulação forçada integrada',
      'Resistência elétrica de apoio 2000W',
      'Vasos de expansão solar (50L) e sanitário (50L) incluídos',
      'Líquido solar e acessórios de ligação incluídos',
    ],
    specs: [
      { label: 'Volume', val: '500 L' },
      { label: 'Coletores', val: '3 painéis planos FCC 220-2V' },
      { label: 'Área captação', val: '6,06 m²' },
      { label: 'Controlador', val: 'B-SOL100-2' },
      { label: 'Apoio elétrico', val: '2000 W' },
      { label: 'Circulação', val: 'Forçada (bomba)' },
    ],
  },

  /* ---- BOSCH Solar FCC 220 Termossifão ---- */
  {
    id: 'bosch-solar-fcc-150',
    brand: 'bosch', series: 'Solar FCC 220', model: 'FCC 220 Kit 150L',
    capacity: 150, energyClass: 'A++',
    image: 'assets/products/bosch-solar-fcc-150.webp',
    images: ['assets/products/bosch-solar-fcc-150.webp'],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: 'Coletor plano · Termossifão',
    features: ['Coletor plano FCC 220-2V de alta eficiência', 'Depósito 150 L', 'Kit completo de instalação', 'Proteção antibacteriana (55°C)'],
    specs: [{ label: 'Volume', val: '150 L' }, { label: 'Coletores', val: '1 painel plano' }, { label: 'Área captação', val: '2,02 m²' }, { label: 'Pressão máx.', val: '6 bar' }],
  },
  {
    id: 'bosch-solar-fcc-200',
    brand: 'bosch', series: 'Solar FCC 220', model: 'FCC 220 Kit 200L',
    capacity: 200, energyClass: 'A++',
    image: 'assets/products/bosch-solar-fcc-200.webp',
    images: ['assets/products/bosch-solar-fcc-200.webp'],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: 'Coletor plano · Termossifão',
    features: ['Coletor plano FCC 220-2V de alta eficiência', 'Depósito 200 L', 'Kit completo de instalação', 'Proteção antibacteriana (55°C)'],
    specs: [{ label: 'Volume', val: '200 L' }, { label: 'Coletores', val: '2 painéis planos' }, { label: 'Área captação', val: '3,84 m²' }, { label: 'Pressão máx.', val: '6 bar' }],
  },
  {
    id: 'bosch-solar-fcc-300',
    brand: 'bosch', series: 'Solar FCC 220', model: 'FCC 220 Kit 300L',
    capacity: 300, energyClass: 'A++',
    image: 'assets/products/bosch-solar-fcc-300.webp',
    images: ['assets/products/bosch-solar-fcc-300.webp'],
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: 'Coletor plano · Termossifão',
    features: ['Coletor plano FCC 220-2V de alta eficiência', 'Depósito 300 L', 'Kit completo de instalação', 'Proteção antibacteriana (55°C)'],
    specs: [{ label: 'Volume', val: '300 L' }, { label: 'Coletores', val: '3 painéis planos' }, { label: 'Área captação', val: '5,76 m²' }, { label: 'Pressão máx.', val: '6 bar' }],
  },

  /* ---- ARISTON Kairos GR2 Termossifão (150/200 L: 1 coletor · 300 L: 2 coletores) ---- */
  kairosGR2(150),
  kairosGR2(200),
  kairosGR2(300),
];

/* Ariston Kairos Thermo GR-2 — fotos das páginas Leroy Merlin escolhidas pelo Fabio.
   Dados: página oficial Ariston (ariston.com/en-sa, Kairos Thermo GR-2: modelos 200-1 e 300-2;
   o 150 L não aparece lá). Classe energética por confirmar → ainda sem selo de eficiência
   (a Leroy Merlin tem dados contraditórios: A+ nas versões TI, C nas TP de 200/300 L).
   Nota: é chamada dentro de SOLAR_PRODUCTS (antes desta linha), por isso não pode usar
   constantes de fora declaradas aqui em baixo — tudo fica dentro da função. */
function kairosGR2(cap) {
  const KAIROS_AREA = { 200: '2,04 m²', 300: '4,08 m²' };   /* área bruta total dos coletores (oficial) */
  const dois = cap >= 300;
  const imgs = dois
    ? ['assets/products/ariston-solar-2-paineis.jpg']
    : ['assets/products/ariston-solar-1-painel.jpg', 'assets/products/ariston-solar-1-painel-2.jpg'];
  const specs = [
    { label: 'Volume', val: cap + ' L' },
    { label: 'Coletores', val: dois ? '2 painéis planos' : '1 painel plano' },
  ];
  if (KAIROS_AREA[cap]) specs.push({ label: 'Área captação', val: KAIROS_AREA[cap] });
  specs.push(
    { label: 'Instalação', val: 'Telhado plano ou inclinado' },
    { label: 'Circulação', val: 'Natural (termossifão)' },
  );
  return {
    id: 'ariston-kairos-gr2-' + cap,
    brand: 'ariston', series: 'Kairos Thermo GR-2', model: 'Kairos Thermo GR-2 ' + cap,
    capacity: cap,
    image: imgs[0], images: imgs,
    tagline: 'Coletor plano · Termossifão',
    features: [
      'Circulação natural (termossifão): funciona sem bomba nem controlador',
      dois ? '2 coletores planos' : '1 coletor plano',
      'Sistema indireto: o circuito solar é fechado e separado da água da casa',
      'Absorvedor com tratamento seletivo: 95% de absorção',
      'Certificação Solar Keymark do sistema completo',
      'Depósito horizontal montado por cima do coletor',
      'Versões para telhado plano (TP) e telhado inclinado (TI)',
    ],
    specs,
  };
}

/* =============================================
   BOMBAS DE CALOR AQS — PRODUCTS
   ============================================= */

/* Bosch Compress 5000 DW — tabela Bosch água quente (jul. 2023) */
const C5000_IMG_MURAL = ['assets/products/bosch-compress5000-mural.jpg', 'assets/products/bosch-compress5000-mural-2.jpg'];
const C5000_IMG_CHAO  = ['assets/products/bosch-compress5000-chao-1.jpg', 'assets/products/bosch-compress5000-chao-2.jpg', 'assets/products/bosch-compress5000-chao-3.jpg', 'assets/products/bosch-compress5000-chao-ambiente.jpg'];

function compress5000(model, cap, inst, perfil, cop, dims, serpentina) {
  const chao = inst === 'Chão';
  const features = [
    'Tudo num só aparelho — sem unidade exterior',
    chao ? (cap >= 260 ? 'Instalação de chão — grande capacidade' : 'Instalação de chão — capacidade familiar') : 'Instalação de parede — ideal para espaços reduzidos',
    ...(serpentina ? ['Serpentina para ligar a painéis solares'] : []),
    'Resistência auxiliar 1,5 kW integrada',
    'Compatível com fotovoltaico',
    'Desumidificação do espaço incluída',
    'Eficiência A++ com ar a 20 °C',
    'Refrigerante R513A — baixo impacto ambiental (GWP 631)',
    chao ? 'Inclui válvula de segurança e de retenção' : 'Inclui válvula de segurança, kit de montagem na parede e uniões dielétricas',
  ];
  const imgs = chao ? C5000_IMG_CHAO : C5000_IMG_MURAL;
  return {
    id: 'bosch-' + model.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    brand: 'bosch', series: serpentina ? 'Compress 5000 DW com serpentina solar' : 'Compress 5000 DW', model,
    capacity: cap, energyClass: 'A+',
    image: imgs[0], images: imgs,
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: serpentina ? 'Bomba de calor AQS · Serpentina solar' : 'Bomba de calor AQS · Monobloco',
    features,
    specs: [
      { label: 'Instalação', val: inst },
      { label: 'Volume', val: cap + ' L' },
      { label: 'COP (ar a 14 °C)', val: cop },
      { label: 'Perfil de consumo', val: perfil },
      { label: chao ? 'Dimensões (A×⌀)' : 'Dimensões (A×L×P)', val: dims },
      { label: 'Resistência aux.', val: '1,5 kW' },
      { label: 'Refrigerante', val: 'R513A' },
      ...(serpentina ? [{ label: 'Serpentina solar', val: 'Sim' }] : []),
    ],
  };
}

/* Ariston Nuos Split Inverter WiFi ER — ficha técnica 2025 */
const NUOS_FEATURES = [
  'Funciona com ar exterior entre -10 e 42 °C',
  'Água até 62 °C só com a bomba de calor (gás R513a)',
  'Tecnologia inverter',
  'Wi-Fi integrado — App Ariston Net',
  'Unidade exterior: só 15 dB(A) no interior da casa',
  'Condensador fora do depósito, sem contacto com a água',
  'Depósito em aço vitrificado com titânio',
  'Ânodo PROTECH sem manutenção + ânodo de magnésio',
  'Preparada para fotovoltaico · antilegionela · BOOST · HOLIDAY',
];
const NUOS_IMG_MURAL = ['assets/products/ariston-nuos-split-mural.webp', 'assets/products/ariston-nuos-split-mural-ue.jpg'];
const NUOS_IMG_CHAO  = ['assets/products/ariston-nuos-split-chao.jpg'];

function nuosSplit(cap, inst, cop, tempo, agua, perfil, dims, imgs) {
  return {
    id: 'ariston-nuos-split-' + cap,
    brand: 'ariston', series: 'Nuos Split Inverter WiFi', model: 'Nuos Split Inverter WiFi ' + cap,
    capacity: cap, energyClass: 'A+',
    image: imgs[0], images: imgs,
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: 'Bomba de calor AQS · Sistema split',
    features: NUOS_FEATURES,
    specs: [
      { label: 'Instalação', val: inst },
      { label: 'Volume', val: cap + ' L' },
      { label: 'COP (ar a 14 °C)', val: cop },
      { label: 'Tempo de aquecimento (ar a 14 °C)', val: tempo },
      { label: 'Água a 40 °C disponível', val: agua },
      { label: 'Perfil de consumo', val: perfil },
      { label: 'Dimensões (A×⌀)', val: dims },
      { label: 'Ruído interior / exterior', val: '15 / 56 dB(A)' },
    ],
  };
}

/* Daitsu Heatank V4.1 — página do produto Daitsu (sem ficha técnica por modelo: faltam COP, dimensões e perfil) */
const HEATANK_IMG_MURAL = ['assets/products/daitsu-heatank-mural-1.jpg', 'assets/products/daitsu-heatank-mural-2.jpg', 'assets/products/daitsu-heatank-mural-3.jpg', 'assets/products/daitsu-heatank-mural-ambiente.jpg'];
const HEATANK_IMG_CHAO  = ['assets/products/daitsu-heatank-chao-1.png', 'assets/products/daitsu-heatank-chao-2.jpg', 'assets/products/daitsu-heatank-chao-3.jpg', 'assets/products/daitsu-heatank-chao-ambiente.jpg'];

function heatank(model, cap, inst, solar) {
  const chao = inst === 'Chão';
  const imgs = chao ? HEATANK_IMG_CHAO : HEATANK_IMG_MURAL;
  return {
    id: 'daitsu-' + model.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    brand: 'daitsu', series: solar ? 'Heatank V4.1 Solar' : 'Heatank V4.1', model,
    capacity: cap, energyClass: 'A+',   /* A+ por decisão do Fabio (etiqueta oficial do 100 L e Leroy Merlin dizem A+) */
    image: imgs[0], images: imgs,
    colors: [{ name: 'Branco', hex: '#EFEFEF' }],
    tagline: solar ? 'Bomba de calor AQS · Versão solar' : 'Bomba de calor AQS · Monobloco',
    features: [
      chao ? (cap >= 300 ? 'Instalação de chão — grande capacidade' : 'Instalação de chão — capacidade familiar') : 'Instalação de parede — ideal para espaços reduzidos',
      ...(solar ? ['Versão SOLAR — para ligar a painéis solares térmicos'] : []),
      'Funciona com ar exterior entre -5 e 43 °C',
      'Tecnologia inverter',
      'Refrigerante natural R290',
      'Wi-Fi opcional — App HITemp',
      'Ligação Modbus',
      'Isolamento em poliuretano de grande espessura — perda mínima de calor',
      'Resistência elétrica de 1,5 kW com termóstato de segurança',
      'Inclui válvula de segurança (pressão e temperatura) e tabuleiro de condensados',
      'Ânodo de magnésio anti-corrosão',
    ],
    specs: [
      { label: 'Instalação', val: inst },
      { label: 'Volume', val: cap + ' L' },
      { label: 'Resistência aux.', val: '1,5 kW' },
      { label: 'Refrigerante', val: 'R290' },
    ],
  };
}

/* COP e tempos com ar a 14 °C (EN 16147), para comparar marcas nas mesmas condições */
const HEATPUMP_PRODUCTS = [
  compress5000('CS5000DW 100 W', 100, 'Parede', 'M',  '3,4', '1379 × 520 × 538 mm', false),
  compress5000('CS5000DW 150 W', 150, 'Parede', 'L',  '3,4', '1707 × 520 × 538 mm', false),
  compress5000('CS5001DW 200',   200, 'Chão',   'L',  '3,5', '1720 × 630 mm', false),
  compress5000('CS5001DW 260',   260, 'Chão',   'XL', '3,6', '2010 × 630 mm', false),
  compress5000('CS5001DW 200 C', 200, 'Chão',   'L',  '3,5', '1720 × 630 mm', true),
  compress5000('CS5001DW 260 C', 260, 'Chão',   'XL', '3,6', '2010 × 630 mm', true),
  nuosSplit(120, 'Parede', '3,46', '2h50', '143 L', 'M',  '1008 × 560 mm', NUOS_IMG_MURAL),
  nuosSplit(150, 'Parede', '3,82', '3h35', '183 L', 'L',  '1200 × 560 mm', NUOS_IMG_MURAL),
  nuosSplit(200, 'Parede', '3,82', '4h40', '253 L', 'L',  '1520 × 560 mm', NUOS_IMG_MURAL),
  nuosSplit(270, 'Chão',   '3,84', '6h39', '355 L', 'XL', '1665 × 600 mm', NUOS_IMG_CHAO),
  heatank('AIHD 100L',       100, 'Parede', false),
  heatank('AIHD 150L',       150, 'Parede', false),
  heatank('AIHD 200L',       200, 'Chão',   false),
  heatank('AIHD 300L',       300, 'Chão',   false),
  heatank('AIHD 300L SOLAR', 300, 'Chão',   true),
];

/* =============================================
   SOLAR — GROUP BY SERIES
   ============================================= */
function groupBySolarSeries(products) {
  const map = new Map();
  products.forEach(p => {
    const key = p.brand + '::' + p.series;
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(p);
  });
  map.forEach(arr => arr.sort((a, b) => a.capacity - b.capacity));
  return [...map.values()];
}

function solarSeriesKey(p) {
  return p.brand + '--' + p.series.toLowerCase().replace(/[\s/]+/g, '-');
}

/* =============================================
   SOLAR — CARD TEMPLATE
   ============================================= */
/* Link do WhatsApp com o equipamento já escrito (mesma mensagem da janela de detalhes) */
function aqsWaLink(p) {
  return 'https://wa.me/351964501776?text=' + encodeURIComponent(
    `${tr('Olá ARTICOCLIMA! 👋')}\n` +
    `${tr('Tenho interesse no')} ${BRAND_LABEL[p.brand]} ${p.series} — ${p.model} (${p.capacity}L).\n` +
    tr('Podiam dar-me mais informações e disponibilidade?')
  );
}

function solarSeriesCardHTML(group, info) {
  const first = group[0];
  const sk = solarSeriesKey(first);

  const capPills = group.map((p, i) =>
    `<button class="btu-pill${i === 0 ? ' active' : ''}" data-sk="${sk}" data-idx="${i}">${p.capacity}L</button>`
  ).join('');

  /* Cartão com a informação sempre à vista: foto nítida em cima, texto e botões por baixo */
  if (info) {
    return `
    <article class="series-card series-card--info" data-brand="${first.brand}" data-sk="${sk}">
      <div class="series-card__img">
        <img src="${first.image}" alt="${BRAND_LABEL[first.brand]} ${first.series}" class="series-card__photo" id="sc-img-${sk}" onload="this.nextElementSibling.style.display='none'" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        <div class="series-card__fallback" style="display:none">${SOLAR_ICON}</div>
      </div>
      <div class="series-card__info">
        <span class="series-card__brand">${BRAND_LABEL[first.brand]}</span>
        <h3 class="series-card__name">${first.series}</h3>
        <p class="series-card__tagline">${first.tagline}</p>
        <div class="series-card__meta">
          <span id="sc-energy-${sk}">${energyBadge(first.energyClass)}</span>
          <div class="btu-pills">${capPills}</div>
        </div>
        <div class="series-card__footer">
          <button class="btn btn--primary btn--sm sc-detail-btn" data-sk="${sk}" data-idx="0">Ver detalhes →</button>
          <a class="series-card__quote" id="sc-quote-${sk}" href="${aqsWaLink(first)}" target="_blank" rel="noopener">${waIcon(15)} Pedir orçamento →</a>
        </div>
      </div>
    </article>`;
  }

  return `
    <article class="series-card" data-brand="${first.brand}" data-sk="${sk}">
      <div class="series-card__img">
        <img src="${first.image}" alt="${BRAND_LABEL[first.brand]} ${first.series}" class="series-card__photo" id="sc-img-${sk}" onerror="this.style.display='none'">
        <div class="series-card__fallback">${SOLAR_ICON}</div>
        <div class="series-card__img-overlay">
          <div class="series-card__img-overlay-left">
            <span class="series-card__brand">${BRAND_LABEL[first.brand]}</span>
            <h3 class="series-card__name">${first.series}</h3>
          </div>
          <span id="sc-energy-${sk}">${energyBadge(first.energyClass)}</span>
          <p class="series-card__tagline">${first.tagline}</p>
          <div class="series-card__btu-section">
            <span class="series-card__btu-label">Volume disponível</span>
            <div class="btu-pills">${capPills}</div>
          </div>
          <div class="series-card__footer">
            <button class="btn btn--primary btn--sm sc-detail-btn" data-sk="${sk}" data-idx="0">Ver detalhes →</button>
          </div>
        </div>
      </div>
      <div class="series-card__body"></div>
    </article>`;
}

/* =============================================
   SOLAR — MODAL TEMPLATE
   ============================================= */
function solarModalHTML(p) {
  const featureList = p.features.map(f => `<li>${f}</li>`).join('');
  const specRows = p.specs.map(s => `
    <div class="spec-row">
      <span class="spec-row__label">${s.label}</span>
      <span class="spec-row__val">${s.val}</span>
    </div>`).join('');

  const waMsg = encodeURIComponent(
    `${tr('Olá ARTICOCLIMA! 👋')}\n` +
    `${tr('Tenho interesse no')} ${BRAND_LABEL[p.brand]} ${p.series} — ${p.model} (${p.capacity}L).\n` +
    tr('Podiam dar-me mais informações e disponibilidade?')
  );

  const gallery = (p.images && p.images.length) ? p.images : [p.image];
  const thumbsHTML = gallery.map((src, i) => `
    <button class="modal__thumb${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Foto ${i + 1}">
      <img src="${src}" alt="Foto ${i + 1}" loading="lazy">
    </button>`).join('');

  return `
    <div class="modal__layout">
      <div class="modal__img-col">
        <div class="modal__img-wrap brand-bg--solar" id="modalImgWrap">
          <img src="${gallery[0]}" alt="${BRAND_LABEL[p.brand]} ${p.series}" id="modalImg" onerror="this.style.display='none'" style="cursor:zoom-in">
          <div class="product-card__fallback modal__fallback">${SOLAR_ICON}</div>
          <button class="modal__zoom-btn" id="modalZoomBtn" aria-label="Ampliar imagem">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
          </button>
        </div>
        ${gallery.length > 1 ? `<div class="modal__thumbs" id="modalThumbs">${thumbsHTML}</div>` : ''}
      </div>
      <div class="modal__info-col">
        <p class="modal__brand-name">${BRAND_LABEL[p.brand]}</p>
        <p class="modal__series-name">${p.series}</p>
        <h2 class="modal__model-name">${p.model}</h2>
        <div class="modal__energy-row">
          ${p.energyClass ? `<div class="modal__energy-item">
            ${energyBadge(p.energyClass)}
            <span>Eficiência</span>
          </div>` : ''}
          <div class="modal__energy-item">
            <span class="energy-badge energy--a" style="min-width:44px;justify-content:center">${p.capacity}L</span>
            <span>Volume</span>
          </div>
        </div>
        <div class="modal__specs">${specRows}</div>
        <div class="modal__features">
          <p class="modal__features-label">Características</p>
          <ul>${featureList}</ul>
        </div>
        <div class="modal__cta">
          <div class="modal__btn-row">
            <a href="index.html#contacto" class="btn btn--primary modal-close-trigger">Pedir Orçamento →</a>
            <a href="https://wa.me/351964501776?text=${waMsg}" target="_blank" rel="noopener" class="btn btn--whatsapp">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>`;
}

/* =============================================
   CATÁLOGOS AQS (SOLAR E BOMBAS DE CALOR) — INIT
   ============================================= */
function initAqsCatalog(gridId, products, opts = {}) {
  const grid      = document.getElementById(gridId);
  const modal     = document.getElementById('catalogModal');
  const modalBody = document.getElementById('modalBody');
  const closeBtn  = document.getElementById('modalClose');
  const brandTabs = document.querySelectorAll('.ctab');

  if (!grid) return;

  /* Cartões com informação à vista: grelha que se ajusta à largura, sem setas */
  if (opts.info) {
    grid.classList.add('catalog__grid--info');
    grid.parentElement.classList.add('catalog__scroll-wrap--info');
  }

  const allGroups = groupBySolarSeries(products);
  let activeBrand = 'all';

  function render() {
    const filtered = allGroups.filter(g =>
      activeBrand === 'all' || g[0].brand === activeBrand
    );
    if (filtered.length === 0) {
      grid.innerHTML = `<p class="catalog__empty">Nenhum modelo encontrado.</p>`;
      return;
    }
    grid.innerHTML = filtered.map(g => solarSeriesCardHTML(g, opts.info)).join('');
  }

  grid.addEventListener('click', e => {
    /* Cartão com informação à vista: clicar na foto abre os detalhes do volume escolhido */
    const photo = e.target.closest('.series-card--info .series-card__img');
    if (photo) {
      const btn = photo.closest('.series-card').querySelector('.sc-detail-btn');
      const group = allGroups.find(g => solarSeriesKey(g[0]) === btn.dataset.sk);
      if (group) openSolarModal(group[parseInt(btn.dataset.idx, 10)].id);
      return;
    }

    /* Mobile: tap on card toggles the description overlay */
    if (window.matchMedia('(max-width: 720px)').matches) {
      const card = e.target.closest('.series-card');
      if (card && !e.target.closest('a, button')) {
        const wasTapped = card.classList.contains('is-tapped');
        grid.querySelectorAll('.series-card.is-tapped').forEach(c => c.classList.remove('is-tapped'));
        if (!wasTapped) card.classList.add('is-tapped');
        return;
      }
    }

    const detailBtn = e.target.closest('.sc-detail-btn');
    if (detailBtn) {
      const group = allGroups.find(g => solarSeriesKey(g[0]) === detailBtn.dataset.sk);
      if (group) openSolarModal(group[parseInt(detailBtn.dataset.idx, 10)].id);
      return;
    }

    const pill = e.target.closest('.btu-pill');
    if (pill) {
      const sk = pill.dataset.sk;
      const idx = parseInt(pill.dataset.idx, 10);
      const group = allGroups.find(g => solarSeriesKey(g[0]) === sk);
      if (group) {
        grid.querySelectorAll(`.btu-pill[data-sk="${sk}"]`).forEach(b => b.classList.remove('active'));
        pill.classList.add('active');
        const p = group[idx];
        /* update card image */
        const imgEl = document.getElementById('sc-img-' + sk);
        if (imgEl) { imgEl.src = p.image; imgEl.style.display = ''; }
        /* update energy badge */
        const energyEl = document.getElementById('sc-energy-' + sk);
        if (energyEl) energyEl.innerHTML = energyBadge(p.energyClass);
        /* sync detail button idx */
        const detailBtn = grid.querySelector(`.sc-detail-btn[data-sk="${sk}"]`);
        if (detailBtn) detailBtn.dataset.idx = idx;
        /* "Pedir orçamento" passa a levar o volume escolhido */
        const quote = document.getElementById('sc-quote-' + sk);
        if (quote) quote.href = aqsWaLink(p);
      }
      return;
    }
  });

  brandTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      brandTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeBrand = tab.dataset.brand;
      render();
    });
  });

  function openSolarModal(id) {
    const p = products.find(x => x.id === id);
    if (!p) return;
    modalBody.innerHTML = solarModalHTML(p);
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalBody.querySelector('.modal-close-trigger')?.addEventListener('click', closeSolarModal);

    const gallery = (p.images && p.images.length) ? p.images : [p.image];
    const modalImg = document.getElementById('modalImg');
    const modalThumbs = document.getElementById('modalThumbs');
    let currentIdx = 0;

    function switchToIdx(idx) {
      currentIdx = idx;
      modalImg.src = gallery[idx];
      modalImg.style.display = '';
      modalThumbs?.querySelectorAll('.modal__thumb').forEach((t, i) => t.classList.toggle('active', i === idx));
    }
    modalThumbs?.querySelectorAll('.modal__thumb').forEach(t =>
      t.addEventListener('click', () => switchToIdx(parseInt(t.dataset.idx, 10)))
    );

    /* lightbox */
    function openLightbox() {
      let lbIdx = currentIdx;
      const lb = document.createElement('div');
      lb.className = 'gal-lb-overlay';
      lb.innerHTML = `
        <button class="gal-lb-close" aria-label="Fechar">✕</button>
        <button class="gal-lb-prev" aria-label="Anterior">&#8249;</button>
        <img class="gal-lb-img" src="${gallery[lbIdx]}" alt="">
        <button class="gal-lb-next" aria-label="Seguinte">&#8250;</button>
        <span class="gal-lb-counter">${lbIdx + 1} / ${gallery.length}</span>`;
      document.body.appendChild(lb);

      const lbImg   = lb.querySelector('.gal-lb-img');
      const counter = lb.querySelector('.gal-lb-counter');
      function goTo(idx) {
        lbIdx = (idx + gallery.length) % gallery.length;
        lbImg.src = gallery[lbIdx];
        counter.textContent = `${lbIdx + 1} / ${gallery.length}`;
      }
      if (gallery.length <= 1) {
        ['.gal-lb-prev', '.gal-lb-next', '.gal-lb-counter'].forEach(s => { lb.querySelector(s).style.display = 'none'; });
      }

      lb.querySelector('.gal-lb-close').addEventListener('click', () => lb.remove());
      lb.querySelector('.gal-lb-prev').addEventListener('click', e => { e.stopPropagation(); goTo(lbIdx - 1); });
      lb.querySelector('.gal-lb-next').addEventListener('click', e => { e.stopPropagation(); goTo(lbIdx + 1); });
      lb.addEventListener('click', e => { if (e.target === lb) lb.remove(); });
      function lbKey(e) {
        if (!document.body.contains(lb)) { document.removeEventListener('keydown', lbKey); return; }
        if (e.key === 'ArrowLeft') goTo(lbIdx - 1);
        else if (e.key === 'ArrowRight') goTo(lbIdx + 1);
        else if (e.key === 'Escape') { lb.remove(); document.removeEventListener('keydown', lbKey); }
      }
      document.addEventListener('keydown', lbKey);
    }
    const zoomBtn = document.getElementById('modalZoomBtn');
    if (zoomBtn)  zoomBtn.addEventListener('click', openLightbox);
    if (modalImg) modalImg.addEventListener('click', openLightbox);
  }

  function closeSolarModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeSolarModal);
  modal.querySelector('.modal__overlay').addEventListener('click', closeSolarModal);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSolarModal(); });

  const urlBrand = new URLSearchParams(location.search).get('brand');
  if (urlBrand) {
    const tab = [...brandTabs].find(t => t.dataset.brand === urlBrand);
    if (tab) { brandTabs.forEach(t => t.classList.remove('active')); tab.classList.add('active'); activeBrand = urlBrand; }
  }

  render();
}

initAqsCatalog('solarGrid', SOLAR_PRODUCTS, { info: true });
initAqsCatalog('heatpumpGrid', HEATPUMP_PRODUCTS, { info: true });
