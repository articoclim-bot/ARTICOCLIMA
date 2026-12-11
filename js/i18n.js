/* =====================================================
   ARTICOCLIMA — Tradutor PT ↔ EN / FR / ES / DE
   Estratégia: substituição de text-nodes via dicionário
   ===================================================== */
'use strict';

const TRANSLATIONS = {
  en: {
    // ── NAV ──
    'Início': 'Home',
    'Serviços': 'Services',
    'Marcas': 'Brands',
    'Catálogos': 'Catalogues',
    'Catálogo AC': 'AC Catalogue',
    'Solar AQS': 'Solar AQS',
    'Simulador': 'Simulator',
    'Sobre Nós': 'About Us',
    'Contacto': 'Contact',
    'Contactar': 'Contact Us',
    '← Voltar ao Site': '← Back to Site',
    '← Voltar ao início': '← Back to Home',
    'Simulador AC': 'AC Simulator',
    'Quanto vou poupar?': 'How much will I save?',

    // ── HERO ──
    '✦ Venda · Instalação · Assistência Técnica': '✦ Sales · Installation · Technical Support',
    'Climatização que': 'Air Conditioning that',
    'Faz a Diferença': 'Makes the Difference',
    '🔍 Simular Instalação →': '🔍 Simulate Installation →',
    '📞 Ligar Agora': '📞 Call Now',
    'Clientes': 'Clients',
    'Anos de Experiência': 'Years of Experience',
    'Satisfação': 'Satisfaction',
    'O conforto térmico da': 'The thermal comfort of',
    'sua casa': 'your home',
    'em boas mãos.': 'in good hands.',
    'Venda, instalação e assistência especializada': 'Professional sales, installation and support',
    'em climatização em Tavira e em todo o Algarve.': 'in air conditioning in Tavira and throughout the Algarve.',
    'O conforto térmico da sua casa': 'The thermal comfort of your home',

    // ── SERVICES ──
    'O que fazemos': 'What We Do',
    'Os Nossos Serviços': 'Our Services',
    'Soluções completas de climatização e energia solar para habitações e empresas.': 'Complete air conditioning and solar energy solutions for homes and businesses.',
    'Instalação de Ar Condicionado': 'Air Conditioning Installation',
    'Instalação profissional de raiz ou em substituição de equipamento existente. Trabalhamos com Daikin, Bosch, Daitsu e Samsung, aproveitando a infraestrutura sempre que possível.': 'Professional installation from scratch or replacing existing equipment. We work with Daikin, Bosch, Daitsu and Samsung, making use of existing infrastructure whenever possible.',
    'Substituição de Equipamento': 'Equipment Replacement',
    'Removemos o equipamento antigo e instalamos um novo modelo mais eficiente. Assessoria personalizada para escolher a melhor solução para o seu espaço.': 'We remove the old equipment and install a new, more efficient model. Personalised advice to choose the best solution for your space.',
    'Assistência Técnica': 'Technical Support',
    'Manutenção preventiva e corretiva para garantir a máxima eficiência e longevidade do seu equipamento de ar condicionado ou sistema solar.': 'Preventive and corrective maintenance to ensure maximum efficiency and longevity of your air conditioning or solar system.',
    'Higienização de Ar Condicionado': 'Air Conditioning Hygiene Service',
    'Limpeza profunda da unidade interior ou manutenção completa (interior + exterior). Ar mais limpo, maior eficiência e relatório incluído — válido para dossier HACCP.': 'Deep cleaning of the indoor unit or full maintenance (indoor + outdoor). Cleaner air, greater efficiency and report included — valid for HACCP dossier.',
    'Painéis Solares AQS': 'Solar Water Heating',
    'Instalação e manutenção de painéis solares para Águas Quentes Sanitárias. Representamos Bosch para soluções de energia solar eficientes e duradouras.': 'Installation and maintenance of solar panels for domestic hot water. We represent Bosch for efficient and long-lasting solar energy solutions.',
    'Pedir orçamento →': 'Request quote →',
    'Agendar →': 'Schedule →',
    'Saber mais →': 'Learn more →',

    // ── BRANDS ──
    'Parceiros Oficiais': 'Official Partners',
    'Marcas que Representamos': 'Brands We Represent',
    'Revendedores autorizados das melhores marcas do mercado em climatização e energia solar.': 'Authorised dealers of the best brands in air conditioning and solar energy.',
    'Ar Condicionado': 'Air Conditioning',

    // ── CATALOGUES CTA ──
    'Os Nossos Produtos': 'Our Products',
    'Consulte os nossos catálogos de equipamentos e encontre a solução ideal para a sua casa ou empresa.': 'Browse our equipment catalogues and find the ideal solution for your home or business.',
    'Ar condicionado Daikin, Bosch, Daitsu e Samsung — 77 modelos disponíveis com especificações técnicas.': 'Daikin, Bosch, Daitsu and Samsung air conditioning — 77 models available with technical specifications.',
    'Ver Catálogo →': 'View Catalogue →',
    'Catálogo Solar AQS': 'Solar AQS Catalogue',
    'Painéis solares e bombas de calor Bosch para águas quentes sanitárias.': 'Bosch solar panels and heat pumps for domestic hot water.',
    'Simulador de Instalação': 'Installation Simulator',
    'Descubra a potência certa para cada divisão e compare soluções mono e multisplit.': 'Find the right capacity for each room and compare mono and multi-split solutions.',
    'Iniciar Simulação →': 'Start Simulation →',
    'Configure as suas divisões, escolha a marca e obtenha a sugestão ideal.': 'Configure your rooms, choose the brand and get the ideal recommendation.',
    'Alternativa mais económica': 'Budget Alternative',

    // ── WHY US ──
    'Porquê nós': 'Why Us',
    'A Nossa Diferença': 'Our Difference',
    'Resposta Rápida': 'Fast Response',
    'Orçamento e agendamento no próprio dia. Sem esperas desnecessárias.': 'Quote and scheduling on the same day. No unnecessary waiting.',
    'Marcas de Referência': 'Leading Brands',
    'Revendedores autorizados Daikin, Bosch, Daitsu e Samsung em climatização, e Bosch em painéis solares AQS.': 'Authorised dealers of Daikin, Bosch, Daitsu and Samsung in air conditioning, and Bosch for solar water heating.',
    'Instalação Garantida': 'Guaranteed Installation',
    'Garantia na instalação com técnicos especializados e materiais de qualidade.': 'Installation warranty with specialised technicians and quality materials.',
    'Empresa Certificada': 'Certified Company',
    'Empresa registada e técnicos certificados para total segurança e conformidade.': 'Registered company and certified technicians for full safety and compliance.',

    // ── ABOUT ──
    'Onde o Conforto': 'Where Comfort',
    'Ganha Vida': 'Comes Alive',
    'Certificação EIC': 'EIC Certification',
    'Certif. nº GF-0879': 'Certif. No. GF-0879',
    'O que nos torna especiais': 'What makes us special',
    'Soluções personalizadas para cada cliente': 'Personalised solutions for each client',
    'Equipamentos de última geração e eficiência energética': 'State-of-the-art equipment and energy efficiency',
    'Atendimento rápido, transparente e profissional': 'Fast, transparent and professional service',
    'Técnicos certificados e apaixonados pelo que fazem': 'Certified technicians who love what they do',
    'Garantia de conforto em todas as estações do ano': 'Comfort guarantee in all seasons',
    'Fale Connosco →': 'Talk to Us →',
    'Na Ártico Climatização, não vendemos apenas soluções térmicas — entregamos experiências de conforto absoluto. Somos uma empresa recente, mas com uma alma profundamente experiente: a nossa equipa acumula mais de': 'At Ártico Climatização, we don\'t just sell thermal solutions — we deliver absolute comfort experiences. We are a young company, but with a deeply experienced soul: our team has accumulated more than',
    '24 anos de prática': '24 years of hands-on experience',
    'no setor da climatização, com técnicos altamente qualificados e certificados.': 'in the air conditioning sector, with highly qualified and certified technicians.',
    'Começámos com o propósito de fazer melhor — mais próximos, mais honestos e mais eficientes. Cada projeto é tratado com rigor, dedicação e um compromisso inabalável com a excelência.': 'We started with the purpose of doing better — closer, more honest and more efficient. Every project is handled with rigour, dedication and an unwavering commitment to excellence.',
    '"A nossa missão? Ir ao encontro das necessidades de cada cliente com o máximo brio, profissionalismo e atenção ao detalhe."': '"Our mission? To meet the needs of each client with the utmost pride, professionalism and attention to detail."',

    // ── CHOOSE ──
    'Qual é a certa para si?': 'Which one is right for you?',
    'Ajude-me a Escolher': 'Help Me Choose',
    'Ajudamos a escolher a certa para si': 'We help you choose the right one',
    'Cada marca tem o seu perfil. Descubra qual se adapta melhor ao seu projeto e ao seu orçamento.': 'Each brand has its profile. Find out which best suits your project and budget.',
    'Eficiência e Silêncio': 'Efficiency and Silence',
    'A Daikin é líder mundial em climatização, reconhecida pela elevada eficiência energética, funcionamento silencioso e fiabilidade a longo prazo. Para quem quer o melhor, sem compromissos.': 'Daikin is the world leader in air conditioning, recognised for high energy efficiency, quiet operation and long-term reliability. For those who want the best, without compromise.',
    '✓ Eficiência A+++ em arrefecimento e aquecimento': '✓ A+++ efficiency in cooling and heating',
    '✓ WiFi integrado (Perfera, Stylish, Emura)': '✓ Built-in WiFi (Perfera, Stylish, Emura)',
    '✓ Gama mais completa: 7 a 28.000 BTU': '✓ Most complete range: 7 to 28,000 BTU',
    '✓ Design premiado — Stylish e Emura': '✓ Award-winning design — Stylish and Emura',
    'Ideal para: lar familiar, escritórios, quem valoriza qualidade e design a longo prazo': 'Ideal for: family homes, offices, those who value long-term quality and design',
    'Robustez e Tecnologia': 'Robustness and Technology',
    'A Bosch alia a robustez alemã à tecnologia de ponta, com auto-limpeza iClean (em monosplit), tratamento anticorrosivo Golden Fin e integração com Alexa, Google e Siri através do módulo WiFi, vendido à parte. Durabilidade comprovada em condições exigentes.': 'Bosch combines German robustness with cutting-edge technology, featuring iClean self-cleaning (monosplit only), Golden Fin anti-corrosion treatment and Alexa, Google and Siri integration through the WiFi module, sold separately. Proven durability in demanding conditions.',
    '✓ Alexa, Google e Siri (módulo WiFi vendido à parte)': '✓ Alexa, Google and Siri (WiFi module sold separately)',
    '✓ Auto-limpeza iClean (só em monosplit) + Super Ionizador': '✓ iClean self-cleaning (monosplit only) + Super Ioniser',
    '✓ Golden Fin anticorrosivo (resistente ao sal e humidade)': '✓ Golden Fin anti-corrosion (resistant to salt and humidity)',
    '✓ Ionizador, sensor de movimento e Swing 3D (Climate 6000i)': '✓ Ioniser, motion sensor and 3D Swing (Climate 6000i)',
    '✓ Marca alemã de confiança': '✓ Trusted German brand',
    'Ideal para: habitações modernas, utilizadores de assistentes de voz e domótica': 'Ideal for: modern homes, users of voice assistants and home automation',
    'Relação Qualidade-Preço': 'Quality-Price Ratio',
    'A Daitsu oferece equipamentos de alto desempenho a preços acessíveis, com WiFi incluído de série, I Feel, Gentle Air e filtros de qualidade do ar em 5 camadas. Tecnologia premium sem pagar mais.': 'Daitsu offers high-performance equipment at affordable prices, with built-in WiFi, I Feel, Gentle Air and 5-layer air quality filters. Premium technology without paying more.',
    '✓ WiFi incluído de série': '✓ Built-in WiFi as standard',
    '✓ I Feel — sensor de temperatura no comando': '✓ I Feel — temperature sensor in the remote',
    '✓ Gentle Air — distribuição suave do ar': '✓ Gentle Air — gentle air distribution',
    '✓ 5 filtros de qualidade do ar': '✓ 5 air quality filters',
    'Ideal para: quem quer tecnologia avançada com excelente relação custo-benefício': 'Ideal for: those who want advanced technology with an excellent cost-benefit ratio',
    'Inovação WindFree™': 'WindFree™ Innovation',
    'A Samsung reinventou o conforto com a tecnologia WindFree™ — arrefece sem criar correntes de ar frio direto. Com Wi-Fi SmartThings integrado, sensor de movimento radar e filtro PM2.5, é a escolha certa para quem quer conforto real.': 'Samsung reinvented comfort with WindFree™ technology — it cools without creating direct cold air currents. With built-in Wi-Fi SmartThings, a radar motion sensor and PM2.5 filter, it\'s the right choice for those who want real comfort.',
    '✓ WindFree™ — sem correntes de ar frio direto': '✓ WindFree™ — no direct cold air currents',
    '✓ Wi-Fi SmartThings integrado de série': '✓ Built-in Wi-Fi SmartThings as standard',
    '✓ Sensor de Movimento Radar (Première+)': '✓ Radar Motion Sensor (Première+)',
    '✓ Filtro PM2.5 + auto-limpeza Freeze Wash': '✓ PM2.5 filter + Freeze Wash self-cleaning',
    'Ideal para: quem sofre com ar frio direto, utilizadores de domótica Samsung': 'Ideal for: those sensitive to direct cold air, Samsung smart home users',
    'WindFree™ sem correntes de ar frio': 'WindFree™ without cold air currents',
    'Ainda tem dúvidas? O nosso simulador calcula a potência certa e sugere o equipamento ideal para a sua casa.': 'Still have questions? Our simulator calculates the right capacity and suggests the ideal equipment for your home.',
    '🔍 Vamos Simular! →': '🔍 Let\'s Simulate! →',

    // ── REVIEWS ──
    'Clientes reais, palavras reais': 'Real clients, real words',
    'O Que Dizem de Nós': 'What They Say About Us',
    'Avaliações verificadas no Google Business Profile.': 'Verified reviews on Google Business Profile.',
    'Deixar Review →': 'Leave a Review →',
    'Ver Todas as Reviews no Google': 'View All Reviews on Google',

    // ── SOLAR BENEFITS ──
    '☀️ Energia Solar · Algarve': '☀️ Solar Energy · Algarve',
    '+300 dias de sol por ano.': '+300 days of sunshine per year.',
    'Aproveite-os.': 'Make the most of it.',
    'O Algarve é um dos locais mais privilegiados da Europa para energia solar. Cada sistema AQS que instalamos é um passo para uma casa mais autónoma e uma fatura mais leve.': 'The Algarve is one of Europe\'s most privileged locations for solar energy. Every AQS system we install is a step towards a more self-sufficient home and a lighter energy bill.',
    'Até 75% de poupança': 'Up to 75% savings',
    'Na fatura anual de água quente sanitária': 'On your annual domestic hot water bill',
    'Dedução IRS 30%': '30% Tax Deduction',
    'Até 700€ de dedução no IRS por agregado familiar': 'Up to €700 tax deduction per household',
    'Valorização do imóvel': 'Property Value Increase',
    'Sistemas certificados aumentam o valor da habitação em 5–8%': 'Certified systems increase property value by 5–8%',
    '25+ anos de vida útil': '25+ year lifespan',
    'Tecnologia durável com retorno do investimento garantido': 'Durable technology with guaranteed return on investment',
    '☀️ Ver Sistemas Solares →': '☀️ View Solar Systems →',
    '⚡ Ver Retorno Solar →': '⚡ See Solar Savings →',

    // ── CONTACT ──
    'Fale Connosco': 'Contact Us',
    'Estamos disponíveis para responder a todas as suas dúvidas.': 'We are available to answer all your questions.',
    'Telefone': 'Phone',
    'Envie-nos uma mensagem diretamente': 'Send us a message directly',
    'Iniciar Conversa': 'Start Chat',
    'Email': 'Email',
    'Horário': 'Hours',
    'Segunda a Sexta:': 'Monday to Friday:',

    // ── COVERAGE ──
    'Onde trabalhamos': 'Where We Work',
    'Área de Serviço': 'Service Area',
    'Prestamos serviço em todo o Algarve Oriental e Central, com deslocação rápida às seguintes localidades:': 'We serve the entire Eastern and Central Algarve, with rapid response to the following areas:',
    'Fora destas localidades?': 'Outside these areas?',
    'Contacte-nos': 'Contact us',
    '— cada projeto é analisado individualmente.': '— each project is assessed individually.',

    // ── CALCULADORA ──
    'Ver Poupança no AC': 'See AC Savings',
    'Ver Poupança no AC →': 'See AC Savings →',
    '⚡ Ver Poupança no AC →': '⚡ See AC Savings →',
    'Substitua e poupe em energia': 'Replace and save on energy',

    // ── RECRUTAMENTO ──
    'Recrutamento': 'Recruitment',

    // ── FOOTER ──
    'Todos os direitos reservados': 'All rights reserved',
    'Política de Privacidade': 'Privacy Policy',
    'Política de Cookies': 'Cookie Policy',
    'Legislação F-Gas': 'F-Gas Legislation',
    'Livro de Reclamações': 'Complaints Book',
    'Certif. EIC nº GF-0879': 'EIC Certif. No. GF-0879',
    '© 2025 ARTICOCLIMA · Todos os direitos reservados': '© 2025 ARTICOCLIMA · All rights reserved',
    '© 2026 ARTICOCLIMA · Todos os direitos reservados': '© 2026 ARTICOCLIMA · All rights reserved',
    'Perguntas Frequentes': 'Frequently Asked Questions',

    // ── FORM ──
    'Nome': 'Name',
    'Contacto (telemóvel ou e-mail)': 'Contact (mobile or e-mail)',
    'Marca do equipamento': 'Equipment brand',
    'Tipo de sistema': 'System type',
    'Descrição da anomalia / tipo de manutenção': 'Description of fault / maintenance type',
    'Selecione...': 'Select...',
    'Outra': 'Other',
    'Enviar Pedido →': 'Send Request →',
    '✅ Pedido enviado! Entraremos em contacto brevemente.': '✅ Request sent! We will be in touch shortly.',

    // ── SIMULATOR ──
    'Ferramenta Online': 'Online Tool',
    'Diga-nos como são as suas divisões e calculamos a potência certa. Compare soluções mono e multisplit das marcas que representamos.': 'Tell us about your rooms and we\'ll calculate the right capacity. Compare mono and multi-split solutions from the brands we represent.',
    'Divisões': 'Rooms',
    'Detalhes': 'Details',
    'Sugestão': 'Suggestion',
    'Quantas divisões pretende climatizar?': 'How many rooms do you want to cool/heat?',
    'Selecione o número de divisões da sua habitação onde quer instalar ar condicionado.': 'Select the number of rooms in your home where you want to install air conditioning.',
    'Clique no número para avançar automaticamente.': 'Click the number to advance automatically.',
    'Marca preferida': 'Preferred brand',
    '(pode mudar na sugestão final)': '(can change in the final suggestion)',
    'Detalhe cada divisão': 'Detail each room',
    'Preencha as dimensões e as condições de cada divisão para calcularmos a potência necessária.': 'Fill in the dimensions and conditions of each room so we can calculate the required capacity.',
    '← Voltar': '← Back',
    'Ver Sugestão →': 'See Suggestion →',
    '← Rever detalhes': '← Review details',
    '📄 Guardar PDF': '📄 Save PDF',

    // ── SIMULATOR JS (dynamic) ──
    'Preencha os dados da divisão': 'Fill in the room details',
    'Nome da divisão': 'Room name',
    'Tipo de divisão': 'Room type',
    'Quarto': 'Bedroom',
    'Sala': 'Living room',
    'Cozinha': 'Kitchen',
    'Outro': 'Other',
    'Sala aberta para cozinha (+3.000 BTU)': 'Open plan to kitchen (+3,000 BTU)',
    'Área (m²)': 'Area (m²)',
    'Altura (m)': 'Height (m)',
    'Janelas': 'Windows',
    'Exposição solar': 'Sun exposure',
    'Sul': 'South',
    'Norte': 'North',
    'Este': 'East',
    'Oeste': 'West',
    'Remover': 'Remove',
    'Remover divisão': 'Remove room',
    'Modelo sugerido': 'Suggested model',
    'Preencha a área para ver o modelo sugerido': 'Fill in the area to see the suggested model',
    'Sistema Individual': 'Individual System',
    'Multisplit': 'Multisplit',
    'Multisplit Budget': 'Budget Multisplit',
    'Cor:': 'Colour:',
    'Branco': 'White',
    'Prateado': 'Silver',
    'Preto': 'Black',
    'Mudar modelo →': 'Change model →',
    'Escolha o modelo para ': 'Choose model for ',
    'Potência necessária: ': 'Required capacity: ',
    ' · Marca: ': ' · Brand: ',
    'Unidade interior · sistema total: ': 'Indoor unit · system total: ',
    'Série económica': 'Economy range',
    'Filtro PM2.5': 'PM2.5 filter',
    'Exterior': 'Outdoor unit',
    'Filtro básico': 'Basic filter',
    'Auto-restart': 'Auto-restart',
    'Modo I-Feel': 'I-Feel mode',
    'WiFi integrado': 'Integrated WiFi',
    'Purificador de ar': 'Air purifier',
    'App Daikin Online': 'Daikin Online App',
    'Design icónico': 'Iconic design',
    '8 cores disponíveis': '8 colours available',
    'Tecido Azul': 'Blue Fabric',
    'Tecido Cinzento': 'Grey Fabric',
    'Pele Castanha': 'Brown Leather',
    'Madeira Clara': 'Light Wood',
    'Madeira Escura': 'Dark Wood',
    '3 cores disponíveis': '3 colours available',
    'Auto-limpeza iClean': 'iClean self-cleaning',
    'Super Ionizador': 'Super Ionizer',
    'Golden Fin anticorrosivo': 'Golden Fin anti-corrosion',
    'Ionizador': 'Ionizer',
    'Sensor de movimento': 'Motion sensor',
    'Sensor de presença': 'Presence sensor',
    'Ionizador avançado': 'Advanced ionizer',
    'WiFi incluído': 'WiFi included',
    'WiFi opcional (acessório)': 'Optional WiFi (accessory)',
    'Quer o módulo WiFi para controlo por app? (acessório, custo adicional)': 'Do you want the WiFi module for app control? (accessory, additional cost)',
    'Sim, quero o módulo WiFi': 'Yes, I want the WiFi module',
    'Não, obrigado': 'No, thanks',
    'Por favor indique se quer o módulo WiFi.': 'Please indicate if you want the WiFi module.',
    'Módulo WiFi (acessório): ': 'WiFi module (accessory): ',
    'Sim': 'Yes',
    'Não': 'No',
    'I Feel': 'I Feel',
    'IA+': 'AI+',
    '5 filtros': '5 filters',
    '★ Mais económico': '★ Best price',
    'vs. opção base': 'vs. base option',
    'Sistema individual': 'Individual system',
    'Unidade exterior partilhada': 'Shared outdoor unit',
    'zonas': 'zones',
    'para: ': 'for: ',
    'divisão': 'room',
    'divisões': 'rooms',
    'Monosplit': 'Monosplit',
    'Sistema multisplit': 'Multisplit system',
    'Multisplit Budget Sensira': 'Budget Multisplit Sensira',
    'A sua configuração ': 'Your ',
    ' configuração': ' configuration',
    'Total equipamentos': 'Equipment total',
    'IVA incluído · Exclui instalação, suportes e materiais': 'VAT included · Excl. installation, brackets and materials',
    ' também resolve esta necessidade': ' also covers this need',
    'desde ': 'from ',
    '· IVA inc. · Excl. instalação': '· VAT inc. · Excl. installation',
    'Compare as 4 marcas para esta configuração': 'Compare all 4 brands for this setup',
    'Melhor Preço': 'Best Price',
    'Selecionada': 'Selected',
    'Ver esta opção →': 'View this option →',
    'Objetivo da instalação': 'Installation goal',
    'Instalação de equipamento novo com pré-instalação': 'New equipment installation with existing pre-installation',
    'Substituição do equipamento antigo': 'Replacement of old equipment',
    'Instalação do equipamento sem pré-instalação': 'Equipment installation without pre-installation',
    'Por favor indique o objetivo da instalação.': 'Please indicate the installation goal.',
    'Objetivo: ': 'Goal: ',
    'Exterior: ': 'Outdoor: ',
    'Exterior partilhado — ': 'Shared outdoor — ',
    'Multisplit mais económico': 'Most affordable multisplit',
    'Mesma unidade exterior partilhada — interiores mais económicos · ': 'Same shared outdoor unit — more affordable indoor units · ',
    'IVA incluído · Excl. instalação · Peça orçamento para confirmar compatibilidade': 'VAT included · Excl. installation · Request quote to confirm compatibility',
    'Alternativa Multisplit': 'Multisplit Alternative',
    'Mesmo com modelos diferentes, pode instalar uma unidade exterior partilhada · ': 'Even with different models, you can install a shared outdoor unit · ',
    'IVA incluído · Excl. instalação · Peça-nos orçamento para confirmar compatibilidade': 'VAT included · Excl. installation · Ask us for a quote to confirm compatibility',
    'Sensira Budget · CTXF interior + MXF exterior': 'Sensira Budget · CTXF indoor + MXF outdoor',
    'Padrão · FTXM interior + MXM exterior': 'Standard · FTXM indoor + MXM outdoor',
    'Alternativa Monosplit': 'Monosplit Alternative',
    'Uma unidade exterior por cada interior — total independência por divisão': 'One outdoor unit per indoor — full independence per room',
    'IVA incluído · Excl. instalação · Gama de entrada por divisão': 'VAT included · Excl. installation · Entry-level range per room',
    'Configure as suas divisões': 'Set up your rooms',
    'Sistema configurado ✓': 'System configured ✓',
    'Preencha os dados de pelo menos uma divisão antes de gerar o PDF.': 'Please fill in the data for at least one room before generating the PDF.',
    'Preencha os dados de pelo menos uma divisão antes de solicitar orçamento.': 'Fill in the details for at least one room before requesting a quote.',
    'Por favor indique o seu nome e contacto.': 'Please enter your name and contact details.',
    'Inclua esta alternativa no seu pedido de orçamento': 'Include this alternative in your quote request',
    'Inclua esta alternativa no seu pedido de orçamento para comparação': 'Include this alternative in your quote request for comparison',
    'Inclua esta alternativa no seu pedido de orçamento para confirmar compatibilidade': 'Include this alternative in your quote request to confirm compatibility',
    'Sistema recomendado para o seu espaço. Solicite um orçamento sem compromisso e respondemos brevemente.': 'Recommended system for your space. Request a no-obligation quote and we\'ll get back to you shortly.',
    'Solicitar Orçamento Personalizado →': 'Request Personalised Quote →',
    'Recomendação baseada na área e orientação das suas divisões · Orçamento final após visita técnica': 'Recommendation based on your room dimensions and orientation · Final quote after site visit',
  },

  fr: {
    // ── NAV ──
    'Início': 'Accueil',
    'Serviços': 'Services',
    'Marcas': 'Marques',
    'Catálogos': 'Catalogues',
    'Catálogo AC': 'Catalogue CA',
    'Solar AQS': 'Solaire ECS',
    'Simulador': 'Simulateur',
    'Sobre Nós': 'À Propos',
    'Contacto': 'Contact',
    'Contactar': 'Nous Contacter',
    '← Voltar ao Site': '← Retour au Site',
    '← Voltar ao início': '← Retour à l\'Accueil',
    'Simulador AC': 'Simulateur CA',
    'Quanto vou poupar?': 'Combien vais-je économiser ?',

    // ── HERO ──
    '✦ Venda · Instalação · Assistência Técnica': '✦ Vente · Installation · Assistance Technique',
    'Climatização que': 'Climatisation qui',
    'Faz a Diferença': 'Fait la Différence',
    '🔍 Simular Instalação →': '🔍 Simuler l\'Installation →',
    '📞 Ligar Agora': '📞 Appeler Maintenant',
    'Clientes': 'Clients',
    'Anos de Experiência': 'Ans d\'Expérience',
    'Satisfação': 'Satisfaction',
    'O conforto térmico da': 'Le confort thermique de',
    'sua casa': 'votre maison',
    'em boas mãos.': 'entre de bonnes mains.',
    'Venda, instalação e assistência especializada': 'Vente, installation et assistance spécialisée',
    'em climatização em Tavira e em todo o Algarve.': 'en climatisation à Tavira et dans tout l\'Algarve.',
    'O conforto térmico da sua casa': 'Le confort thermique de votre maison',

    // ── SERVICES ──
    'O que fazemos': 'Ce que nous faisons',
    'Os Nossos Serviços': 'Nos Services',
    'Soluções completas de climatização e energia solar para habitações e empresas.': 'Solutions complètes de climatisation et d\'énergie solaire pour particuliers et entreprises.',
    'Instalação de Ar Condicionado': 'Installation de Climatisation',
    'Instalação profissional de raiz ou em substituição de equipamento existente. Trabalhamos com Daikin, Bosch, Daitsu e Samsung, aproveitando a infraestrutura sempre que possível.': 'Installation professionnelle de zéro ou en remplacement d\'équipement existant. Nous travaillons avec Daikin, Bosch, Daitsu et Samsung, en utilisant l\'infrastructure existante autant que possible.',
    'Substituição de Equipamento': 'Remplacement d\'Équipement',
    'Removemos o equipamento antigo e instalamos um novo modelo mais eficiente. Assessoria personalizada para escolher a melhor solução para o seu espaço.': 'Nous retirons l\'ancien équipement et installons un nouveau modèle plus efficace. Conseils personnalisés pour choisir la meilleure solution pour votre espace.',
    'Assistência Técnica': 'Assistance Technique',
    'Manutenção preventiva e corretiva para garantir a máxima eficiência e longevidade do seu equipamento de ar condicionado ou sistema solar.': 'Maintenance préventive et corrective pour garantir l\'efficacité maximale et la longévité de votre climatiseur ou système solaire.',
    'Higienização de Ar Condicionado': 'Hygiène de Climatisation',
    'Limpeza profunda da unidade interior ou manutenção completa (interior + exterior). Ar mais limpo, maior eficiência e relatório incluído — válido para dossier HACCP.': 'Nettoyage en profondeur de l\'unité intérieure ou maintenance complète (intérieur + extérieur). Air plus sain, meilleure efficacité et rapport inclus — valable pour dossier HACCP.',
    'Painéis Solares AQS': 'Panneaux Solaires ECS',
    'Instalação e manutenção de painéis solares para Águas Quentes Sanitárias. Representamos Bosch para soluções de energia solar eficientes e duradouras.': 'Installation et maintenance de panneaux solaires pour l\'eau chaude sanitaire. Nous représentons Bosch pour des solutions d\'énergie solaire efficaces et durables.',
    'Pedir orçamento →': 'Demander un devis →',
    'Agendar →': 'Planifier →',
    'Saber mais →': 'En savoir plus →',

    // ── BRANDS ──
    'Parceiros Oficiais': 'Partenaires Officiels',
    'Marcas que Representamos': 'Marques que nous Représentons',
    'Revendedores autorizados das melhores marcas do mercado em climatização e energia solar.': 'Revendeurs agréés des meilleures marques du marché en climatisation et énergie solaire.',
    'Ar Condicionado': 'Climatisation',

    // ── CATALOGUES CTA ──
    'Os Nossos Produtos': 'Nos Produits',
    'Consulte os nossos catálogos de equipamentos e encontre a solução ideal para a sua casa ou empresa.': 'Consultez nos catalogues d\'équipements et trouvez la solution idéale pour votre maison ou entreprise.',
    'Ar condicionado Daikin, Bosch, Daitsu e Samsung — 77 modelos disponíveis com especificações técnicas.': 'Climatisation Daikin, Bosch, Daitsu et Samsung — 77 modèles disponibles avec spécifications techniques.',
    'Ver Catálogo →': 'Voir le Catalogue →',
    'Catálogo Solar AQS': 'Catalogue Solaire ECS',
    'Painéis solares e bombas de calor Bosch para águas quentes sanitárias.': 'Panneaux solaires et pompes à chaleur Bosch pour l\'eau chaude sanitaire.',
    'Simulador de Instalação': 'Simulateur d\'Installation',
    'Descubra a potência certa para cada divisão e compare soluções mono e multisplit.': 'Découvrez la puissance idéale pour chaque pièce et comparez les solutions mono et multi-split.',
    'Iniciar Simulação →': 'Démarrer la Simulation →',
    'Configure as suas divisões, escolha a marca e obtenha a sugestão ideal.': 'Configurez vos pièces, choisissez la marque et obtenez la recommandation idéale.',
    'Alternativa mais económica': 'Alternative Économique',

    // ── WHY US ──
    'Porquê nós': 'Pourquoi Nous',
    'A Nossa Diferença': 'Notre Différence',
    'Resposta Rápida': 'Réponse Rapide',
    'Orçamento e agendamento no próprio dia. Sem esperas desnecessárias.': 'Devis et planification le jour même. Sans attentes inutiles.',
    'Marcas de Referência': 'Marques de Référence',
    'Revendedores autorizados Daikin, Bosch, Daitsu e Samsung em climatização, e Bosch em painéis solares AQS.': 'Revendeurs agréés Daikin, Bosch, Daitsu et Samsung en climatisation, et Bosch pour panneaux solaires ECS.',
    'Instalação Garantida': 'Installation Garantie',
    'Garantia na instalação com técnicos especializados e materiais de qualidade.': 'Garantie d\'installation avec des techniciens spécialisés et des matériaux de qualité.',
    'Empresa Certificada': 'Entreprise Certifiée',
    'Empresa registada e técnicos certificados para total segurança e conformidade.': 'Entreprise enregistrée et techniciens certifiés pour une sécurité et une conformité totales.',

    // ── ABOUT ──
    'Onde o Conforto': 'Où le Confort',
    'Ganha Vida': 'Prend Vie',
    'Certificação EIC': 'Certification EIC',
    'Certif. nº GF-0879': 'Certif. N° GF-0879',
    'O que nos torna especiais': 'Ce qui nous rend spéciaux',
    'Soluções personalizadas para cada cliente': 'Solutions personnalisées pour chaque client',
    'Equipamentos de última geração e eficiência energética': 'Équipements de dernière génération et efficacité énergétique',
    'Atendimento rápido, transparente e profissional': 'Service rapide, transparent et professionnel',
    'Técnicos certificados e apaixonados pelo que fazem': 'Techniciens certifiés et passionnés par leur travail',
    'Garantia de conforto em todas as estações do ano': 'Garantie de confort en toutes saisons',
    'Fale Connosco →': 'Nous Contacter →',
    'Na Ártico Climatização, não vendemos apenas soluções térmicas — entregamos experiências de conforto absoluto. Somos uma empresa recente, mas com uma alma profundamente experiente: a nossa equipa acumula mais de': 'À Ártico Climatização, nous ne vendons pas seulement des solutions thermiques — nous offrons des expériences de confort absolu. Nous sommes une entreprise récente, mais avec une âme profondément expérimentée : notre équipe cumule plus de',
    '24 anos de prática': '24 ans d\'expérience pratique',
    'no setor da climatização, com técnicos altamente qualificados e certificados.': 'dans le secteur de la climatisation, avec des techniciens hautement qualifiés et certifiés.',
    'Começámos com o propósito de fazer melhor — mais próximos, mais honestos e mais eficientes. Cada projeto é tratado com rigor, dedicação e um compromisso inabalável com a excelência.': 'Nous avons commencé avec l\'objectif de faire mieux — plus proches, plus honnêtes et plus efficaces. Chaque projet est traité avec rigueur, dévouement et un engagement indéfectible envers l\'excellence.',
    '"A nossa missão? Ir ao encontro das necessidades de cada cliente com o máximo brio, profissionalismo e atenção ao detalhe."': '"Notre mission ? Aller à la rencontre des besoins de chaque client avec le plus grand soin, professionnalisme et attention aux détails."',

    // ── CHOOSE ──
    'Qual é a certa para si?': 'Laquelle vous convient ?',
    'Ajude-me a Escolher': 'Aidez-moi à Choisir',
    'Ajudamos a escolher a certa para si': 'Nous vous aidons à choisir la bonne',
    'Cada marca tem o seu perfil. Descubra qual se adapta melhor ao seu projeto e ao seu orçamento.': 'Chaque marque a son profil. Découvrez laquelle convient le mieux à votre projet et à votre budget.',
    'Eficiência e Silêncio': 'Efficacité et Silence',
    'A Daikin é líder mundial em climatização, reconhecida pela elevada eficiência energética, funcionamento silencioso e fiabilidade a longo prazo. Para quem quer o melhor, sem compromissos.': 'Daikin est le leader mondial de la climatisation, reconnu pour sa haute efficacité énergétique, son fonctionnement silencieux et sa fiabilité à long terme. Pour ceux qui veulent le meilleur, sans compromis.',
    '✓ Eficiência A+++ em arrefecimento e aquecimento': '✓ Efficacité A+++ en refroidissement et chauffage',
    '✓ WiFi integrado (Perfera, Stylish, Emura)': '✓ WiFi intégré (Perfera, Stylish, Emura)',
    '✓ Gama mais completa: 7 a 28.000 BTU': '✓ Gamme la plus complète : 7 à 28 000 BTU',
    '✓ Design premiado — Stylish e Emura': '✓ Design primé — Stylish et Emura',
    'Ideal para: lar familiar, escritórios, quem valoriza qualidade e design a longo prazo': 'Idéal pour : maisons familiales, bureaux, ceux qui valorisent la qualité et le design à long terme',
    'Robustez e Tecnologia': 'Robustesse et Technologie',
    'A Bosch alia a robustez alemã à tecnologia de ponta, com auto-limpeza iClean (em monosplit), tratamento anticorrosivo Golden Fin e integração com Alexa, Google e Siri através do módulo WiFi, vendido à parte. Durabilidade comprovada em condições exigentes.': 'Bosch allie la robustesse allemande à la technologie de pointe, avec l\'auto-nettoyage iClean (en monosplit uniquement), le traitement anticorrosion Golden Fin et l\'intégration Alexa, Google et Siri via le module WiFi, vendu séparément. Durabilité prouvée dans des conditions exigeantes.',
    '✓ Alexa, Google e Siri (módulo WiFi vendido à parte)': '✓ Alexa, Google et Siri (module WiFi vendu séparément)',
    '✓ Auto-limpeza iClean (só em monosplit) + Super Ionizador': '✓ Auto-nettoyage iClean (monosplit uniquement) + Super Ioniseur',
    '✓ Golden Fin anticorrosivo (resistente ao sal e humidade)': '✓ Golden Fin anticorrosion (résistant au sel et à l\'humidité)',
    '✓ Ionizador, sensor de movimento e Swing 3D (Climate 6000i)': '✓ Ioniseur, détecteur de mouvement et Swing 3D (Climate 6000i)',
    '✓ Marca alemã de confiança': '✓ Marque allemande de confiance',
    'Ideal para: habitações modernas, utilizadores de assistentes de voz e domótica': 'Idéal pour : logements modernes, utilisateurs d\'assistants vocaux et domotique',
    'Relação Qualidade-Preço': 'Rapport Qualité-Prix',
    'A Daitsu oferece equipamentos de alto desempenho a preços acessíveis, com WiFi incluído de série, I Feel, Gentle Air e filtros de qualidade do ar em 5 camadas. Tecnologia premium sem pagar mais.': 'Daitsu offre des équipements haute performance à des prix abordables, avec WiFi intégré de série, I Feel, Gentle Air et filtres de qualité d\'air en 5 couches. Technologie premium sans payer plus.',
    '✓ WiFi incluído de série': '✓ WiFi inclus de série',
    '✓ I Feel — sensor de temperatura no comando': '✓ I Feel — capteur de température dans la télécommande',
    '✓ Gentle Air — distribuição suave do ar': '✓ Gentle Air — distribution douce de l\'air',
    '✓ 5 filtros de qualidade do ar': '✓ 5 filtres de qualité d\'air',
    'Ideal para: quem quer tecnologia avançada com excelente relação custo-benefício': 'Idéal pour : ceux qui veulent une technologie avancée avec un excellent rapport coût-bénéfice',
    'Inovação WindFree™': 'Innovation WindFree™',
    'A Samsung reinventou o conforto com a tecnologia WindFree™ — arrefece sem criar correntes de ar frio direto. Com Wi-Fi SmartThings integrado, sensor de movimento radar e filtro PM2.5, é a escolha certa para quem quer conforto real.': 'Samsung a réinventé le confort avec la technologie WindFree™ — elle refroidit sans créer de courants d\'air froid direct. Avec le Wi-Fi SmartThings intégré, un capteur de mouvement radar et un filtre PM2.5, c\'est le bon choix pour ceux qui veulent un vrai confort.',
    '✓ WindFree™ — sem correntes de ar frio direto': '✓ WindFree™ — sans courants d\'air froid direct',
    '✓ Wi-Fi SmartThings integrado de série': '✓ Wi-Fi SmartThings intégré de série',
    '✓ Sensor de Movimento Radar (Première+)': '✓ Capteur de mouvement radar (Première+)',
    '✓ Filtro PM2.5 + auto-limpeza Freeze Wash': '✓ Filtre PM2.5 + auto-nettoyage Freeze Wash',
    'Ideal para: quem sofre com ar frio direto, utilizadores de domótica Samsung': 'Idéal pour : ceux sensibles aux courants d\'air froid, utilisateurs de domotique Samsung',
    'WindFree™ sem correntes de ar frio': 'WindFree™ sans courants d\'air froid',
    'Ainda tem dúvidas? O nosso simulador calcula a potência certa e sugere o equipamento ideal para a sua casa.': 'Vous avez encore des doutes ? Notre simulateur calcule la puissance correcte et suggère l\'équipement idéal pour votre maison.',
    '🔍 Vamos Simular! →': '🔍 Simulons ! →',

    // ── REVIEWS ──
    'Clientes reais, palavras reais': 'Vrais clients, vrais mots',
    'O Que Dizem de Nós': 'Ce qu\'ils Disent de Nous',
    'Avaliações verificadas no Google Business Profile.': 'Avis vérifiés sur Google Business Profile.',
    'Deixar Review →': 'Laisser un Avis →',
    'Ver Todas as Reviews no Google': 'Voir Tous les Avis sur Google',

    // ── SOLAR BENEFITS ──
    '☀️ Energia Solar · Algarve': '☀️ Énergie Solaire · Algarve',
    '+300 dias de sol por ano.': '+300 jours de soleil par an.',
    'Aproveite-os.': 'Profitez-en.',
    'O Algarve é um dos locais mais privilegiados da Europa para energia solar. Cada sistema AQS que instalamos é um passo para uma casa mais autónoma e uma fatura mais leve.': 'L\'Algarve est l\'un des endroits les plus privilégiés d\'Europe pour l\'énergie solaire. Chaque système ECS que nous installons est un pas vers une maison plus autonome et une facture allégée.',
    'Até 75% de poupança': 'Jusqu\'à 75 % d\'économies',
    'Na fatura anual de água quente sanitária': 'Sur la facture annuelle d\'eau chaude sanitaire',
    'Dedução IRS 30%': 'Déduction fiscale 30 %',
    'Até 700€ de dedução no IRS por agregado familiar': 'Jusqu\'à 700 € de déduction fiscale par foyer',
    'Valorização do imóvel': 'Valorisation du bien',
    'Sistemas certificados aumentam o valor da habitação em 5–8%': 'Les systèmes certifiés augmentent la valeur du bien de 5 à 8 %',
    '25+ anos de vida útil': 'Durée de vie 25+ ans',
    'Tecnologia durável com retorno do investimento garantido': 'Technologie durable avec retour sur investissement garanti',
    '☀️ Ver Sistemas Solares →': '☀️ Voir les systèmes solaires →',
    '⚡ Ver Retorno Solar →': '⚡ Voir les économies solaires →',

    // ── CONTACT ──
    'Fale Connosco': 'Nous Contacter',
    'Estamos disponíveis para responder a todas as suas dúvidas.': 'Nous sommes disponibles pour répondre à toutes vos questions.',
    'Telefone': 'Téléphone',
    'Envie-nos uma mensagem diretamente': 'Envoyez-nous un message directement',
    'Iniciar Conversa': 'Démarrer la Conversation',
    'Email': 'E-mail',
    'Horário': 'Horaires',
    'Segunda a Sexta:': 'Lundi au Vendredi :',

    // ── COVERAGE ──
    'Onde trabalhamos': 'Où Nous Travaillons',
    'Área de Serviço': 'Zone de Service',
    'Prestamos serviço em todo o Algarve Oriental e Central, com deslocação rápida às seguintes localidades:': 'Nous intervenons dans tout l\'Algarve Oriental et Central, avec déplacement rapide vers les localités suivantes :',
    'Fora destas localidades?': 'En dehors de ces localités ?',
    'Contacte-nos': 'Contactez-nous',
    '— cada projeto é analisado individualmente.': '— chaque projet est analysé individuellement.',

    // ── CALCULADORA ──
    'Ver Poupança no AC': 'Voir les Économies AC',
    'Ver Poupança no AC →': 'Voir les Économies AC →',
    '⚡ Ver Poupança no AC →': '⚡ Voir les Économies AC →',
    'Substitua e poupe em energia': 'Remplacez et économisez sur l\'énergie',

    // ── RECRUTAMENTO ──
    'Recrutamento': 'Recrutement',

    // ── FOOTER ──
    'Todos os direitos reservados': 'Tous droits réservés',
    'Política de Privacidade': 'Politique de Confidentialité',
    'Política de Cookies': 'Politique de Cookies',
    'Legislação F-Gas': 'Législation F-Gaz',
    'Livro de Reclamações': 'Livre de Réclamations',
    'Certif. EIC nº GF-0879': 'Certif. EIC N° GF-0879',
    '© 2025 ARTICOCLIMA · Todos os direitos reservados': '© 2025 ARTICOCLIMA · Tous droits réservés',
    '© 2026 ARTICOCLIMA · Todos os direitos reservados': '© 2026 ARTICOCLIMA · Tous droits réservés',
    'Perguntas Frequentes': 'Questions Fréquentes',

    // ── FORM ──
    'Nome': 'Nom',
    'Contacto (telemóvel ou e-mail)': 'Contact (portable ou e-mail)',
    'Marca do equipamento': 'Marque de l\'équipement',
    'Tipo de sistema': 'Type de système',
    'Descrição da anomalia / tipo de manutenção': 'Description de l\'anomalie / type de maintenance',
    'Selecione...': 'Sélectionner...',
    'Outra': 'Autre',
    'Enviar Pedido →': 'Envoyer la Demande →',
    '✅ Pedido enviado! Entraremos em contacto brevemente.': '✅ Demande envoyée ! Nous vous contacterons bientôt.',

    // ── SIMULATOR ──
    'Ferramenta Online': 'Outil en Ligne',
    'Diga-nos como são as suas divisões e calculamos a potência certa. Compare soluções mono e multisplit das marcas que representamos.': 'Dites-nous comment sont vos pièces et nous calculerons la puissance adéquate. Comparez les solutions mono et multisplit des marques que nous représentons.',
    'Divisões': 'Pièces',
    'Detalhes': 'Détails',
    'Sugestão': 'Suggestion',
    'Quantas divisões pretende climatizar?': 'Combien de pièces souhaitez-vous climatiser ?',
    'Selecione o número de divisões da sua habitação onde quer instalar ar condicionado.': 'Sélectionnez le nombre de pièces de votre logement où vous souhaitez installer la climatisation.',
    'Clique no número para avançar automaticamente.': 'Cliquez sur le numéro pour avancer automatiquement.',
    'Marca preferida': 'Marque préférée',
    '(pode mudar na sugestão final)': '(peut être changé dans la suggestion finale)',
    'Detalhe cada divisão': 'Détaillez chaque pièce',
    'Preencha as dimensões e as condições de cada divisão para calcularmos a potência necessária.': 'Remplissez les dimensions et les conditions de chaque pièce pour que nous calculions la puissance nécessaire.',
    '← Voltar': '← Retour',
    'Ver Sugestão →': 'Voir la Suggestion →',
    '← Rever detalhes': '← Revoir les détails',
    '📄 Guardar PDF': '📄 Enregistrer PDF',

    // ── SIMULATOR JS (dynamic) ──
    'Preencha os dados da divisão': 'Remplissez les données de la pièce',
    'Nome da divisão': 'Nom de la pièce',
    'Tipo de divisão': 'Type de pièce',
    'Quarto': 'Chambre',
    'Sala': 'Salon',
    'Cozinha': 'Cuisine',
    'Outro': 'Autre',
    'Sala aberta para cozinha (+3.000 BTU)': 'Ouvert sur cuisine (+3 000 BTU)',
    'Área (m²)': 'Surface (m²)',
    'Altura (m)': 'Hauteur (m)',
    'Janelas': 'Fenêtres',
    'Exposição solar': 'Exposition solaire',
    'Sul': 'Sud',
    'Norte': 'Nord',
    'Este': 'Est',
    'Oeste': 'Ouest',
    'Remover': 'Supprimer',
    'Remover divisão': 'Supprimer la pièce',
    'Modelo sugerido': 'Modèle suggéré',
    'Preencha a área para ver o modelo sugerido': 'Remplissez la surface pour voir le modèle suggéré',
    'Sistema Individual': 'Système Individuel',
    'Multisplit': 'Multisplit',
    'Multisplit Budget': 'Multisplit Budget',
    'Cor:': 'Couleur :',
    'Branco': 'Blanc',
    'Prateado': 'Argenté',
    'Preto': 'Noir',
    'Mudar modelo →': 'Changer de modèle →',
    'Escolha o modelo para ': 'Choisissez le modèle pour ',
    'Potência necessária: ': 'Puissance requise : ',
    ' · Marca: ': ' · Marque : ',
    'Unidade interior · sistema total: ': 'Unité intérieure · total système : ',
    'Série económica': 'Gamme économique',
    'Filtro PM2.5': 'Filtre PM2.5',
    'Exterior': 'Unité extérieure',
    'Filtro básico': 'Filtre basique',
    'Auto-restart': 'Redémarrage automatique',
    'Modo I-Feel': 'Mode I-Feel',
    'WiFi integrado': 'WiFi intégré',
    'Purificador de ar': 'Purificateur d\'air',
    'App Daikin Online': 'App Daikin Online',
    'Design icónico': 'Design iconique',
    '8 cores disponíveis': '8 couleurs disponibles',
    'Tecido Azul': 'Tissu Bleu',
    'Tecido Cinzento': 'Tissu Gris',
    'Pele Castanha': 'Cuir Marron',
    'Madeira Clara': 'Bois Clair',
    'Madeira Escura': 'Bois Foncé',
    '3 cores disponíveis': '3 couleurs disponibles',
    'Auto-limpeza iClean': 'Auto-nettoyage iClean',
    'Super Ionizador': 'Super Ioniseur',
    'Golden Fin anticorrosivo': 'Golden Fin anticorrosion',
    'Ionizador': 'Ioniseur',
    'Sensor de movimento': 'Capteur de mouvement',
    'Sensor de presença': 'Détecteur de présence',
    'Ionizador avançado': 'Ioniseur avancé',
    'WiFi incluído': 'WiFi inclus',
    'WiFi opcional (acessório)': 'WiFi en option (accessoire)',
    'Quer o módulo WiFi para controlo por app? (acessório, custo adicional)': 'Voulez-vous le module WiFi pour le contrôle par application ? (accessoire, coût supplémentaire)',
    'Sim, quero o módulo WiFi': 'Oui, je veux le module WiFi',
    'Não, obrigado': 'Non, merci',
    'Por favor indique se quer o módulo WiFi.': 'Veuillez indiquer si vous voulez le module WiFi.',
    'Módulo WiFi (acessório): ': 'Module WiFi (accessoire) : ',
    'Sim': 'Oui',
    'Não': 'Non',
    'I Feel': 'I Feel',
    'IA+': 'IA+',
    '5 filtros': '5 filtres',
    '★ Mais económico': '★ Meilleur prix',
    'vs. opção base': 'vs. option de base',
    'Sistema individual': 'Système individuel',
    'Unidade exterior partilhada': 'Unité extérieure partagée',
    'zonas': 'zones',
    'para: ': 'pour : ',
    'divisão': 'pièce',
    'divisões': 'pièces',
    'Monosplit': 'Monosplit',
    'Sistema multisplit': 'Système multisplit',
    'Multisplit Budget Sensira': 'Multisplit Budget Sensira',
    'A sua configuração ': 'Votre configuration ',
    ' configuração': '',
    'Total equipamentos': 'Total équipements',
    'IVA incluído · Exclui instalação, suportes e materiais': 'TVA incluse · Hors installation, supports et matériaux',
    ' também resolve esta necessidade': ' couvre également ce besoin',
    'desde ': 'à partir de ',
    '· IVA inc. · Excl. instalação': '· TVA inc. · Hors installation',
    'Compare as 4 marcas para esta configuração': 'Comparez les 4 marques pour cette configuration',
    'Melhor Preço': 'Meilleur Prix',
    'Selecionada': 'Sélectionnée',
    'Ver esta opção →': 'Voir cette option →',
    'Objetivo da instalação': 'Objectif de l\'installation',
    'Instalação de equipamento novo com pré-instalação': 'Installation d\'un équipement neuf avec pré-installation existante',
    'Substituição do equipamento antigo': 'Remplacement de l\'ancien équipement',
    'Instalação do equipamento sem pré-instalação': 'Installation de l\'équipement sans pré-installation',
    'Por favor indique o objetivo da instalação.': 'Veuillez indiquer l\'objectif de l\'installation.',
    'Objetivo: ': 'Objectif : ',
    'Exterior: ': 'Unité extérieure : ',
    'Exterior partilhado — ': 'Extérieur partagé — ',
    'Multisplit mais económico': 'Multisplit le plus économique',
    'Mesma unidade exterior partilhada — interiores mais económicos · ': 'Même unité extérieure partagée — unités intérieures plus économiques · ',
    'IVA incluído · Excl. instalação · Peça orçamento para confirmar compatibilidade': 'TVA incluse · Hors installation · Demandez un devis pour confirmer la compatibilité',
    'Alternativa Multisplit': 'Alternative Multisplit',
    'Mesmo com modelos diferentes, pode instalar uma unidade exterior partilhada · ': 'Même avec des modèles différents, vous pouvez installer une unité extérieure partagée · ',
    'IVA incluído · Excl. instalação · Peça-nos orçamento para confirmar compatibilidade': 'TVA incluse · Hors installation · Demandez-nous un devis pour confirmer la compatibilité',
    'Sensira Budget · CTXF interior + MXF exterior': 'Sensira Budget · CTXF intérieur + MXF extérieur',
    'Padrão · FTXM interior + MXM exterior': 'Standard · FTXM intérieur + MXM extérieur',
    'Alternativa Monosplit': 'Alternative Monosplit',
    'Uma unidade exterior por cada interior — total independência por divisão': 'Une unité extérieure par unité intérieure — indépendance totale par pièce',
    'IVA incluído · Excl. instalação · Gama de entrada por divisão': 'TVA incluse · Hors installation · Gamme d\'entrée par pièce',
    'Configure as suas divisões': 'Configurez vos pièces',
    'Sistema configurado ✓': 'Système configuré ✓',
    'Preencha os dados de pelo menos uma divisão antes de gerar o PDF.': 'Veuillez renseigner les données d\'au moins une pièce avant de générer le PDF.',
    'Preencha os dados de pelo menos uma divisão antes de solicitar orçamento.': 'Remplissez les données d\'au moins une pièce avant de demander un devis.',
    'Por favor indique o seu nome e contacto.': 'Veuillez indiquer votre nom et votre contact.',
    'Inclua esta alternativa no seu pedido de orçamento': 'Incluez cette alternative dans votre demande de devis',
    'Inclua esta alternativa no seu pedido de orçamento para comparação': 'Incluez cette alternative dans votre demande de devis pour comparaison',
    'Inclua esta alternativa no seu pedido de orçamento para confirmar compatibilidade': 'Incluez cette alternative dans votre demande de devis pour confirmer la compatibilité',
    'Sistema recomendado para o seu espaço. Solicite um orçamento sem compromisso e respondemos brevemente.': 'Système recommandé pour votre espace. Demandez un devis sans engagement et nous vous répondrons rapidement.',
    'Solicitar Orçamento Personalizado →': 'Demander un Devis Personnalisé →',
    'Recomendação baseada na área e orientação das suas divisões · Orçamento final após visita técnica': 'Recommandation basée sur la superficie et l\'orientation de vos pièces · Devis final après visite technique',
  },

  es: {
    // ── NAV ──
    'Início': 'Inicio',
    'Serviços': 'Servicios',
    'Marcas': 'Marcas',
    'Catálogos': 'Catálogos',
    'Catálogo AC': 'Catálogo AC',
    'Solar AQS': 'Solar ACS',
    'Simulador': 'Simulador',
    'Sobre Nós': 'Sobre Nosotros',
    'Contacto': 'Contacto',
    'Contactar': 'Contactarnos',
    '← Voltar ao Site': '← Volver al Sitio',
    '← Voltar ao início': '← Volver al Inicio',
    'Simulador AC': 'Simulador AC',
    'Quanto vou poupar?': '¿Cuánto voy a ahorrar?',

    // ── HERO ──
    '✦ Venda · Instalação · Assistência Técnica': '✦ Venta · Instalación · Asistencia Técnica',
    'Climatização que': 'Climatización que',
    'Faz a Diferença': 'Marca la Diferencia',
    '🔍 Simular Instalação →': '🔍 Simular Instalación →',
    '📞 Ligar Agora': '📞 Llamar Ahora',
    'Clientes': 'Clientes',
    'Anos de Experiência': 'Años de Experiencia',
    'Satisfação': 'Satisfacción',
    'O conforto térmico da': 'El confort térmico de',
    'sua casa': 'su casa',
    'em boas mãos.': 'en buenas manos.',
    'Venda, instalação e assistência especializada': 'Venta, instalación y asistencia especializada',
    'em climatização em Tavira e em todo o Algarve.': 'en climatización en Tavira y en todo el Algarve.',
    'O conforto térmico da sua casa': 'El confort térmico de su casa',

    // ── SERVICES ──
    'O que fazemos': 'Lo que hacemos',
    'Os Nossos Serviços': 'Nuestros Servicios',
    'Soluções completas de climatização e energia solar para habitações e empresas.': 'Soluciones completas de climatización y energía solar para hogares y empresas.',
    'Instalação de Ar Condicionado': 'Instalación de Aire Acondicionado',
    'Instalação profissional de raiz ou em substituição de equipamento existente. Trabalhamos com Daikin, Bosch, Daitsu e Samsung, aproveitando a infraestrutura sempre que possível.': 'Instalación profesional desde cero o en sustitución de equipos existentes. Trabajamos con Daikin, Bosch, Daitsu y Samsung, aprovechando la infraestructura siempre que sea posible.',
    'Substituição de Equipamento': 'Sustitución de Equipos',
    'Removemos o equipamento antigo e instalamos um novo modelo mais eficiente. Assessoria personalizada para escolher a melhor solução para o seu espaço.': 'Retiramos el equipo antiguo e instalamos un nuevo modelo más eficiente. Asesoramiento personalizado para elegir la mejor solución para su espacio.',
    'Assistência Técnica': 'Asistencia Técnica',
    'Manutenção preventiva e corretiva para garantir a máxima eficiência e longevidade do seu equipamento de ar condicionado ou sistema solar.': 'Mantenimiento preventivo y correctivo para garantizar la máxima eficiencia y longevidad de su equipo de aire acondicionado o sistema solar.',
    'Higienização de Ar Condicionado': 'Higienización de Aire Acondicionado',
    'Limpeza profunda da unidade interior ou manutenção completa (interior + exterior). Ar mais limpo, maior eficiência e relatório incluído — válido para dossier HACCP.': 'Limpieza profunda de la unidad interior o mantenimiento completo (interior + exterior). Aire más limpio, mayor eficiencia e informe incluido — válido para expediente HACCP.',
    'Painéis Solares AQS': 'Paneles Solares ACS',
    'Instalação e manutenção de painéis solares para Águas Quentes Sanitárias. Representamos Bosch para soluções de energia solar eficientes e duradouras.': 'Instalación y mantenimiento de paneles solares para Agua Caliente Sanitaria. Representamos a Bosch para soluciones de energía solar eficientes y duraderas.',
    'Pedir orçamento →': 'Solicitar presupuesto →',
    'Agendar →': 'Agendar →',
    'Saber mais →': 'Saber más →',

    // ── BRANDS ──
    'Parceiros Oficiais': 'Socios Oficiales',
    'Marcas que Representamos': 'Marcas que Representamos',
    'Revendedores autorizados das melhores marcas do mercado em climatização e energia solar.': 'Revendedores autorizados de las mejores marcas del mercado en climatización y energía solar.',
    'Ar Condicionado': 'Aire Acondicionado',

    // ── CATALOGUES CTA ──
    'Os Nossos Produtos': 'Nuestros Productos',
    'Consulte os nossos catálogos de equipamentos e encontre a solução ideal para a sua casa ou empresa.': 'Consulte nuestros catálogos de equipos y encuentre la solución ideal para su casa o empresa.',
    'Ar condicionado Daikin, Bosch, Daitsu e Samsung — 77 modelos disponíveis com especificações técnicas.': 'Aire acondicionado Daikin, Bosch, Daitsu y Samsung — 77 modelos disponibles con especificaciones técnicas.',
    'Ver Catálogo →': 'Ver Catálogo →',
    'Catálogo Solar AQS': 'Catálogo Solar ACS',
    'Painéis solares e bombas de calor Bosch para águas quentes sanitárias.': 'Paneles solares y bombas de calor Bosch para agua caliente sanitaria.',
    'Simulador de Instalação': 'Simulador de Instalación',
    'Descubra a potência certa para cada divisão e compare soluções mono e multisplit.': 'Descubra la potencia adecuada para cada habitación y compare soluciones mono y multisplit.',
    'Iniciar Simulação →': 'Iniciar Simulación →',
    'Configure as suas divisões, escolha a marca e obtenha a sugestão ideal.': 'Configure sus habitaciones, elija la marca y obtenga la recomendación ideal.',
    'Alternativa mais económica': 'Alternativa Económica',

    // ── WHY US ──
    'Porquê nós': 'Por qué Nosotros',
    'A Nossa Diferença': 'Nuestra Diferencia',
    'Resposta Rápida': 'Respuesta Rápida',
    'Orçamento e agendamento no próprio dia. Sem esperas desnecessárias.': 'Presupuesto y programación el mismo día. Sin esperas innecesarias.',
    'Marcas de Referência': 'Marcas de Referencia',
    'Revendedores autorizados Daikin, Bosch, Daitsu e Samsung em climatização, e Bosch em painéis solares AQS.': 'Revendedores autorizados de Daikin, Bosch, Daitsu y Samsung en climatización, y Bosch en paneles solares ACS.',
    'Instalação Garantida': 'Instalación Garantizada',
    'Garantia na instalação com técnicos especializados e materiais de qualidade.': 'Garantía en la instalación con técnicos especializados y materiales de calidad.',
    'Empresa Certificada': 'Empresa Certificada',
    'Empresa registada e técnicos certificados para total segurança e conformidade.': 'Empresa registrada y técnicos certificados para total seguridad y cumplimiento.',

    // ── ABOUT ──
    'Onde o Conforto': 'Donde el Confort',
    'Ganha Vida': 'Cobra Vida',
    'Certificação EIC': 'Certificación EIC',
    'Certif. nº GF-0879': 'Certif. N.º GF-0879',
    'O que nos torna especiais': 'Lo que nos hace especiales',
    'Soluções personalizadas para cada cliente': 'Soluciones personalizadas para cada cliente',
    'Equipamentos de última geração e eficiência energética': 'Equipos de última generación y eficiencia energética',
    'Atendimento rápido, transparente e profissional': 'Atención rápida, transparente y profesional',
    'Técnicos certificados e apaixonados pelo que fazem': 'Técnicos certificados y apasionados por lo que hacen',
    'Garantia de conforto em todas as estações do ano': 'Garantía de confort en todas las estaciones del año',
    'Fale Connosco →': 'Hablemos →',
    'Na Ártico Climatização, não vendemos apenas soluções térmicas — entregamos experiências de conforto absoluto. Somos uma empresa recente, mas com uma alma profundamente experiente: a nossa equipa acumula mais de': 'En Ártico Climatização, no solo vendemos soluciones térmicas — entregamos experiencias de confort absoluto. Somos una empresa reciente, pero con un alma profundamente experimentada: nuestro equipo acumula más de',
    '24 anos de prática': '24 años de práctica',
    'no setor da climatização, com técnicos altamente qualificados e certificados.': 'en el sector de la climatización, con técnicos altamente cualificados y certificados.',
    'Começámos com o propósito de fazer melhor — mais próximos, mais honestos e mais eficientes. Cada projeto é tratado com rigor, dedicação e um compromisso inabalável com a excelência.': 'Comenzamos con el propósito de hacer mejor — más cercanos, más honestos y más eficientes. Cada proyecto se trata con rigor, dedicación y un compromiso inquebrantable con la excelencia.',
    '"A nossa missão? Ir ao encontro das necessidades de cada cliente com o máximo brio, profissionalismo e atenção ao detalhe."': '"¿Nuestra misión? Ir al encuentro de las necesidades de cada cliente con el máximo orgullo, profesionalismo y atención al detalle."',

    // ── CHOOSE ──
    'Qual é a certa para si?': '¿Cuál es la adecuada para usted?',
    'Ajude-me a Escolher': 'Ayúdame a Elegir',
    'Ajudamos a escolher a certa para si': 'Le ayudamos a elegir la adecuada',
    'Cada marca tem o seu perfil. Descubra qual se adapta melhor ao seu projeto e ao seu orçamento.': 'Cada marca tiene su perfil. Descubra cuál se adapta mejor a su proyecto y presupuesto.',
    'Eficiência e Silêncio': 'Eficiencia y Silencio',
    'A Daikin é líder mundial em climatização, reconhecida pela elevada eficiência energética, funcionamento silencioso e fiabilidade a longo prazo. Para quem quer o melhor, sem compromissos.': 'Daikin es el líder mundial en climatización, reconocida por su alta eficiencia energética, funcionamiento silencioso y fiabilidad a largo plazo. Para quienes quieren lo mejor, sin compromisos.',
    '✓ Eficiência A+++ em arrefecimento e aquecimento': '✓ Eficiencia A+++ en refrigeración y calefacción',
    '✓ WiFi integrado (Perfera, Stylish, Emura)': '✓ WiFi integrado (Perfera, Stylish, Emura)',
    '✓ Gama mais completa: 7 a 28.000 BTU': '✓ Gama más completa: 7 a 28.000 BTU',
    '✓ Design premiado — Stylish e Emura': '✓ Diseño premiado — Stylish y Emura',
    'Ideal para: lar familiar, escritórios, quem valoriza qualidade e design a longo prazo': 'Ideal para: hogares familiares, oficinas, quienes valoran la calidad y el diseño a largo plazo',
    'Robustez e Tecnologia': 'Robustez y Tecnología',
    'A Bosch alia a robustez alemã à tecnologia de ponta, com auto-limpeza iClean (em monosplit), tratamento anticorrosivo Golden Fin e integração com Alexa, Google e Siri através do módulo WiFi, vendido à parte. Durabilidade comprovada em condições exigentes.': 'Bosch combina la robustez alemana con la tecnología punta, con autolimpieza iClean (solo en monosplit), tratamiento anticorrosión Golden Fin e integración con Alexa, Google y Siri a través del módulo WiFi, que se vende por separado. Durabilidad probada en condiciones exigentes.',
    '✓ Alexa, Google e Siri (módulo WiFi vendido à parte)': '✓ Alexa, Google y Siri (módulo WiFi se vende por separado)',
    '✓ Auto-limpeza iClean (só em monosplit) + Super Ionizador': '✓ Autolimpieza iClean (solo monosplit) + Super Ionizador',
    '✓ Golden Fin anticorrosivo (resistente ao sal e humidade)': '✓ Golden Fin anticorrosión (resistente a la sal y la humedad)',
    '✓ Ionizador, sensor de movimento e Swing 3D (Climate 6000i)': '✓ Ionizador, sensor de movimiento y Swing 3D (Climate 6000i)',
    '✓ Marca alemã de confiança': '✓ Marca alemana de confianza',
    'Ideal para: habitações modernas, utilizadores de assistentes de voz e domótica': 'Ideal para: viviendas modernas, usuarios de asistentes de voz y domótica',
    'Relação Qualidade-Preço': 'Relación Calidad-Precio',
    'A Daitsu oferece equipamentos de alto desempenho a preços acessíveis, com WiFi incluído de série, I Feel, Gentle Air e filtros de qualidade do ar em 5 camadas. Tecnologia premium sem pagar mais.': 'Daitsu ofrece equipos de alto rendimiento a precios asequibles, con WiFi incluido de serie, I Feel, Gentle Air y filtros de calidad del aire en 5 capas. Tecnología premium sin pagar más.',
    '✓ WiFi incluído de série': '✓ WiFi incluido de serie',
    '✓ I Feel — sensor de temperatura no comando': '✓ I Feel — sensor de temperatura en el mando',
    '✓ Gentle Air — distribuição suave do ar': '✓ Gentle Air — distribución suave del aire',
    '✓ 5 filtros de qualidade do ar': '✓ 5 filtros de calidad del aire',
    'Ideal para: quem quer tecnologia avançada com excelente relação custo-benefício': 'Ideal para: quienes quieren tecnología avanzada con excelente relación coste-beneficio',
    'Inovação WindFree™': 'Innovación WindFree™',
    'A Samsung reinventou o conforto com a tecnologia WindFree™ — arrefece sem criar correntes de ar frio direto. Com Wi-Fi SmartThings integrado, sensor de movimento radar e filtro PM2.5, é a escolha certa para quem quer conforto real.': 'Samsung reinventó el confort con la tecnología WindFree™ — enfría sin crear corrientes de aire frío directo. Con Wi-Fi SmartThings integrado, sensor de movimiento radar y filtro PM2.5, es la elección correcta para quienes quieren confort real.',
    '✓ WindFree™ — sem correntes de ar frio direto': '✓ WindFree™ — sin corrientes de aire frío directo',
    '✓ Wi-Fi SmartThings integrado de série': '✓ Wi-Fi SmartThings integrado de serie',
    '✓ Sensor de Movimento Radar (Première+)': '✓ Sensor de movimiento radar (Première+)',
    '✓ Filtro PM2.5 + auto-limpeza Freeze Wash': '✓ Filtro PM2.5 + autolimpieza Freeze Wash',
    'Ideal para: quem sofre com ar frio direto, utilizadores de domótica Samsung': 'Ideal para: quienes sufren con el aire frío directo, usuarios de domótica Samsung',
    'WindFree™ sem correntes de ar frio': 'WindFree™ sin corrientes de aire frío',
    'Ainda tem dúvidas? O nosso simulador calcula a potência certa e sugere o equipamento ideal para a sua casa.': '¿Todavía tiene dudas? Nuestro simulador calcula la potencia correcta y sugiere el equipo ideal para su casa.',
    '🔍 Vamos Simular! →': '🔍 ¡Vamos a Simular! →',

    // ── REVIEWS ──
    'Clientes reais, palavras reais': 'Clientes reales, palabras reales',
    'O Que Dizem de Nós': 'Lo que Dicen de Nosotros',
    'Avaliações verificadas no Google Business Profile.': 'Reseñas verificadas en Google Business Profile.',
    'Deixar Review →': 'Dejar Reseña →',
    'Ver Todas as Reviews no Google': 'Ver Todas las Reseñas en Google',
    '☀️ Energia Solar · Algarve': '☀️ Energía Solar · Algarve',
    '+300 dias de sol por ano.': '+300 días de sol al año.',
    'Aproveite-os.': 'Aprovéchelos.',
    'O Algarve é um dos locais mais privilegiados da Europa para energia solar. Cada sistema AQS que instalamos é um passo para uma casa mais autónoma e uma fatura mais leve.': 'El Algarve es uno de los lugares más privilegiados de Europa para la energía solar. Cada sistema ACS que instalamos es un paso hacia una casa más autónoma y una factura más ligera.',
    'Até 75% de poupança': 'Hasta un 75% de ahorro',
    'Na fatura anual de água quente sanitária': 'En la factura anual de agua caliente sanitaria',
    'Dedução IRS 30%': 'Deducción fiscal 30%',
    'Até 700€ de dedução no IRS por agregado familiar': 'Hasta 700€ de deducción fiscal por unidad familiar',
    'Valorização do imóvel': 'Revalorización del inmueble',
    'Sistemas certificados aumentam o valor da habitação em 5–8%': 'Los sistemas certificados aumentan el valor de la vivienda en un 5–8%',
    '25+ anos de vida útil': 'Más de 25 años de vida útil',
    'Tecnologia durável com retorno do investimento garantido': 'Tecnología duradera con retorno de la inversión garantizado',
    '☀️ Ver Sistemas Solares →': '☀️ Ver sistemas solares →',
    '⚡ Ver Retorno Solar →': '⚡ Ver el ahorro solar →',

    // ── CONTACT ──
    'Fale Connosco': 'Contáctenos',
    'Estamos disponíveis para responder a todas as suas dúvidas.': 'Estamos disponibles para responder a todas sus dudas.',
    'Telefone': 'Teléfono',
    'Envie-nos uma mensagem diretamente': 'Envíenos un mensaje directamente',
    'Iniciar Conversa': 'Iniciar Conversación',
    'Email': 'Correo electrónico',
    'Horário': 'Horario',
    'Segunda a Sexta:': 'Lunes a Viernes:',

    // ── COVERAGE ──
    'Onde trabalhamos': 'Dónde Trabajamos',
    'Área de Serviço': 'Área de Servicio',
    'Prestamos serviço em todo o Algarve Oriental e Central, com deslocação rápida às seguintes localidades:': 'Prestamos servicio en todo el Algarve Oriental y Central, con desplazamiento rápido a las siguientes localidades:',
    'Fora destas localidades?': '¿Fuera de estas localidades?',
    'Contacte-nos': 'Contáctenos',
    '— cada projeto é analisado individualmente.': '— cada proyecto se analiza individualmente.',

    // ── CALCULADORA ──
    'Ver Poupança no AC': 'Ver Ahorro en AC',
    'Ver Poupança no AC →': 'Ver Ahorro en AC →',
    '⚡ Ver Poupança no AC →': '⚡ Ver Ahorro en AC →',
    'Substitua e poupe em energia': 'Sustituya y ahorre en energía',

    // ── RECRUTAMENTO ──
    'Recrutamento': 'Empleo',

    // ── FOOTER ──
    'Todos os direitos reservados': 'Todos los derechos reservados',
    'Política de Privacidade': 'Política de Privacidad',
    'Política de Cookies': 'Política de Cookies',
    'Legislação F-Gas': 'Legislación F-Gas',
    'Livro de Reclamações': 'Libro de Reclamaciones',
    'Certif. EIC nº GF-0879': 'Certif. EIC N.º GF-0879',
    '© 2025 ARTICOCLIMA · Todos os direitos reservados': '© 2025 ARTICOCLIMA · Todos los derechos reservados',
    '© 2026 ARTICOCLIMA · Todos os direitos reservados': '© 2026 ARTICOCLIMA · Todos los derechos reservados',
    'Perguntas Frequentes': 'Preguntas Frecuentes',

    // ── FORM ──
    'Nome': 'Nombre',
    'Contacto (telemóvel ou e-mail)': 'Contacto (móvil o correo electrónico)',
    'Marca do equipamento': 'Marca del equipo',
    'Tipo de sistema': 'Tipo de sistema',
    'Descrição da anomalia / tipo de manutenção': 'Descripción de la anomalía / tipo de mantenimiento',
    'Selecione...': 'Seleccionar...',
    'Outra': 'Otra',
    'Enviar Pedido →': 'Enviar Solicitud →',
    '✅ Pedido enviado! Entraremos em contacto brevemente.': '✅ ¡Solicitud enviada! Nos pondremos en contacto en breve.',

    // ── SIMULATOR ──
    'Ferramenta Online': 'Herramienta Online',
    'Diga-nos como são as suas divisões e calculamos a potência certa. Compare soluções mono e multisplit das marcas que representamos.': 'Díganos cómo son sus habitaciones y calcularemos la potencia correcta. Compare soluciones mono y multisplit de las marcas que representamos.',
    'Divisões': 'Habitaciones',
    'Detalhes': 'Detalles',
    'Sugestão': 'Sugerencia',
    'Quantas divisões pretende climatizar?': '¿Cuántas habitaciones desea climatizar?',
    'Selecione o número de divisões da sua habitação onde quer instalar ar condicionado.': 'Seleccione el número de habitaciones de su vivienda donde quiere instalar el aire acondicionado.',
    'Clique no número para avançar automaticamente.': 'Haga clic en el número para avanzar automáticamente.',
    'Marca preferida': 'Marca preferida',
    '(pode mudar na sugestão final)': '(puede cambiar en la sugerencia final)',
    'Detalhe cada divisão': 'Detalle cada habitación',
    'Preencha as dimensões e as condições de cada divisão para calcularmos a potência necessária.': 'Rellene las dimensiones y condiciones de cada habitación para que calculemos la potencia necesaria.',
    '← Voltar': '← Volver',
    'Ver Sugestão →': 'Ver Sugerencia →',
    '← Rever detalhes': '← Revisar detalles',
    '📄 Guardar PDF': '📄 Guardar PDF',

    // ── SIMULATOR JS (dynamic) ──
    'Preencha os dados da divisão': 'Rellene los datos de la habitación',
    'Nome da divisão': 'Nombre de la habitación',
    'Tipo de divisão': 'Tipo de habitación',
    'Quarto': 'Dormitorio',
    'Sala': 'Salón',
    'Cozinha': 'Cocina',
    'Outro': 'Otro',
    'Sala aberta para cozinha (+3.000 BTU)': 'Abierto a cocina (+3.000 BTU)',
    'Área (m²)': 'Área (m²)',
    'Altura (m)': 'Altura (m)',
    'Janelas': 'Ventanas',
    'Exposição solar': 'Exposición solar',
    'Sul': 'Sur',
    'Norte': 'Norte',
    'Este': 'Este',
    'Oeste': 'Oeste',
    'Remover': 'Eliminar',
    'Remover divisão': 'Eliminar habitación',
    'Modelo sugerido': 'Modelo sugerido',
    'Preencha a área para ver o modelo sugerido': 'Rellene el área para ver el modelo sugerido',
    'Sistema Individual': 'Sistema Individual',
    'Multisplit': 'Multisplit',
    'Multisplit Budget': 'Multisplit Económico',
    'Cor:': 'Color:',
    'Branco': 'Blanco',
    'Prateado': 'Plateado',
    'Preto': 'Negro',
    'Mudar modelo →': 'Cambiar modelo →',
    'Escolha o modelo para ': 'Elija el modelo para ',
    'Potência necessária: ': 'Potencia necesaria: ',
    ' · Marca: ': ' · Marca: ',
    'Unidade interior · sistema total: ': 'Unidad interior · total sistema: ',
    'Série económica': 'Gama económica',
    'Filtro PM2.5': 'Filtro PM2.5',
    'Exterior': 'Unidad exterior',
    'Filtro básico': 'Filtro básico',
    'Auto-restart': 'Reinicio automático',
    'Modo I-Feel': 'Modo I-Feel',
    'WiFi integrado': 'WiFi integrado',
    'Purificador de ar': 'Purificador de aire',
    'App Daikin Online': 'App Daikin Online',
    'Design icónico': 'Diseño icónico',
    '8 cores disponíveis': '8 colores disponibles',
    'Tecido Azul': 'Tejido Azul',
    'Tecido Cinzento': 'Tejido Gris',
    'Pele Castanha': 'Piel Marrón',
    'Madeira Clara': 'Madera Clara',
    'Madeira Escura': 'Madera Oscura',
    '3 cores disponíveis': '3 colores disponibles',
    'Auto-limpeza iClean': 'Autolimpieza iClean',
    'Super Ionizador': 'Super Ionizador',
    'Golden Fin anticorrosivo': 'Golden Fin anticorrosivo',
    'Ionizador': 'Ionizador',
    'Sensor de movimento': 'Sensor de movimiento',
    'Sensor de presença': 'Sensor de presencia',
    'Ionizador avançado': 'Ionizador avanzado',
    'WiFi incluído': 'WiFi incluido',
    'WiFi opcional (acessório)': 'WiFi opcional (accesorio)',
    'Quer o módulo WiFi para controlo por app? (acessório, custo adicional)': '¿Quiere el módulo WiFi para control por app? (accesorio, coste adicional)',
    'Sim, quero o módulo WiFi': 'Sí, quiero el módulo WiFi',
    'Não, obrigado': 'No, gracias',
    'Por favor indique se quer o módulo WiFi.': 'Por favor indique si quiere el módulo WiFi.',
    'Módulo WiFi (acessório): ': 'Módulo WiFi (accesorio): ',
    'Sim': 'Sí',
    'Não': 'No',
    'I Feel': 'I Feel',
    'IA+': 'IA+',
    '5 filtros': '5 filtros',
    '★ Mais económico': '★ Más económico',
    'vs. opção base': 'vs. opción base',
    'Sistema individual': 'Sistema individual',
    'Unidade exterior partilhada': 'Unidad exterior compartida',
    'zonas': 'zonas',
    'para: ': 'para: ',
    'divisão': 'habitación',
    'divisões': 'habitaciones',
    'Monosplit': 'Monosplit',
    'Sistema multisplit': 'Sistema multisplit',
    'Multisplit Budget Sensira': 'Multisplit Económico Sensira',
    'A sua configuração ': 'Su configuración ',
    ' configuração': '',
    'Total equipamentos': 'Total equipos',
    'IVA incluído · Exclui instalação, suportes e materiais': 'IVA incluido · Excl. instalación, soportes y materiales',
    ' também resolve esta necessidade': ' también cubre esta necesidad',
    'desde ': 'desde ',
    '· IVA inc. · Excl. instalação': '· IVA inc. · Excl. instalación',
    'Compare as 4 marcas para esta configuração': 'Compare las 4 marcas para esta configuración',
    'Melhor Preço': 'Mejor Precio',
    'Selecionada': 'Seleccionada',
    'Ver esta opção →': 'Ver esta opción →',
    'Objetivo da instalação': 'Objetivo de la instalación',
    'Instalação de equipamento novo com pré-instalação': 'Instalación de equipo nuevo con preinstalación existente',
    'Substituição do equipamento antigo': 'Sustitución del equipo antiguo',
    'Instalação do equipamento sem pré-instalação': 'Instalación del equipo sin preinstalación',
    'Por favor indique o objetivo da instalação.': 'Por favor indique el objetivo de la instalación.',
    'Objetivo: ': 'Objetivo: ',
    'Exterior: ': 'Exterior: ',
    'Exterior partilhado — ': 'Exterior compartido — ',
    'Multisplit mais económico': 'Multisplit más económico',
    'Mesma unidade exterior partilhada — interiores mais económicos · ': 'Misma unidad exterior compartida — interiores más económicos · ',
    'IVA incluído · Excl. instalação · Peça orçamento para confirmar compatibilidade': 'IVA incluido · Excl. instalación · Solicite presupuesto para confirmar compatibilidad',
    'Alternativa Multisplit': 'Alternativa Multisplit',
    'Mesmo com modelos diferentes, pode instalar uma unidade exterior partilhada · ': 'Incluso con modelos diferentes, puede instalar una unidad exterior compartida · ',
    'IVA incluído · Excl. instalação · Peça-nos orçamento para confirmar compatibilidade': 'IVA incluido · Excl. instalación · Pídanos presupuesto para confirmar compatibilidad',
    'Sensira Budget · CTXF interior + MXF exterior': 'Sensira Budget · CTXF interior + MXF exterior',
    'Padrão · FTXM interior + MXM exterior': 'Estándar · FTXM interior + MXM exterior',
    'Alternativa Monosplit': 'Alternativa Monosplit',
    'Uma unidade exterior por cada interior — total independência por divisão': 'Una unidad exterior por cada interior — total independencia por habitación',
    'IVA incluído · Excl. instalação · Gama de entrada por divisão': 'IVA incluido · Excl. instalación · Gama de entrada por habitación',
    'Configure as suas divisões': 'Configure sus habitaciones',
    'Sistema configurado ✓': 'Sistema configurado ✓',
    'Preencha os dados de pelo menos uma divisão antes de gerar o PDF.': 'Por favor rellene los datos de al menos una habitación antes de generar el PDF.',
    'Preencha os dados de pelo menos uma divisão antes de solicitar orçamento.': 'Rellene los datos de al menos una habitación antes de solicitar presupuesto.',
    'Por favor indique o seu nome e contacto.': 'Por favor indique su nombre y contacto.',
    'Inclua esta alternativa no seu pedido de orçamento': 'Incluya esta alternativa en su solicitud de presupuesto',
    'Inclua esta alternativa no seu pedido de orçamento para comparação': 'Incluya esta alternativa en su solicitud de presupuesto para comparación',
    'Inclua esta alternativa no seu pedido de orçamento para confirmar compatibilidade': 'Incluya esta alternativa en su solicitud de presupuesto para confirmar compatibilidad',
    'Sistema recomendado para o seu espaço. Solicite um orçamento sem compromisso e respondemos brevemente.': 'Sistema recomendado para su espacio. Solicite un presupuesto sin compromiso y le responderemos en breve.',
    'Solicitar Orçamento Personalizado →': 'Solicitar Presupuesto Personalizado →',
    'Recomendação baseada na área e orientação das suas divisões · Orçamento final após visita técnica': 'Recomendación basada en el área y orientación de sus habitaciones · Presupuesto final tras visita técnica',
  },

  de: {
    // ── NAV ──
    'Início': 'Startseite',
    'Serviços': 'Leistungen',
    'Marcas': 'Marken',
    'Catálogos': 'Kataloge',
    'Catálogo AC': 'Klimakatalog',
    'Solar AQS': 'Solar WW',
    'Simulador': 'Simulator',
    'Sobre Nós': 'Über Uns',
    'Contacto': 'Kontakt',
    'Contactar': 'Kontakt',
    '← Voltar ao Site': '← Zurück zur Seite',
    '← Voltar ao início': '← Zurück zur Startseite',
    'Simulador AC': 'Klimasimulator',
    'Quanto vou poupar?': 'Wie viel spare ich?',

    // ── HERO ──
    '✦ Venda · Instalação · Assistência Técnica': '✦ Verkauf · Installation · Technischer Service',
    'Climatização que': 'Klimaanlage die',
    'Faz a Diferença': 'Den Unterschied Macht',
    '🔍 Simular Instalação →': '🔍 Installation Simulieren →',
    '📞 Ligar Agora': '📞 Jetzt Anrufen',
    'Clientes': 'Kunden',
    'Anos de Experiência': 'Jahre Erfahrung',
    'Satisfação': 'Zufriedenheit',
    'O conforto térmico da': 'Der Wärmekomfort Ihres',
    'sua casa': 'Ihres Hauses',
    'em boas mãos.': 'in guten Händen.',
    'Venda, instalação e assistência especializada': 'Verkauf, Installation und spezialisierter Service',
    'em climatização em Tavira e em todo o Algarve.': 'für Klimaanlagen in Tavira und im gesamten Algarve.',
    'O conforto térmico da sua casa': 'Der Wärmekomfort Ihres Hauses',

    // ── SERVICES ──
    'O que fazemos': 'Was wir tun',
    'Os Nossos Serviços': 'Unsere Leistungen',
    'Soluções completas de climatização e energia solar para habitações e empresas.': 'Komplette Klima- und Solarenergielösungen für Privathaushalte und Unternehmen.',
    'Instalação de Ar Condicionado': 'Klimaanlage Installation',
    'Instalação profissional de raiz ou em substituição de equipamento existente. Trabalhamos com Daikin, Bosch, Daitsu e Samsung, aproveitando a infraestrutura sempre que possível.': 'Professionelle Installation von Grund auf oder als Ersatz vorhandener Geräte. Wir arbeiten mit Daikin, Bosch, Daitsu und Samsung und nutzen vorhandene Infrastruktur wo möglich.',
    'Substituição de Equipamento': 'Geräteaustausch',
    'Removemos o equipamento antigo e instalamos um novo modelo mais eficiente. Assessoria personalizada para escolher a melhor solução para o seu espaço.': 'Wir entfernen das alte Gerät und installieren ein neues, effizienteres Modell. Persönliche Beratung zur besten Lösung für Ihren Raum.',
    'Assistência Técnica': 'Technischer Kundendienst',
    'Manutenção preventiva e corretiva para garantir a máxima eficiência e longevidade do seu equipamento de ar condicionado ou sistema solar.': 'Präventive und korrektive Wartung für maximale Effizienz und Langlebigkeit Ihrer Klimaanlage oder Solaranlage.',
    'Higienização de Ar Condicionado': 'Klimaanlage Hygieniserung',
    'Limpeza profunda da unidade interior ou manutenção completa (interior + exterior). Ar mais limpo, maior eficiência e relatório incluído — válido para dossier HACCP.': 'Tiefenreinigung der Inneneinheit oder komplette Wartung (Innen + Außen). Sauberere Luft, höhere Effizienz und Bericht inklusive — gültig für HACCP-Dokumentation.',
    'Painéis Solares AQS': 'Solarthermie Warmwasser',
    'Instalação e manutenção de painéis solares para Águas Quentes Sanitárias. Representamos Bosch para soluções de energia solar eficientes e duradouras.': 'Installation und Wartung von Solarpanelen für Warmwasser. Wir vertreten Bosch für effiziente und langlebige Solarenergielösungen.',
    'Pedir orçamento →': 'Angebot anfragen →',
    'Agendar →': 'Terminieren →',
    'Saber mais →': 'Mehr erfahren →',

    // ── BRANDS ──
    'Parceiros Oficiais': 'Offizielle Partner',
    'Marcas que Representamos': 'Marken die wir Vertreten',
    'Revendedores autorizados das melhores marcas do mercado em climatização e energia solar.': 'Autorisierte Händler der besten Marken im Bereich Klimatisierung und Solarenergie.',
    'Ar Condicionado': 'Klimaanlage',

    // ── CATALOGUES CTA ──
    'Os Nossos Produtos': 'Unsere Produkte',
    'Consulte os nossos catálogos de equipamentos e encontre a solução ideal para a sua casa ou empresa.': 'Sehen Sie unsere Gerätekataloge und finden Sie die ideale Lösung für Ihr Zuhause oder Unternehmen.',
    'Ar condicionado Daikin, Bosch, Daitsu e Samsung — 77 modelos disponíveis com especificações técnicas.': 'Daikin, Bosch, Daitsu und Samsung Klimaanlagen — 77 Modelle mit technischen Daten.',
    'Ver Catálogo →': 'Katalog Ansehen →',
    'Catálogo Solar AQS': 'Solarthermie Katalog',
    'Painéis solares e bombas de calor Bosch para águas quentes sanitárias.': 'Bosch Solarpanele und Wärmepumpen für Warmwasser.',
    'Simulador de Instalação': 'Installationssimulator',
    'Descubra a potência certa para cada divisão e compare soluções mono e multisplit.': 'Finden Sie die richtige Leistung für jeden Raum und vergleichen Sie Mono- und Multisplit-Lösungen.',
    'Iniciar Simulação →': 'Simulation Starten →',
    'Configure as suas divisões, escolha a marca e obtenha a sugestão ideal.': 'Konfigurieren Sie Ihre Räume, wählen Sie die Marke und erhalten Sie die ideale Empfehlung.',
    'Alternativa mais económica': 'Günstige Alternative',

    // ── WHY US ──
    'Porquê nós': 'Warum Wir',
    'A Nossa Diferença': 'Unser Unterschied',
    'Resposta Rápida': 'Schnelle Reaktion',
    'Orçamento e agendamento no próprio dia. Sem esperas desnecessárias.': 'Angebot und Terminvereinbarung am selben Tag. Keine unnötigen Wartezeiten.',
    'Marcas de Referência': 'Führende Marken',
    'Revendedores autorizados Daikin, Bosch, Daitsu e Samsung em climatização, e Bosch em painéis solares AQS.': 'Autorisierte Händler von Daikin, Bosch, Daitsu und Samsung für Klimaanlagen sowie Bosch für Solarthermie.',
    'Instalação Garantida': 'Garantierte Installation',
    'Garantia na instalação com técnicos especializados e materiais de qualidade.': 'Installationsgarantie mit Fachleuten und Qualitätsmaterialien.',
    'Empresa Certificada': 'Zertifiziertes Unternehmen',
    'Empresa registada e técnicos certificados para total segurança e conformidade.': 'Eingetragenes Unternehmen und zertifizierte Techniker für vollständige Sicherheit und Konformität.',

    // ── ABOUT ──
    'Onde o Conforto': 'Wo Komfort',
    'Ganha Vida': 'Zum Leben Erwacht',
    'Certificação EIC': 'EIC-Zertifizierung',
    'Certif. nº GF-0879': 'Zertif. Nr. GF-0879',
    'O que nos torna especiais': 'Was uns besonders macht',
    'Soluções personalizadas para cada cliente': 'Maßgeschneiderte Lösungen für jeden Kunden',
    'Equipamentos de última geração e eficiência energética': 'Modernste Geräte und Energieeffizienz',
    'Atendimento rápido, transparente e profissional': 'Schneller, transparenter und professioneller Service',
    'Técnicos certificados e apaixonados pelo que fazem': 'Zertifizierte Techniker mit Leidenschaft für ihre Arbeit',
    'Garantia de conforto em todas as estações do ano': 'Komfortgarantie in allen Jahreszeiten',
    'Fale Connosco →': 'Kontakt →',
    'Na Ártico Climatização, não vendemos apenas soluções térmicas — entregamos experiências de conforto absoluto. Somos uma empresa recente, mas com uma alma profundamente experiente: a nossa equipa acumula mais de': 'Bei Ártico Climatização verkaufen wir nicht nur Wärmelösungen — wir liefern absolute Komforterlebnisse. Wir sind ein junges Unternehmen, aber mit einer tief erfahrenen Seele: unser Team hat mehr als',
    '24 anos de prática': '24 Jahre praktische Erfahrung',
    'no setor da climatização, com técnicos altamente qualificados e certificados.': 'im Klimaanlagenbereich, mit hochqualifizierten und zertifizierten Technikern.',
    'Começámos com o propósito de fazer melhor — mais próximos, mais honestos e mais eficientes. Cada projeto é tratado com rigor, dedicação e um compromisso inabalável com a excelência.': 'Wir begannen mit dem Ziel, besser zu machen — näher, ehrlicher und effizienter. Jedes Projekt wird mit Strenge, Hingabe und einem unerschütterlichen Engagement für Exzellenz behandelt.',
    '"A nossa missão? Ir ao encontro das necessidades de cada cliente com o máximo brio, profissionalismo e atenção ao detalhe."': '"Unsere Mission? Die Bedürfnisse jedes Kunden mit größtem Stolz, Professionalismus und Detailtreue zu erfüllen."',

    // ── CHOOSE ──
    'Qual é a certa para si?': 'Welche ist die Richtige für Sie?',
    'Ajude-me a Escolher': 'Hilf mir zu Wählen',
    'Ajudamos a escolher a certa para si': 'Wir helfen Ihnen, die Richtige zu wählen',
    'Cada marca tem o seu perfil. Descubra qual se adapta melhor ao seu projeto e ao seu orçamento.': 'Jede Marke hat ihr Profil. Finden Sie heraus, welche am besten zu Ihrem Projekt und Budget passt.',
    'Eficiência e Silêncio': 'Effizienz und Stille',
    'A Daikin é líder mundial em climatização, reconhecida pela elevada eficiência energética, funcionamento silencioso e fiabilidade a longo prazo. Para quem quer o melhor, sem compromissos.': 'Daikin ist der Weltmarktführer in der Klimatisierung, bekannt für hohe Energieeffizienz, leisen Betrieb und langfristige Zuverlässigkeit. Für alle, die das Beste wollen, ohne Kompromisse.',
    '✓ Eficiência A+++ em arrefecimento e aquecimento': '✓ A+++-Effizienz beim Kühlen und Heizen',
    '✓ WiFi integrado (Perfera, Stylish, Emura)': '✓ Integriertes WiFi (Perfera, Stylish, Emura)',
    '✓ Gama mais completa: 7 a 28.000 BTU': '✓ Vollständigstes Sortiment: 7 bis 28.000 BTU',
    '✓ Design premiado — Stylish e Emura': '✓ Preisgekröntes Design — Stylish und Emura',
    'Ideal para: lar familiar, escritórios, quem valoriza qualidade e design a longo prazo': 'Ideal für: Familienhäuser, Büros, alle, die Qualität und Design langfristig schätzen',
    'Robustez e Tecnologia': 'Robustheit und Technologie',
    'A Bosch alia a robustez alemã à tecnologia de ponta, com auto-limpeza iClean (em monosplit), tratamento anticorrosivo Golden Fin e integração com Alexa, Google e Siri através do módulo WiFi, vendido à parte. Durabilidade comprovada em condições exigentes.': 'Bosch verbindet deutsche Robustheit mit Spitzentechnologie: iClean-Selbstreinigung (nur bei Monosplit), Golden-Fin-Korrosionsschutz und Integration mit Alexa, Google und Siri über das separat erhältliche WLAN-Modul. Bewährte Langlebigkeit unter anspruchsvollen Bedingungen.',
    '✓ Alexa, Google e Siri (módulo WiFi vendido à parte)': '✓ Alexa, Google und Siri (WLAN-Modul separat erhältlich)',
    '✓ Auto-limpeza iClean (só em monosplit) + Super Ionizador': '✓ iClean-Selbstreinigung (nur Monosplit) + Super-Ionisator',
    '✓ Golden Fin anticorrosivo (resistente ao sal e humidade)': '✓ Golden Fin Korrosionsschutz (salz- und feuchtigkeitsbeständig)',
    '✓ Ionizador, sensor de movimento e Swing 3D (Climate 6000i)': '✓ Ionisator, Bewegungssensor und 3D-Swing (Climate 6000i)',
    '✓ Marca alemã de confiança': '✓ Vertrauenswürdige deutsche Marke',
    'Ideal para: habitações modernas, utilizadores de assistentes de voz e domótica': 'Ideal für: moderne Häuser, Nutzer von Sprachassistenten und Smart Home',
    'Relação Qualidade-Preço': 'Preis-Leistungs-Verhältnis',
    'A Daitsu oferece equipamentos de alto desempenho a preços acessíveis, com WiFi incluído de série, I Feel, Gentle Air e filtros de qualidade do ar em 5 camadas. Tecnologia premium sem pagar mais.': 'Daitsu bietet Hochleistungsgeräte zu erschwinglichen Preisen, mit integriertem WiFi, I Feel, Gentle Air und 5-Schicht-Luftqualitätsfiltern. Premium-Technologie ohne Aufpreis.',
    '✓ WiFi incluído de série': '✓ Serienmäßig integriertes WiFi',
    '✓ I Feel — sensor de temperatura no comando': '✓ I Feel — Temperatursensor in der Fernbedienung',
    '✓ Gentle Air — distribuição suave do ar': '✓ Gentle Air — sanfte Luftverteilung',
    '✓ 5 filtros de qualidade do ar': '✓ 5 Luftqualitätsfilter',
    'Ideal para: quem quer tecnologia avançada com excelente relação custo-benefício': 'Ideal für: alle, die fortschrittliche Technologie mit ausgezeichnetem Preis-Leistungs-Verhältnis wollen',
    'Inovação WindFree™': 'WindFree™ Innovation',
    'A Samsung reinventou o conforto com a tecnologia WindFree™ — arrefece sem criar correntes de ar frio direto. Com Wi-Fi SmartThings integrado, sensor de movimento radar e filtro PM2.5, é a escolha certa para quem quer conforto real.': 'Samsung hat den Komfort mit der WindFree™-Technologie neu erfunden — sie kühlt, ohne direkte Kaltluftströme zu erzeugen. Mit integriertem Wi-Fi SmartThings, Radar-Bewegungssensor und PM2.5-Filter ist sie die richtige Wahl für alle, die echten Komfort wollen.',
    '✓ WindFree™ — sem correntes de ar frio direto': '✓ WindFree™ — keine direkten Kaltluftströme',
    '✓ Wi-Fi SmartThings integrado de série': '✓ Wi-Fi SmartThings serienmäßig integriert',
    '✓ Sensor de Movimento Radar (Première+)': '✓ Radar-Bewegungssensor (Première+)',
    '✓ Filtro PM2.5 + auto-limpeza Freeze Wash': '✓ PM2.5-Filter + Freeze Wash Selbstreinigung',
    'Ideal para: quem sofre com ar frio direto, utilizadores de domótica Samsung': 'Ideal für: alle, die unter direkter Kaltluft leiden, Samsung Smart Home-Nutzer',
    'WindFree™ sem correntes de ar frio': 'WindFree™ ohne Kaltluftströme',
    'Ainda tem dúvidas? O nosso simulador calcula a potência certa e sugere o equipamento ideal para a sua casa.': 'Haben Sie noch Fragen? Unser Simulator berechnet die richtige Leistung und schlägt die ideale Ausrüstung für Ihr Zuhause vor.',
    '🔍 Vamos Simular! →': '🔍 Jetzt Simulieren! →',

    // ── REVIEWS ──
    'Clientes reais, palavras reais': 'Echte Kunden, echte Worte',
    'O Que Dizem de Nós': 'Was sie über uns sagen',
    'Avaliações verificadas no Google Business Profile.': 'Verifizierte Bewertungen auf Google Business Profile.',
    'Deixar Review →': 'Bewertung Hinterlassen →',
    'Ver Todas as Reviews no Google': 'Alle Bewertungen auf Google Ansehen',
    '☀️ Energia Solar · Algarve': '☀️ Solarenergie · Algarve',
    '+300 dias de sol por ano.': '+300 Sonnentage pro Jahr.',
    'Aproveite-os.': 'Nutzen Sie sie.',
    'O Algarve é um dos locais mais privilegiados da Europa para energia solar. Cada sistema AQS que instalamos é um passo para uma casa mais autónoma e uma fatura mais leve.': 'Die Algarve ist einer der privilegiertesten Orte Europas für Solarenergie. Jedes Brauchwassersystem, das wir installieren, ist ein Schritt zu einem autonomeren Zuhause und einer leichteren Rechnung.',
    'Até 75% de poupança': 'Bis zu 75% Ersparnis',
    'Na fatura anual de água quente sanitária': 'Bei der jährlichen Warmwasserrechnung',
    'Dedução IRS 30%': '30% Steuerabzug',
    'Até 700€ de dedução no IRS por agregado familiar': 'Bis zu 700€ Steuerabzug pro Haushalt',
    'Valorização do imóvel': 'Wertsteigerung der Immobilie',
    'Sistemas certificados aumentam o valor da habitação em 5–8%': 'Zertifizierte Systeme steigern den Immobilienwert um 5–8%',
    '25+ anos de vida útil': 'Über 25 Jahre Nutzungsdauer',
    'Tecnologia durável com retorno do investimento garantido': 'Langlebige Technologie mit garantiertem Return on Investment',
    '☀️ Ver Sistemas Solares →': '☀️ Solarsysteme ansehen →',
    '⚡ Ver Retorno Solar →': '⚡ Solar-Ersparnis ansehen →',

    // ── CONTACT ──
    'Fale Connosco': 'Kontakt',
    'Estamos disponíveis para responder a todas as suas dúvidas.': 'Wir stehen zur Beantwortung all Ihrer Fragen zur Verfügung.',
    'Telefone': 'Telefon',
    'Envie-nos uma mensagem diretamente': 'Senden Sie uns eine Nachricht direkt',
    'Iniciar Conversa': 'Gespräch Starten',
    'Email': 'E-Mail',
    'Horário': 'Öffnungszeiten',
    'Segunda a Sexta:': 'Montag bis Freitag:',

    // ── COVERAGE ──
    'Onde trabalhamos': 'Wo Wir Arbeiten',
    'Área de Serviço': 'Servicegebiet',
    'Prestamos serviço em todo o Algarve Oriental e Central, com deslocação rápida às seguintes localidades:': 'Wir sind im gesamten östlichen und zentralen Algarve tätig, mit schnellem Einsatz in folgenden Orten:',
    'Fora destas localidades?': 'Außerhalb dieser Orte?',
    'Contacte-nos': 'Kontaktieren Sie uns',
    '— cada projeto é analisado individualmente.': '— jedes Projekt wird individuell bewertet.',

    // ── CALCULADORA ──
    'Ver Poupança no AC': 'AC-Einsparungen ansehen',
    'Ver Poupança no AC →': 'AC-Einsparungen ansehen →',
    '⚡ Ver Poupança no AC →': '⚡ AC-Einsparungen ansehen →',
    'Substitua e poupe em energia': 'Ersetzen und Energie sparen',

    // ── RECRUTAMENTO ──
    'Recrutamento': 'Stellenangebote',

    // ── FOOTER ──
    'Todos os direitos reservados': 'Alle Rechte vorbehalten',
    'Política de Privacidade': 'Datenschutzrichtlinie',
    'Política de Cookies': 'Cookie-Richtlinie',
    'Legislação F-Gas': 'F-Gas-Gesetzgebung',
    'Livro de Reclamações': 'Beschwerdebuch',
    'Certif. EIC nº GF-0879': 'EIC-Zertif. Nr. GF-0879',
    '© 2025 ARTICOCLIMA · Todos os direitos reservados': '© 2025 ARTICOCLIMA · Alle Rechte vorbehalten',
    '© 2026 ARTICOCLIMA · Todos os direitos reservados': '© 2026 ARTICOCLIMA · Alle Rechte vorbehalten',
    'Perguntas Frequentes': 'Häufige Fragen',

    // ── FORM ──
    'Nome': 'Name',
    'Contacto (telemóvel ou e-mail)': 'Kontakt (Handy oder E-Mail)',
    'Marca do equipamento': 'Gerätemarke',
    'Tipo de sistema': 'Systemtyp',
    'Descrição da anomalia / tipo de manutenção': 'Fehlerbeschreibung / Wartungsart',
    'Selecione...': 'Auswählen...',
    'Outra': 'Andere',
    'Enviar Pedido →': 'Anfrage Senden →',
    '✅ Pedido enviado! Entraremos em contacto brevemente.': '✅ Anfrage gesendet! Wir werden uns bald bei Ihnen melden.',

    // ── SIMULATOR ──
    'Ferramenta Online': 'Online-Tool',
    'Diga-nos como são as suas divisões e calculamos a potência certa. Compare soluções mono e multisplit das marcas que representamos.': 'Sagen Sie uns, wie Ihre Räume sind, und wir berechnen die richtige Leistung. Vergleichen Sie Mono- und Multisplit-Lösungen der Marken, die wir vertreten.',
    'Divisões': 'Räume',
    'Detalhes': 'Details',
    'Sugestão': 'Vorschlag',
    'Quantas divisões pretende climatizar?': 'Wie viele Räume möchten Sie klimatisieren?',
    'Selecione o número de divisões da sua habitação onde quer instalar ar condicionado.': 'Wählen Sie die Anzahl der Räume in Ihrem Zuhause, in denen Sie Klimaanlagen installieren möchten.',
    'Clique no número para avançar automaticamente.': 'Klicken Sie auf die Zahl, um automatisch fortzufahren.',
    'Marca preferida': 'Bevorzugte Marke',
    '(pode mudar na sugestão final)': '(kann im endgültigen Vorschlag geändert werden)',
    'Detalhe cada divisão': 'Detaillieren Sie jeden Raum',
    'Preencha as dimensões e as condições de cada divisão para calcularmos a potência necessária.': 'Geben Sie die Abmessungen und Bedingungen jedes Raums ein, damit wir die erforderliche Leistung berechnen können.',
    '← Voltar': '← Zurück',
    'Ver Sugestão →': 'Vorschlag Sehen →',
    '← Rever detalhes': '← Details Überprüfen',
    '📄 Guardar PDF': '📄 PDF Speichern',

    // ── SIMULATOR JS (dynamic) ──
    'Preencha os dados da divisão': 'Raumdetails ausfüllen',
    'Nome da divisão': 'Raumname',
    'Tipo de divisão': 'Raumart',
    'Quarto': 'Schlafzimmer',
    'Sala': 'Wohnzimmer',
    'Cozinha': 'Küche',
    'Outro': 'Andere',
    'Sala aberta para cozinha (+3.000 BTU)': 'Offener Küchenbereich (+3.000 BTU)',
    'Área (m²)': 'Fläche (m²)',
    'Altura (m)': 'Höhe (m)',
    'Janelas': 'Fenster',
    'Exposição solar': 'Sonneneinstrahlung',
    'Sul': 'Süd',
    'Norte': 'Nord',
    'Este': 'Ost',
    'Oeste': 'West',
    'Remover': 'Entfernen',
    'Remover divisão': 'Raum entfernen',
    'Modelo sugerido': 'Vorgeschlagenes Modell',
    'Preencha a área para ver o modelo sugerido': 'Fläche ausfüllen um das vorgeschlagene Modell zu sehen',
    'Sistema Individual': 'Einzelsystem',
    'Multisplit': 'Multisplit',
    'Multisplit Budget': 'Budget-Multisplit',
    'Cor:': 'Farbe:',
    'Branco': 'Weiß',
    'Prateado': 'Silber',
    'Preto': 'Schwarz',
    'Mudar modelo →': 'Modell wechseln →',
    'Escolha o modelo para ': 'Modell wählen für ',
    'Potência necessária: ': 'Erforderliche Leistung: ',
    ' · Marca: ': ' · Marke: ',
    'Unidade interior · sistema total: ': 'Inneneinheit · Systemgesamt: ',
    'Série económica': 'Günstige Serie',
    'Filtro PM2.5': 'PM2.5-Filter',
    'Exterior': 'Außeneinheit',
    'Filtro básico': 'Basisfilter',
    'Auto-restart': 'Automatischer Neustart',
    'Modo I-Feel': 'I-Feel Modus',
    'WiFi integrado': 'Integriertes WLAN',
    'Purificador de ar': 'Luftreiniger',
    'App Daikin Online': 'Daikin Online App',
    'Design icónico': 'Ikonisches Design',
    '8 cores disponíveis': '8 Farben erhältlich',
    'Tecido Azul': 'Blauer Stoff',
    'Tecido Cinzento': 'Grauer Stoff',
    'Pele Castanha': 'Braunes Leder',
    'Madeira Clara': 'Helles Holz',
    'Madeira Escura': 'Dunkles Holz',
    '3 cores disponíveis': '3 Farben erhältlich',
    'Auto-limpeza iClean': 'iClean Selbstreinigung',
    'Super Ionizador': 'Super-Ionisator',
    'Golden Fin anticorrosivo': 'Golden Fin Korrosionsschutz',
    'Ionizador': 'Ionisator',
    'Sensor de movimento': 'Bewegungssensor',
    'Sensor de presença': 'Anwesenheitssensor',
    'Ionizador avançado': 'Erweiterter Ionisator',
    'WiFi incluído': 'WLAN inklusive',
    'WiFi opcional (acessório)': 'WLAN optional (Zubehör)',
    'Quer o módulo WiFi para controlo por app? (acessório, custo adicional)': 'Möchten Sie das WLAN-Modul für die App-Steuerung? (Zubehör, zusätzliche Kosten)',
    'Sim, quero o módulo WiFi': 'Ja, ich möchte das WLAN-Modul',
    'Não, obrigado': 'Nein, danke',
    'Por favor indique se quer o módulo WiFi.': 'Bitte geben Sie an, ob Sie das WLAN-Modul möchten.',
    'Módulo WiFi (acessório): ': 'WLAN-Modul (Zubehör): ',
    'Sim': 'Ja',
    'Não': 'Nein',
    'I Feel': 'I Feel',
    'IA+': 'KI+',
    '5 filtros': '5 Filter',
    '★ Mais económico': '★ Bester Preis',
    'vs. opção base': 'vs. Basisoption',
    'Sistema individual': 'Einzelsystem',
    'Unidade exterior partilhada': 'Gemeinsame Außeneinheit',
    'zonas': 'Zonen',
    'para: ': 'für: ',
    'divisão': 'Raum',
    'divisões': 'Räume',
    'Monosplit': 'Monosplit',
    'Sistema multisplit': 'Multisplit-System',
    'Multisplit Budget Sensira': 'Budget-Multisplit Sensira',
    'A sua configuração ': 'Ihre Konfiguration ',
    ' configuração': '',
    'Total equipamentos': 'Gerätegesamt',
    'IVA incluído · Exclui instalação, suportes e materiais': 'MwSt. inkl. · Ohne Installation, Halterungen und Materialien',
    ' também resolve esta necessidade': ' deckt diesen Bedarf ebenfalls ab',
    'desde ': 'ab ',
    'Compare as 4 marcas para esta configuração': 'Vergleichen Sie alle 4 Marken für diese Konfiguration',
    'Melhor Preço': 'Bester Preis',
    'Selecionada': 'Ausgewählt',
    'Ver esta opção →': 'Diese Option ansehen →',
    'Objetivo da instalação': 'Ziel der Installation',
    'Instalação de equipamento novo com pré-instalação': 'Installation eines neuen Geräts mit vorhandener Vorinstallation',
    'Substituição do equipamento antigo': 'Austausch des alten Geräts',
    'Instalação do equipamento sem pré-instalação': 'Installation des Geräts ohne Vorinstallation',
    'Por favor indique o objetivo da instalação.': 'Bitte geben Sie das Ziel der Installation an.',
    'Objetivo: ': 'Ziel: ',
    '· IVA inc. · Excl. instalação': '· MwSt. ink. · Ohne Installation',
    'Exterior: ': 'Außen: ',
    'Exterior partilhado — ': 'Gemeinsam außen — ',
    'Multisplit mais económico': 'Günstigstes Multisplit',
    'Mesma unidade exterior partilhada — interiores mais económicos · ': 'Gleiche gemeinsame Außeneinheit — günstigere Inneneinheiten · ',
    'IVA incluído · Excl. instalação · Peça orçamento para confirmar compatibilidade': 'MwSt. inkl. · Ohne Installation · Angebot anfordern zur Kompatibilitätsbestätigung',
    'Alternativa Multisplit': 'Multisplit-Alternative',
    'Mesmo com modelos diferentes, pode instalar uma unidade exterior partilhada · ': 'Auch mit verschiedenen Modellen können Sie eine gemeinsame Außeneinheit installieren · ',
    'IVA incluído · Excl. instalação · Peça-nos orçamento para confirmar compatibilidade': 'MwSt. inkl. · Ohne Installation · Fragen Sie uns nach einem Angebot zur Kompatibilitätsbestätigung',
    'Sensira Budget · CTXF interior + MXF exterior': 'Sensira Budget · CTXF innen + MXF außen',
    'Padrão · FTXM interior + MXM exterior': 'Standard · FTXM innen + MXM außen',
    'Alternativa Monosplit': 'Monosplit-Alternative',
    'Uma unidade exterior por cada interior — total independência por divisão': 'Eine Außeneinheit pro Inneneinheit — volle Unabhängigkeit pro Raum',
    'IVA incluído · Excl. instalação · Gama de entrada por divisão': 'MwSt. inkl. · Ohne Installation · Einstiegssortiment pro Raum',
    'Configure as suas divisões': 'Konfigurieren Sie Ihre Räume',
    'Sistema configurado ✓': 'System konfiguriert ✓',
    'Preencha os dados de pelo menos uma divisão antes de gerar o PDF.': 'Bitte füllen Sie die Daten für mindestens einen Raum aus, bevor Sie das PDF erstellen.',
    'Preencha os dados de pelo menos uma divisão antes de solicitar orçamento.': 'Füllen Sie die Details für mindestens einen Raum aus, bevor Sie ein Angebot anfordern.',
    'Por favor indique o seu nome e contacto.': 'Bitte geben Sie Ihren Namen und Kontakt an.',
    'Inclua esta alternativa no seu pedido de orçamento': 'Nehmen Sie diese Alternative in Ihre Angebotsanfrage auf',
    'Inclua esta alternativa no seu pedido de orçamento para comparação': 'Nehmen Sie diese Alternative zum Vergleich in Ihre Angebotsanfrage auf',
    'Inclua esta alternativa no seu pedido de orçamento para confirmar compatibilidade': 'Nehmen Sie diese Alternative in Ihre Angebotsanfrage auf, um die Kompatibilität zu bestätigen',
    'Sistema recomendado para o seu espaço. Solicite um orçamento sem compromisso e respondemos brevemente.': 'Empfohlenes System für Ihren Raum. Fordern Sie ein unverbindliches Angebot an und wir antworten Ihnen bald.',
    'Solicitar Orçamento Personalizado →': 'Persönliches Angebot Anfordern →',
    'Recomendação baseada na área e orientação das suas divisões · Orçamento final após visita técnica': 'Empfehlung basierend auf Raumgröße und -ausrichtung · Endangebot nach technischem Besuch',
  },
};

// ─── Linhas [pt, en, fr, es, de] — formato usado nos ficheiros js/i18n-*.js ───
function addTranslationRows(rows) {
  const langs = ['en', 'fr', 'es', 'de'];
  for (const [pt, ...vals] of rows) {
    langs.forEach((l, i) => { TRANSLATIONS[l][pt] = vals[i]; });
  }
}

// ─── t() — helper para conteúdo gerado dinamicamente por JS ───
function t(str) {
  if (currentLang !== 'pt' && TRANSLATIONS[currentLang]) {
    const dict = TRANSLATIONS[currentLang];
    return dict[str] !== undefined ? dict[str] : str;
  }
  return str;
}

// ─── Armazenar textos originais (PT) para poder voltar atrás ───
const originalTexts = new Map(); // node → original text
const originalAttrs = new Map(); // element → { attr: original value }
const TRANSLATABLE_ATTRS = ['placeholder', 'title', 'aria-label'];
let originalTitle = null;

function translateAttrs(el, dict) {
  for (const attr of TRANSLATABLE_ATTRS) {
    const val = el.getAttribute(attr);
    if (!val) continue;
    const key = val.trim().replace(/\s+/g, ' ');
    if (dict[key] === undefined) continue;
    const saved = originalAttrs.get(el) || {};
    if (!(attr in saved)) saved[attr] = val;
    originalAttrs.set(el, saved);
    el.setAttribute(attr, dict[key]);
  }
}

function walkAndReplace(node, dict, storeOriginal) {
  if (node.nodeType === Node.TEXT_NODE) {
    const trimmed = node.textContent.trim();
    // Quebras de linha/indentação do HTML não contam para a chave
    const key = trimmed.replace(/\s+/g, ' ');
    if (key && dict[key] !== undefined) {
      if (storeOriginal) originalTexts.set(node, node.textContent);
      node.textContent = node.textContent.replace(trimmed, () => dict[key]);
    }
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return;
  if (node.tagName === 'SCRIPT' || node.tagName === 'STYLE' ||
      node.tagName === 'CODE' || node.tagName === 'PRE') return;
  translateAttrs(node, dict);
  for (const child of node.childNodes) {
    walkAndReplace(child, dict, storeOriginal);
  }
}

function restoreOriginal() {
  for (const [node, text] of originalTexts) {
    node.textContent = text;
  }
  originalTexts.clear();
  for (const [el, attrs] of originalAttrs) {
    for (const attr in attrs) el.setAttribute(attr, attrs[attr]);
  }
  originalAttrs.clear();
}

// Conteúdo criado por JS depois do carregamento (modais, filtros, chat, etc.)
const i18nObserver = new MutationObserver(mutations => {
  if (currentLang === 'pt' || !TRANSLATIONS[currentLang]) return;
  const dict = TRANSLATIONS[currentLang];
  for (const m of mutations) {
    for (const n of m.addedNodes) walkAndReplace(n, dict, true);
  }
  if (originalTexts.size > 5000) {
    for (const n of originalTexts.keys()) if (!n.isConnected) originalTexts.delete(n);
  }
});

// ─── Estado e aplicação ───
function readStoredLang() {
  try { return localStorage.getItem('artico-lang') || 'pt'; } catch (e) { return 'pt'; }
}
let currentLang = readStoredLang();

function applyLang(lang, isInitialLoad = false) {
  currentLang = lang;
  try { localStorage.setItem('artico-lang', lang); } catch (e) { /* armazenamento indisponível */ }

  const btn = document.getElementById('langToggle');
  const dropdown = document.getElementById('langDropdown');

  if (lang !== 'pt') {
    if (!isInitialLoad) restoreOriginal();
    walkAndReplace(document.body, TRANSLATIONS[lang], true);
  } else {
    restoreOriginal();
  }

  if (originalTitle === null) originalTitle = document.title;
  const titleDict = TRANSLATIONS[lang];
  document.title = (lang !== 'pt' && titleDict && titleDict[originalTitle] !== undefined) ? titleDict[originalTitle] : originalTitle;

  // Update button label
  var FLAG_CODES = { pt: 'pt', en: 'gb', fr: 'fr', es: 'es', de: 'de' };
  if (btn) {
    var fc = FLAG_CODES[lang] || lang;
    btn.innerHTML = '<span class="fi fi-' + fc + ' lang-flag"></span>';
  }

  // Mark active lang in dropdown
  if (dropdown) {
    dropdown.querySelectorAll('button[data-lang]').forEach(function(b) {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
  }

  document.documentElement.lang = lang;
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
}

function setLang(lang) {
  applyLang(lang);
  // Close dropdown
  var dd = document.getElementById('langDropdown');
  if (dd) dd.classList.remove('open');
}

// ─── Init ───
document.addEventListener('DOMContentLoaded', function() {
  var btn = document.getElementById('langToggle');
  var dropdown = document.getElementById('langDropdown');

  if (btn) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      if (dropdown) dropdown.classList.toggle('open');
    });
  }

  // Attach click handlers to each lang option button
  if (dropdown) {
    dropdown.querySelectorAll('button[data-lang]').forEach(function(b) {
      b.addEventListener('click', function(e) {
        e.stopPropagation();
        setLang(b.dataset.lang);
      });
    });
  }

  // Close dropdown on outside click
  document.addEventListener('click', function() {
    if (dropdown) dropdown.classList.remove('open');
  });

  i18nObserver.observe(document.body, { childList: true, subtree: true });

  // Apply stored language
  if (currentLang !== 'pt') {
    applyLang(currentLang, true);
  } else {
    // Update active state in dropdown for PT
    if (dropdown) {
      dropdown.querySelectorAll('button[data-lang]').forEach(function(b) {
        b.classList.toggle('active', b.dataset.lang === 'pt');
      });
    }
  }
});

// ─── Traduções adicionais — linhas [pt, en, fr, es, de] ───
addTranslationRows([
  // Marcas (index)
  ['Bombas de Calor', 'Heat Pumps', 'Pompes à chaleur', 'Bombas de calor', 'Wärmepumpen'],

  // Serviços (index)
  ['Instalação e manutenção de painéis solares para Águas Quentes Sanitárias. Representamos a Bosch e a Ariston para soluções de energia solar eficientes e duradouras.', 'Installation and maintenance of solar panels for domestic hot water. We represent Bosch and Ariston for efficient and long-lasting solar energy solutions.', "Installation et maintenance de panneaux solaires pour l'eau chaude sanitaire. Nous représentons Bosch et Ariston pour des solutions d'énergie solaire efficaces et durables.", 'Instalación y mantenimiento de paneles solares para agua caliente sanitaria. Representamos a Bosch y Ariston para soluciones de energía solar eficientes y duraderas.', 'Installation und Wartung von Solarkollektoren für Warmwasser. Wir vertreten Bosch und Ariston für effiziente und langlebige Solarenergielösungen.'],
  ['Água quente sanitária com o calor do ar exterior, gastando muito menos eletricidade do que um termoacumulador. Trabalhamos com Bosch, Ariston e Daitsu.', 'Domestic hot water from the warmth of the outdoor air, using far less electricity than an electric water heater. We work with Bosch, Ariston and Daitsu.', "Eau chaude sanitaire grâce à la chaleur de l'air extérieur, en consommant beaucoup moins d'électricité qu'un chauffe-eau électrique. Nous travaillons avec Bosch, Ariston et Daitsu.", 'Agua caliente sanitaria con el calor del aire exterior, gastando mucha menos electricidad que un termo eléctrico. Trabajamos con Bosch, Ariston y Daitsu.', 'Warmwasser aus der Wärme der Außenluft, mit viel weniger Stromverbrauch als ein Elektro-Warmwasserspeicher. Wir arbeiten mit Bosch, Ariston und Daitsu.'],

  // Página Bombas de Calor
  ['Bombas de Calor – ARTICOCLIMA', 'Heat Pumps – ARTICOCLIMA', 'Pompes à chaleur – ARTICOCLIMA', 'Bombas de calor – ARTICOCLIMA', 'Wärmepumpen – ARTICOCLIMA'],
  ['Bombas de Calor AQS', 'Heat Pumps for Hot Water', 'Pompes à chaleur ECS', 'Bombas de calor ACS', 'Warmwasser-Wärmepumpen'],
  ['Aquecem a água da casa com o calor do ar exterior, gastando muito menos eletricidade do que um termoacumulador.', "They heat your home's water using the warmth of the outdoor air, using far less electricity than an electric water heater.", "Elles chauffent l'eau de la maison grâce à la chaleur de l'air extérieur, en consommant beaucoup moins d'électricité qu'un chauffe-eau électrique.", 'Calientan el agua de la casa con el calor del aire exterior, gastando mucha menos electricidad que un termo eléctrico.', 'Sie erwärmen das Wasser im Haus mit der Wärme der Außenluft und verbrauchen dabei viel weniger Strom als ein Elektro-Warmwasserspeicher.'],
  ['Água quente sanitária', 'Domestic hot water', 'Eau chaude sanitaire', 'Agua caliente sanitaria', 'Warmwasser'],

  // Ariston Nuos Split Inverter WiFi
  ['Bomba de calor AQS · Sistema split', 'DHW heat pump · Split system', 'Pompe à chaleur ECS · Système split', 'Bomba de calor ACS · Sistema split', 'Warmwasser-Wärmepumpe · Split-System'],
  ['Funciona com ar exterior entre -10 e 42 °C', 'Works with outdoor air from -10 to 42 °C', 'Fonctionne avec un air extérieur de -10 à 42 °C', 'Funciona con aire exterior de -10 a 42 °C', 'Funktioniert bei Außenluft von -10 bis 42 °C'],
  ['Água até 62 °C só com a bomba de calor (gás R513a)', 'Water up to 62 °C with the heat pump alone (R513a gas)', "Eau jusqu'à 62 °C avec la seule pompe à chaleur (gaz R513a)", 'Agua hasta 62 °C solo con la bomba de calor (gas R513a)', 'Wasser bis 62 °C allein mit der Wärmepumpe (Kältemittel R513a)'],
  ['Tecnologia inverter', 'Inverter technology', 'Technologie inverter', 'Tecnología inverter', 'Inverter-Technologie'],
  ['Wi-Fi integrado — App Ariston Net', 'Built-in Wi-Fi — Ariston Net app', 'Wi-Fi intégré — appli Ariston Net', 'Wi-Fi integrado — app Ariston Net', 'Integriertes WLAN — Ariston-Net-App'],
  ['Unidade exterior: só 15 dB(A) no interior da casa', 'Outdoor unit: only 15 dB(A) inside the home', "Unité extérieure : seulement 15 dB(A) à l'intérieur de la maison", 'Unidad exterior: solo 15 dB(A) en el interior de la casa', 'Außeneinheit: nur 15 dB(A) im Haus'],
  ['Condensador fora do depósito, sem contacto com a água', 'Condenser outside the tank, with no contact with the water', "Condenseur hors du ballon, sans contact avec l'eau", 'Condensador fuera del depósito, sin contacto con el agua', 'Kondensator außerhalb des Speichers, ohne Kontakt zum Wasser'],
  ['Depósito em aço vitrificado com titânio', 'Glass-lined steel tank with titanium', 'Ballon en acier émaillé au titane', 'Depósito de acero vitrificado con titanio', 'Emaillierter Stahlspeicher mit Titan'],
  ['Ânodo PROTECH sem manutenção + ânodo de magnésio', 'Maintenance-free PROTECH anode + magnesium anode', 'Anode PROTECH sans entretien + anode en magnésium', 'Ánodo PROTECH sin mantenimiento + ánodo de magnesio', 'Wartungsfreie PROTECH-Anode + Magnesiumanode'],
  ['Preparada para fotovoltaico · antilegionela · BOOST · HOLIDAY', 'PV-ready · anti-legionella · BOOST · HOLIDAY', 'Compatible photovoltaïque · anti-légionelle · BOOST · HOLIDAY', 'Preparada para fotovoltaica · antilegionela · BOOST · HOLIDAY', 'PV-fähig · Legionellenschutz · BOOST · HOLIDAY'],
  ['COP (ar a 14 °C)', 'COP (air at 14 °C)', 'COP (air à 14 °C)', 'COP (aire a 14 °C)', 'COP (Luft bei 14 °C)'],
  ['Tempo de aquecimento (ar a 14 °C)', 'Heat-up time (air at 14 °C)', 'Temps de chauffe (air à 14 °C)', 'Tiempo de calentamiento (aire a 14 °C)', 'Aufheizzeit (Luft bei 14 °C)'],
  ['Água a 40 °C disponível', 'Water available at 40 °C', 'Eau disponible à 40 °C', 'Agua disponible a 40 °C', 'Verfügbares Wasser bei 40 °C'],
  ['Perfil de consumo', 'Load profile', 'Profil de soutirage', 'Perfil de carga', 'Zapfprofil'],
  ['Ruído interior / exterior', 'Noise indoor / outdoor', 'Bruit intérieur / extérieur', 'Ruido interior / exterior', 'Geräusch innen / außen'],
  ['Instalação', 'Installation', 'Installation', 'Instalación', 'Montage'],
  ['Volume', 'Volume', 'Volume', 'Volumen', 'Volumen'],
  ['Dimensões (A×⌀)', 'Dimensions (H×⌀)', 'Dimensions (H×⌀)', 'Dimensiones (Al×⌀)', 'Abmessungen (H×⌀)'],
  ['Parede', 'Wall-mounted', 'Murale', 'Mural', 'Wandmontage'],
  ['Chão', 'Floor-standing', 'Au sol', 'De suelo', 'Standgerät'],

  // Bosch Compress 5000 DW
  ['Compress 5000 DW com serpentina solar', 'Compress 5000 DW with solar coil', 'Compress 5000 DW avec serpentin solaire', 'Compress 5000 DW con serpentín solar', 'Compress 5000 DW mit Solar-Wärmetauscher'],
  ['Bomba de calor AQS · Monobloco', 'DHW heat pump · All-in-one', 'Pompe à chaleur ECS · Monobloc', 'Bomba de calor ACS · Monobloque', 'Warmwasser-Wärmepumpe · Monoblock'],
  ['Bomba de calor AQS · Serpentina solar', 'DHW heat pump · Solar coil', 'Pompe à chaleur ECS · Serpentin solaire', 'Bomba de calor ACS · Serpentín solar', 'Warmwasser-Wärmepumpe · Solar-Wärmetauscher'],
  ['Tudo num só aparelho — sem unidade exterior', 'All in one unit — no outdoor unit', 'Tout en un — sans unité extérieure', 'Todo en un solo equipo — sin unidad exterior', 'Alles in einem Gerät — ohne Außeneinheit'],
  ['Instalação de parede — ideal para espaços reduzidos', 'Wall-mounted — ideal for small spaces', 'Installation murale — idéale pour les petits espaces', 'Instalación mural — ideal para espacios reducidos', 'Wandmontage — ideal für kleine Räume'],
  ['Instalação de chão — capacidade familiar', 'Floor-standing — family capacity', 'Installation au sol — capacité familiale', 'Instalación de suelo — capacidad familiar', 'Standgerät — Kapazität für Familien'],
  ['Instalação de chão — grande capacidade', 'Floor-standing — large capacity', 'Installation au sol — grande capacité', 'Instalación de suelo — gran capacidad', 'Standgerät — große Kapazität'],
  ['Serpentina para ligar a painéis solares', 'Coil for connecting solar panels', 'Serpentin pour raccorder des panneaux solaires', 'Serpentín para conectar paneles solares', 'Wärmetauscher zum Anschluss von Solarkollektoren'],
  ['Resistência auxiliar 1,5 kW integrada', 'Built-in 1.5 kW backup heater', "Résistance d'appoint 1,5 kW intégrée", 'Resistencia auxiliar de 1,5 kW integrada', 'Integrierter Zusatzheizstab 1,5 kW'],
  ['Compatível com fotovoltaico', 'PV-compatible', 'Compatible photovoltaïque', 'Compatible con fotovoltaica', 'PV-kompatibel'],
  ['Desumidificação do espaço incluída', 'Room dehumidification included', 'Déshumidification de la pièce incluse', 'Deshumidificación del espacio incluida', 'Raumentfeuchtung inklusive'],
  ['Eficiência A++ com ar a 20 °C', 'A++ efficiency with air at 20 °C', 'Efficacité A++ avec air à 20 °C', 'Eficiencia A++ con aire a 20 °C', 'Effizienz A++ bei 20 °C Lufttemperatur'],
  ['Refrigerante R513A — baixo impacto ambiental (GWP 631)', 'R513A refrigerant — low environmental impact (GWP 631)', 'Réfrigérant R513A — faible impact environnemental (GWP 631)', 'Refrigerante R513A — bajo impacto ambiental (GWP 631)', 'Kältemittel R513A — geringe Umweltbelastung (GWP 631)'],
  ['Inclui válvula de segurança e de retenção', 'Includes safety and non-return valve', 'Soupape de sécurité et clapet anti-retour inclus', 'Incluye válvula de seguridad y de retención', 'Inklusive Sicherheits- und Rückschlagventil'],
  ['Inclui válvula de segurança, kit de montagem na parede e uniões dielétricas', 'Includes safety valve, wall mounting kit and dielectric unions', 'Fournie avec soupape de sécurité, kit de fixation murale et raccords diélectriques', 'Incluye válvula de seguridad, kit de montaje en pared y uniones dieléctricas', 'Inklusive Sicherheitsventil, Wandmontageset und dielektrischen Verbindungen'],
  ['Dimensões (A×L×P)', 'Dimensions (H×W×D)', 'Dimensions (H×L×P)', 'Dimensiones (Al×An×P)', 'Abmessungen (H×B×T)'],
  ['Resistência aux.', 'Backup heater', "Résistance d'appoint", 'Resistencia aux.', 'Zusatzheizstab'],
  ['Refrigerante', 'Refrigerant', 'Réfrigérant', 'Refrigerante', 'Kältemittel'],
  ['Serpentina solar', 'Solar coil', 'Serpentin solaire', 'Serpentín solar', 'Solar-Wärmetauscher'],

  // Daitsu Heatank V4.1
  ['Bomba de calor AQS · Versão solar', 'DHW heat pump · Solar version', 'Pompe à chaleur ECS · Version solaire', 'Bomba de calor ACS · Versión solar', 'Warmwasser-Wärmepumpe · Solar-Version'],
  ['Versão SOLAR — para ligar a painéis solares térmicos', 'SOLAR version — for connecting solar thermal panels', 'Version SOLAR — pour raccorder des panneaux solaires thermiques', 'Versión SOLAR — para conectar paneles solares térmicos', 'SOLAR-Version — zum Anschluss von Solarthermie-Kollektoren'],
  ['Funciona com ar exterior entre -5 e 43 °C', 'Works with outdoor air from -5 to 43 °C', 'Fonctionne avec un air extérieur de -5 à 43 °C', 'Funciona con aire exterior de -5 a 43 °C', 'Funktioniert bei Außenluft von -5 bis 43 °C'],
  ['Refrigerante natural R290', 'Natural refrigerant R290', 'Réfrigérant naturel R290', 'Refrigerante natural R290', 'Natürliches Kältemittel R290'],
  ['Wi-Fi opcional — App HITemp', 'Optional Wi-Fi — HITemp app', 'Wi-Fi en option — appli HITemp', 'Wi-Fi opcional — app HITemp', 'WLAN optional — HITemp-App'],
  ['Ligação Modbus', 'Modbus connection', 'Connexion Modbus', 'Conexión Modbus', 'Modbus-Anbindung'],
  ['Isolamento em poliuretano de grande espessura — perda mínima de calor', 'Thick polyurethane insulation — minimal heat loss', 'Isolation épaisse en polyuréthane — pertes de chaleur minimales', 'Aislamiento de poliuretano de gran espesor — mínima pérdida de calor', 'Dicke Polyurethan-Dämmung — minimaler Wärmeverlust'],
  ['Resistência elétrica de 1,5 kW com termóstato de segurança', '1.5 kW electric heater with safety thermostat', 'Résistance électrique de 1,5 kW avec thermostat de sécurité', 'Resistencia eléctrica de 1,5 kW con termostato de seguridad', '1,5-kW-Heizstab mit Sicherheitsthermostat'],
  ['Inclui válvula de segurança (pressão e temperatura) e tabuleiro de condensados', 'Includes safety valve (pressure and temperature) and condensate tray', 'Soupape de sécurité (pression et température) et bac à condensats inclus', 'Incluye válvula de seguridad (presión y temperatura) y bandeja de condensados', 'Inklusive Sicherheitsventil (Druck und Temperatur) und Kondensatwanne'],
  ['Ânodo de magnésio anti-corrosão', 'Anti-corrosion magnesium anode', 'Anode en magnésium anticorrosion', 'Ánodo de magnesio anticorrosión', 'Magnesium-Schutzanode gegen Korrosion'],

  // Catálogo solar
  ['Sistemas solares para Águas Quentes Sanitárias — Bosch e Ariston. Coletores planos para máxima eficiência.', 'Solar systems for domestic hot water — Bosch and Ariston. Flat-plate collectors for maximum efficiency.', "Systèmes solaires pour l'eau chaude sanitaire — Bosch et Ariston. Capteurs plans pour une efficacité maximale.", 'Sistemas solares para agua caliente sanitaria — Bosch y Ariston. Colectores planos para la máxima eficiencia.', 'Solaranlagen für Warmwasser — Bosch und Ariston. Flachkollektoren für maximale Effizienz.'],
  ['Coletor plano · Termossifão', 'Flat-plate collector · Thermosiphon', 'Capteur plan · Thermosiphon', 'Colector plano · Termosifón', 'Flachkollektor · Thermosiphon'],
  ['Circulação natural (termossifão): funciona sem bomba nem controlador', 'Natural circulation (thermosiphon): works without a pump or controller', 'Circulation naturelle (thermosiphon) : fonctionne sans pompe ni régulateur', 'Circulación natural (termosifón): funciona sin bomba ni controlador', 'Natürlicher Umlauf (Thermosiphon): funktioniert ohne Pumpe und Regler'],
  ['1 coletor plano', '1 flat-plate collector', '1 capteur plan', '1 colector plano', '1 Flachkollektor'],
  ['2 coletores planos', '2 flat-plate collectors', '2 capteurs plans', '2 colectores planos', '2 Flachkollektoren'],
  ['Depósito horizontal montado por cima do coletor', 'Horizontal tank mounted above the collector', 'Ballon horizontal monté au-dessus du capteur', 'Depósito horizontal montado encima del colector', 'Liegender Speicher oberhalb des Kollektors montiert'],
  ['Versões para telhado plano (TP) e telhado inclinado (TI)', 'Versions for flat roofs (TP) and pitched roofs (TI)', 'Versions pour toit plat (TP) et toit incliné (TI)', 'Versiones para tejado plano (TP) y tejado inclinado (TI)', 'Ausführungen für Flachdach (TP) und Schrägdach (TI)'],
  ['Sistema indireto: o circuito solar é fechado e separado da água da casa', 'Indirect system: the solar circuit is closed and kept separate from the household water', "Système indirect : le circuit solaire est fermé et séparé de l'eau de la maison", 'Sistema indirecto: el circuito solar es cerrado e independiente del agua de la casa', 'Indirektes System: Der Solarkreis ist geschlossen und vom Hauswasser getrennt'],
  ['Absorvedor com tratamento seletivo: 95% de absorção', 'Absorber with selective coating: 95% absorption', "Absorbeur à revêtement sélectif : 95 % d'absorption", 'Absorbedor con tratamiento selectivo: 95 % de absorción', 'Absorber mit selektiver Beschichtung: 95 % Absorption'],
  ['Certificação Solar Keymark do sistema completo', 'Solar Keymark certification for the complete system', 'Certification Solar Keymark du système complet', 'Certificación Solar Keymark del sistema completo', 'Solar-Keymark-Zertifizierung für das Gesamtsystem'],
  ['Área captação', 'Collector area', 'Surface de captage', 'Área de captación', 'Kollektorfläche'],
  ['Coletores', 'Collectors', 'Capteurs', 'Colectores', 'Kollektoren'],
  ['1 painel plano', '1 flat-plate panel', '1 panneau plan', '1 panel plano', '1 Flachkollektor'],
  ['2 painéis planos', '2 flat-plate panels', '2 panneaux plans', '2 paneles planos', '2 Flachkollektoren'],
  ['Telhado plano ou inclinado', 'Flat or pitched roof', 'Toit plat ou incliné', 'Tejado plano o inclinado', 'Flach- oder Schrägdach'],
  ['Circulação', 'Circulation', 'Circulation', 'Circulación', 'Umlauf'],
  ['Natural (termossifão)', 'Natural (thermosiphon)', 'Naturelle (thermosiphon)', 'Natural (termosifón)', 'Natürlich (Thermosiphon)'],

  // Catálogos (comum: solar e bombas de calor)
  ['Todos', 'All', 'Tous', 'Todos', 'Alle'],
  ['Volume disponível', 'Available volume', 'Volumes disponibles', 'Volúmenes disponibles', 'Verfügbares Volumen'],
  ['Ver detalhes →', 'View details →', 'Voir les détails →', 'Ver detalles →', 'Details ansehen →'],
  ['Eficiência', 'Efficiency', 'Efficacité', 'Eficiencia', 'Effizienz'],
  ['Características', 'Features', 'Caractéristiques', 'Características', 'Merkmale'],
  ['Pedir Orçamento →', 'Request a Quote →', 'Demander un devis →', 'Solicitar presupuesto →', 'Angebot anfordern →'],
  ['Nenhum modelo encontrado.', 'No models found.', 'Aucun modèle trouvé.', 'No se ha encontrado ningún modelo.', 'Keine Modelle gefunden.'],
  ['Detalhe do produto', 'Product details', 'Détail du produit', 'Detalle del producto', 'Produktdetails'],
  ['Fechar', 'Close', 'Fermer', 'Cerrar', 'Schließen'],
  ['Anteriores', 'Previous', 'Précédents', 'Anteriores', 'Vorherige'],
  ['Ver mais', 'See more', 'Voir plus', 'Ver más', 'Mehr anzeigen'],
  ['Ampliar imagem', 'Enlarge image', "Agrandir l'image", 'Ampliar imagen', 'Bild vergrößern'],
  ['Orçamento', 'Quote', 'Devis', 'Presupuesto', 'Angebot'],

  // Menu e cabeçalho (todas as páginas)
  ['Contactar →', 'Contact Us →', 'Nous contacter →', 'Contáctenos →', 'Kontakt aufnehmen →'],
  ['Painéis Solares Bosch e Ariston', 'Bosch and Ariston solar panels', 'Panneaux solaires Bosch et Ariston', 'Paneles solares Bosch y Ariston', 'Solarkollektoren von Bosch und Ariston'],
  ['Abrir menu', 'Open menu', 'Ouvrir le menu', 'Abrir menú', 'Menü öffnen'],
  ['Ligar agora', 'Call now', 'Appeler maintenant', 'Llamar ahora', 'Jetzt anrufen'],
  ['Página Inicial', 'Home page', "Page d'accueil", 'Página de inicio', 'Startseite'],
  // Vídeos das marcas (index)
  ['Smart Auto Mode — a nova tecnologia Daikin', 'Smart Auto Mode — the new Daikin technology', 'Smart Auto Mode — la nouvelle technologie Daikin', 'Smart Auto Mode — la nueva tecnología de Daikin', 'Smart Auto Mode — die neue Daikin-Technologie'],
  ['Tecnologia Climate ao serviço do seu conforto', 'Climate technology at the service of your comfort', 'La technologie Climate au service de votre confort', 'Tecnología Climate al servicio de su confort', 'Climate-Technologie im Dienst Ihres Komforts'],
  ['Qualidade e tecnologia a preço acessível', 'Quality and technology at an affordable price', 'Qualité et technologie à prix abordable', 'Calidad y tecnología a un precio asequible', 'Qualität und Technologie zu einem erschwinglichen Preis'],
]);
