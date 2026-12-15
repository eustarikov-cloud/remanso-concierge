// Создаётся командой node build.js из clinics-full.js и clinics-pick.js
const catalog = [
 {
  "country": "Бразилия",
  "code": "br",
  "city": "Куритиба",
  "name": "Centro Hospitalar Saint Paul",
  "source": "centro-hospitalar-clinic-saint-paul-saint-paul-prime-clinic",
  "doctors": [
   {
    "name": "Volney Pitombo",
    "field": "Пластический хирург",
    "source": "volney-pitombo"
   },
   {
    "name": "Rubens Celso Miecznikowski",
    "field": "Пластический хирург",
    "source": "rubens-celso-miecznikowski"
   },
   {
    "name": "Aline Amorim",
    "field": "Диетолог",
    "source": "aline-amorim"
   },
   {
    "name": "Bruna Burko Rocha Chu",
    "field": "Ревматолог",
    "source": "bruna-burko-rocha-chu"
   },
   {
    "name": "Erlon Adam",
    "field": "Врач анестезиолог-реаниматолог",
    "source": "erlon-adam"
   },
   {
    "name": "Daniel Eduardo Cipoli",
    "field": "Врач анестезиолог-реаниматолог",
    "source": "daniel-eduardo-cipoli"
   },
   {
    "name": "Sarah Fagundes Grobe",
    "field": "Кардиолог",
    "source": "sarah-fagundes-grobe"
   },
   {
    "name": "Thayana Livia Treis Lenzi",
    "field": "Сосудистый хирург",
    "source": "thayana-livia-treis-lenzi"
   },
   {
    "name": "Ênio Dal’Negro",
    "field": "Специалист по пересадке волос",
    "source": "enio-dal-negro"
   },
   {
    "name": "Lucas Kenji Sakai",
    "field": "Оториноларинголог",
    "source": "lucas-kenji-sakai"
   },
   {
    "name": "Giuseppe Floriano Peixoto Sequenzia",
    "field": "Врач по медицинской профилактике",
    "source": "giuseppe-floriano-peixoto-sequenzia"
   },
   {
    "name": "Alan Jeziorowski",
    "field": "Пластический хирург",
    "source": "alan-jeziorowski"
   }
  ]
 },
 {
  "country": "Бразилия",
  "code": "br",
  "city": "Сан-Паулу",
  "name": "Portal do Sorriso",
  "source": "portal-do-sorriso",
  "doctors": [
   {
    "name": "Hilton Stocker",
    "field": "Челюстно-лицевой хирург",
    "source": "hilton-stocker"
   },
   {
    "name": "Cristina Mayumi Shinkai",
    "field": "Пародонтолог",
    "source": "cristina-mayumi-shinkai"
   },
   {
    "name": "Daniel Valente de Oliveira Santos",
    "field": "Ортодонт",
    "source": "daniel-valente-de-oliveira-santos"
   },
   {
    "name": "Eliana Akemi Miadaira",
    "field": "Стоматолог",
    "source": "eliana-akemi-miadaira"
   },
   {
    "name": "Andrés Humberto Cáceres Barreno",
    "field": "Челюстно-лицевой хирург",
    "source": "andres-humberto-caceres-barreno"
   },
   {
    "name": "João Paulo M. G. Cenizo",
    "field": "Специалист по оральной реабилитации",
    "source": "joao-paulo-m-g-cenizo"
   },
   {
    "name": "Maria Luiza Rollo de Araújo",
    "field": "Пародонтолог",
    "source": "maria-luiza-rollo-de-araujo"
   },
   {
    "name": "Mônica Correa",
    "field": "Пародонтолог",
    "source": "monica-correa"
   },
   {
    "name": "Edgar Yuji Tanji",
    "field": "Стоматолог",
    "source": "edgar-yuji-tanji"
   },
   {
    "name": "Fábio Kenji Shiratori",
    "field": "Ортодонт",
    "source": "fabio-kenji-shiratori"
   },
   {
    "name": "Frederico Marques Lima dos Santos",
    "field": "Специалист по оральной реабилитации",
    "source": "frederico-marques-lima-dos-santos"
   },
   {
    "name": "Ana Carolina Fukuda",
    "field": "Протезист",
    "source": "ana-carolina-fukuda"
   },
   {
    "name": "Cláudia S. Akita Shimoide",
    "field": "Специалист по оральной реабилитации",
    "source": "claudia-s-akita-shimoide"
   },
   {
    "name": "Emilie Idogava",
    "field": "Эндодонтист",
    "source": "emilie-idogava"
   },
   {
    "name": "Marília Kobayashi Okuyama",
    "field": "Ортодонт",
    "source": "marilia-kobayashi-okuyama"
   }
  ]
 },
 {
  "country": "Бразилия",
  "code": "br",
  "city": "Флорианополис",
  "name": "Higiia — Cirurgia Plástica",
  "source": "higiia-plastic-surgery",
  "doctors": [
   {
    "name": "Paulo Miranda Gomes",
    "field": "Специалист общей хирургии",
    "source": "paulo-miranda-gomes"
   },
   {
    "name": "Letícia Terra",
    "field": "",
    "source": "leticia-terra"
   },
   {
    "name": "Ricardo Alves",
    "field": "Пластический хирург",
    "source": "ricardo-alves"
   },
   {
    "name": "Rafael Menezes Batista",
    "field": "Специалист по пересадке волос",
    "source": "rafael-menezes-batista"
   },
   {
    "name": "Kuang Hee Lee",
    "field": "Пластический хирург",
    "source": "kuang-hee-lee"
   },
   {
    "name": "Marcos Miroski Gerente",
    "field": "Оториноларинголог",
    "source": "marcos-miroski-gerente"
   },
   {
    "name": "Fabrício Silva Manoel",
    "field": "Пластический хирург",
    "source": "fabricio-silva-manoel"
   }
  ]
 },
 {
  "country": "Бразилия",
  "code": "br",
  "city": "Порту-Алегри",
  "name": "Clínica Lavinsky Otorrinolaringologia",
  "source": "clinic-lavinsky-otorrinolaringologia",
  "doctors": [
   {
    "name": "Karina Cruz",
    "field": "Оториноларинголог",
    "source": "karina-cruz"
   },
   {
    "name": "Felipe Costa Neiva",
    "field": "Оториноларинголог",
    "source": "felipe-costa-neiva"
   },
   {
    "name": "Roberto Dihl Angeli",
    "field": "Оториноларинголог",
    "source": "roberto-dihl-angeli"
   },
   {
    "name": "Luiza Baptista Malmann",
    "field": "Оториноларинголог",
    "source": "luiza-baptista-malmann"
   },
   {
    "name": "Geraldo Sidiomar Duarte",
    "field": "Специалист общей хирургии",
    "source": "geraldo-sidiomar-duarte"
   },
   {
    "name": "Gilberto Braulio",
    "field": "Врач анестезиолог-реаниматолог",
    "source": "gilberto-braulio"
   },
   {
    "name": "Lilian Troviscal Camargo",
    "field": "Врач анестезиолог-реаниматолог",
    "source": "lilian-troviscal-camargo"
   },
   {
    "name": "Ronaldo Seligman",
    "field": "Врач анестезиолог-реаниматолог",
    "source": "ronaldo-seligman"
   },
   {
    "name": "José Carlos Petezak",
    "field": "Оториноларинголог",
    "source": "jose-carlos-petezak"
   },
   {
    "name": "Olívia Egger de Souza",
    "field": "Оториноларинголог",
    "source": "olivia-egger-de-souza"
   },
   {
    "name": "Antonio Bernardo",
    "field": "Оториноларинголог",
    "source": "antonio-bernardo"
   },
   {
    "name": "Bernard Soccol Beraldin",
    "field": "Оториноларинголог",
    "source": "bernard-soccol-beraldin"
   },
   {
    "name": "Giuliana Beduschi",
    "field": "Оториноларинголог",
    "source": "giuliana-beduschi"
   }
  ]
 },
 {
  "country": "Бразилия",
  "code": "br",
  "city": "Рио-де-Жанейро",
  "name": "Mais Cabello",
  "source": "mais-cabello",
  "doctors": [
   {
    "name": "Carla Nogueira",
    "field": "Дерматолог",
    "source": "carla-nogueira"
   },
   {
    "name": "Cecília Bello",
    "field": "Дерматолог",
    "source": "cecilia-bello"
   },
   {
    "name": "Mário Augusto Andriolli Della Tonia",
    "field": "",
    "source": "mario-augusto-andriolli-della-tonia"
   },
   {
    "name": "Sandoval Arroxelas",
    "field": "Специалист по пересадке волос",
    "source": "sandoval-arroxelas"
   },
   {
    "name": "Lais Abdalla",
    "field": "Дерматолог",
    "source": "lais-abdalla"
   },
   {
    "name": "Amanda Marra",
    "field": "Дерматолог",
    "source": "amanda-marra"
   },
   {
    "name": "Alessandra dos Santos Silva",
    "field": "Пластический хирург",
    "source": "alessandra-dos-santos-silva"
   }
  ]
 },
 {
  "country": "Мексика",
  "code": "mx",
  "city": "Мехико",
  "name": "Zafir Medical Center",
  "source": "zafir-medical-center-mx",
  "doctors": [
   {
    "name": "Salomón Jasqui Remba",
    "field": "Ортопед",
    "source": "salomon-jasqui-remba"
   },
   {
    "name": "Julieta Garza Arrieta",
    "field": "Радиолог",
    "source": "julieta-garza-arrieta"
   },
   {
    "name": "David Eduardo Figueroa Montero",
    "field": "Акушер-гинеколог",
    "source": "david-eduardo-figueroa-montero"
   },
   {
    "name": "Guillermo José Gallardo Palacios",
    "field": "Пластический хирург",
    "source": "guillermo-jose-gallardo-palacios"
   },
   {
    "name": "Isaac Baley",
    "field": "Пластический хирург",
    "source": "isaac-baley"
   },
   {
    "name": "Jimmy Cojab Sacal",
    "field": "",
    "source": "jimmy-cojab-sacal"
   },
   {
    "name": "José Carlos Martínez López",
    "field": "Пластический хирург",
    "source": "jose-carlos-martinez-lopez"
   },
   {
    "name": "Max Sirota Toporek",
    "field": "Пластический хирург",
    "source": "max-sirota-toporek"
   },
   {
    "name": "Eustorgio Rosales Vidal",
    "field": "",
    "source": "eustorgio-rosales-vidal"
   },
   {
    "name": "Jimena Sakar Almirante",
    "field": "Акушер-гинеколог",
    "source": "jimena-sakar-almirante"
   },
   {
    "name": "Sharon Punsky González",
    "field": "",
    "source": "sharon-punsky-gonzalez"
   },
   {
    "name": "Marco Antonio Lavareda Santana",
    "field": "Пластический хирург",
    "source": "marco-antonio-lavareda-santana"
   },
   {
    "name": "Alberto Gerardo O’Farrill Pacheco",
    "field": "",
    "source": "alberto-gerardo-ofarrill-pacheco"
   },
   {
    "name": "Marisol Góngora Sada",
    "field": "Пластический хирург",
    "source": "marisol-gongora-sada"
   },
   {
    "name": "Mauricio Baley Spindel",
    "field": "Пластический хирург",
    "source": "mauricio-baley-spindel"
   },
   {
    "name": "Iveth Bogotá",
    "field": "",
    "source": "iveth-bogota"
   },
   {
    "name": "Claudia Zapién",
    "field": "Врач эстетической медицины",
    "source": "claudia-zapien"
   },
   {
    "name": "Daniel S. Mondlak Algazi",
    "field": "Врач эстетической медицины",
    "source": "daniel-s-mondlak-algazi"
   },
   {
    "name": "Claudia A. González Prado García",
    "field": "Оториноларинголог",
    "source": "claudia-a-gonzalez-prado-garcia"
   },
   {
    "name": "Karla S. Martin Tellez",
    "field": "Онкохирург",
    "source": "karla-s-martin-tellez"
   },
   {
    "name": "Vicente Alarcón",
    "field": "",
    "source": "vicente-alarcon"
   },
   {
    "name": "Eduardo Alegre",
    "field": "Пластический хирург",
    "source": "eduardo-alegre"
   },
   {
    "name": "Fernando Franco Cravioto",
    "field": "Пластический хирург",
    "source": "fernando-franco-cravioto-17513"
   },
   {
    "name": "Fer Cravioto",
    "field": "Пластический хирург",
    "source": "fer-cravioto"
   },
   {
    "name": "Romina Elisabeth Schafer Vega",
    "field": "Акушер-гинеколог",
    "source": "romina-elisabeth-schafer-vega"
   },
   {
    "name": "Armando Apellaniz Campo",
    "field": "Пластический хирург",
    "source": "armando-apellaniz-campo"
   },
   {
    "name": "Daniel De Luna Gallardo",
    "field": "Пластический хирург",
    "source": "daniel-de-luna-gallardo"
   },
   {
    "name": "Shamar Alexandra González Chávez",
    "field": "Гинеколог",
    "source": "shamar-alexandra-gonzalez-chavez"
   },
   {
    "name": "Manuel Alejandro Hay Victoria",
    "field": "Специалист общей хирургии",
    "source": "manuel-alejandro-hay-victoria"
   }
  ],
  "services": [
   "Подтяжка груди",
   "Маммопластика"
  ]
 },
 {
  "country": "Мексика",
  "code": "mx",
  "city": "Мехикали",
  "name": "Hospital de la Familia",
  "source": "hospital-de-la-familia",
  "doctors": [
   {
    "name": "Joaquin Ayala Del Muro",
    "field": "Пластический хирург",
    "source": "joaquin-ayala-del-muro"
   },
   {
    "name": "Марко Сариньяна",
    "field": "Пластический хирург",
    "source": "marco-sarinana"
   },
   {
    "name": "Dr Alejandro Lira",
    "field": "Хирург-уролог",
    "source": "dr-alejandro-lira"
   },
   {
    "name": "Алфонсе Понсе",
    "field": "Оториноларинголог",
    "source": "alfonso-ponce"
   },
   {
    "name": "Хосе Рохас",
    "field": "Репродуктолог",
    "source": "jose-rojas"
   },
   {
    "name": "Хуан Бустаманте",
    "field": "Хирург-ортопед",
    "source": "juan-bustamante"
   },
   {
    "name": "Jose Luis Tamayo",
    "field": "Пластический хирург",
    "source": "jose-luis-tamayo"
   },
   {
    "name": "Dr Roberto Hernandez",
    "field": "Невролог",
    "source": "dr-roberto-hernandez"
   },
   {
    "name": "Dr Roberto Hernandez-pena",
    "field": "Нейрохирург",
    "source": "dr-roberto-hernandez-pena"
   },
   {
    "name": "Alejandro Ulises Solís González",
    "field": "Пластический хирург",
    "source": "alejandro-ulises-solis-gonzalez"
   },
   {
    "name": "Ivan Aguilar Enriquez",
    "field": "Хирург-уролог",
    "source": "ivan-aguilar-enriquez"
   },
   {
    "name": "Jose Luis Camacho Melo",
    "field": "Пластический хирург",
    "source": "jose-luis-camacho-melo"
   }
  ],
  "services": [
   "Пластика верхнего века",
   "Лечение стволовыми клетками"
  ]
 },
 {
  "country": "Мексика",
  "code": "mx",
  "city": "Лос-Альгодонес",
  "name": "Sani Dental Group",
  "source": "klinika-sani-dental-group-main",
  "doctors": [
   {
    "name": "Микель Эстепан Ибарреш Леон",
    "field": "Стоматолог",
    "source": "mikel-estepan-ibarreche-leon"
   },
   {
    "name": "Хуан Карлос Миранда Вилья",
    "field": "Стоматолог",
    "source": "juan-carlos-miranda-villa"
   },
   {
    "name": "Энрике Джименес Альварес",
    "field": "Имплантолог",
    "source": "enrique-jimenez-alvarez"
   },
   {
    "name": "Хисела Руби Монрой Вильяфуэрте",
    "field": "Имплантолог",
    "source": "gisela-ruby-monroy-villafuerte"
   },
   {
    "name": "Эрмес Сомонте Давила",
    "field": "Челюстно-лицевой хирург",
    "source": "hermes-somonte-davila"
   },
   {
    "name": "Киара Каролина Беккария Мурильо",
    "field": "Эндодонтист",
    "source": "kiara-karolina-beccaria-murillo"
   },
   {
    "name": "Карлос Альберто Хименес Охеда",
    "field": "Стоматолог",
    "source": "carlos-alberto-jimenez-ojeda"
   },
   {
    "name": "Анхье Беатрис Банда Масиас",
    "field": "Стоматолог",
    "source": "angie-beatriz-banda-macias"
   },
   {
    "name": "Альберто Мендоса Сото",
    "field": "Стоматолог",
    "source": "alberto-mendoza-soto"
   },
   {
    "name": "Хорхе Алан Гутьеррес Ордас",
    "field": "Стоматолог",
    "source": "jorge-alan-gutierrez-ordaz"
   },
   {
    "name": "Марта Евгения Парра Руис",
    "field": "Стоматолог",
    "source": "martha-eugenia-parra-ruiz"
   },
   {
    "name": "Кристиан Бальдомеро Эстрада Сальдивар",
    "field": "Имплантолог",
    "source": "christian-baldomero-estrada-saldivar"
   },
   {
    "name": "Хавьер Мунис Перес",
    "field": "Стоматолог",
    "source": "javier-muniz-perez"
   },
   {
    "name": "Синтия Беренис Акоста Мота",
    "field": "Стоматолог",
    "source": "cynthia-berenice-acosta-mota"
   },
   {
    "name": "Родриго Зунига Торрес",
    "field": "Стоматолог",
    "source": "rodrigo-zuniga-torres"
   },
   {
    "name": "Диего Мигель Валенсуэла Роман",
    "field": "Имплантолог",
    "source": "diego-miguel-valenzuela-roman"
   },
   {
    "name": "Фабиан Энрике Агилар Сото",
    "field": "Пародонтолог",
    "source": "fabian-enrique-aguilar-soto"
   },
   {
    "name": "Омар Эдуардо Кастильо Нуньес",
    "field": "Стоматолог",
    "source": "omar-eduardo-castillo-nunez"
   },
   {
    "name": "Ана Ноэми Эспиноса Варела",
    "field": "Стоматолог",
    "source": "ana-noemi-espinoza-varela"
   }
  ],
  "services": [
   "Установка зубной коронки",
   "Костная пластика"
  ]
 },
 {
  "country": "Мексика",
  "code": "mx",
  "city": "Тихуана",
  "name": "Advance Health Medical Center",
  "source": "advance-medical-center",
  "doctors": [
   {
    "name": "Jose Luis Aguilar Arceo Md",
    "field": "Хирург-ортопед",
    "source": "jose-luis-aguilar-arceo-md"
   },
   {
    "name": "Moises del Águila Soto",
    "field": "Ортопед",
    "source": "moises-del-aguila-soto"
   },
   {
    "name": "Dr Enrique Santiago",
    "field": "Уролог",
    "source": "dr-enrique-santiago"
   },
   {
    "name": "Артуро Эррера Сервантес",
    "field": "Гинеколог",
    "source": "arturo-herrera-md"
   },
   {
    "name": "Gabriel Campos",
    "field": "Онкогинеколог",
    "source": "gabriel-campos"
   },
   {
    "name": "Dr Alfonso Garcia",
    "field": "Спинальный нейрохирург",
    "source": "dr-alfonso-garcia"
   },
   {
    "name": "Erik Márquez",
    "field": "Пластический хирург",
    "source": "erik-marquez"
   }
  ],
  "services": [
   "Миомэктомия (удаление миомы матки)",
   "Вазэктомия"
  ]
 },
 {
  "country": "Мексика",
  "code": "mx",
  "city": "Канкун",
  "name": "One Destination Clinic",
  "source": "dental-clinic-cancun",
  "doctors": [
   {
    "name": "Хосе Луис Моралес Салдана",
    "field": "Стоматолог",
    "source": "jose-luis-morales-saldana"
   },
   {
    "name": "Dr Yurima Puente",
    "field": "Стоматолог",
    "source": "dr-yurima-puente"
   },
   {
    "name": "Dr Alberto Nilo",
    "field": "Стоматолог",
    "source": "dr-alberto-nilo"
   },
   {
    "name": "Dr Fernando Vargas",
    "field": "Стоматолог",
    "source": "dr-fernando-vargas"
   },
   {
    "name": "Dr Arelbys Echeverria",
    "field": "Стоматолог",
    "source": "dr-arelbys-echeverria"
   },
   {
    "name": "Dr Teresa Illarza",
    "field": "Стоматолог",
    "source": "dr-teresa-illarza"
   },
   {
    "name": "Dr Lucero Vargas",
    "field": "Стоматолог",
    "source": "dr-lucero-vargas"
   },
   {
    "name": "Dr Luis Estrada",
    "field": "Стоматолог",
    "source": "dr-luis-estrada"
   },
   {
    "name": "Dr Abraham Escobedo",
    "field": "Стоматолог",
    "source": "dr-abraham-escobedo"
   },
   {
    "name": "Jose Pastor Espin",
    "field": "Стоматолог",
    "source": "jose-pastor-espin"
   }
  ],
  "services": [
   "Имплантация зубов по технологии All-on-6 (\"все на шести\")",
   "Имплантация системы In-Kone Tekka"
  ]
 },
 {
  "country": "Колумбия",
  "code": "co",
  "city": "Богота",
  "name": "Clínica Loyola",
  "source": "clinic-loyola",
  "doctors": [
   {
    "name": "Luis Fernando Botero",
    "field": "Пластический хирург",
    "source": "luis-fernando-botero"
   },
   {
    "name": "Hannah Wolff",
    "field": "Пародонтолог",
    "source": "hannah-wolff"
   },
   {
    "name": "Eduardo Mahn",
    "field": "Специалист по оральной реабилитации",
    "source": "eduardo-mahn"
   },
   {
    "name": "Andrés Mejía",
    "field": "",
    "source": "andres-mejia"
   },
   {
    "name": "Carolina Ramírez",
    "field": "Психолог",
    "source": "carolina-ramirez"
   },
   {
    "name": "Julián Bernal",
    "field": "Стоматолог",
    "source": "julian-bernal"
   },
   {
    "name": "Diana Montoya",
    "field": "Пластический хирург",
    "source": "diana-montoya"
   },
   {
    "name": "Dennis Hammond",
    "field": "Пластический хирург",
    "source": "dennis-hammond-23372"
   },
   {
    "name": "Alexandra Condé-Green",
    "field": "Пластический хирург",
    "source": "alexandra-conde-green"
   },
   {
    "name": "Julius Few",
    "field": "Пластический хирург",
    "source": "julius-few"
   },
   {
    "name": "Laura Gaitán",
    "field": "Челюстно-лицевой хирург",
    "source": "laura-gaitan"
   },
   {
    "name": "Jennifer Walden",
    "field": "Пластический хирург",
    "source": "jennifer-walden"
   },
   {
    "name": "Lorena Beltrán",
    "field": "Пластический хирург",
    "source": "lorena-beltran"
   },
   {
    "name": "Marcus Dagnelid",
    "field": "Имплантолог",
    "source": "marcus-dagnelid"
   },
   {
    "name": "Paulo Malo",
    "field": "Стоматолог",
    "source": "paulo-malo-23408"
   },
   {
    "name": "Lara Devgan",
    "field": "Пластический хирург",
    "source": "lara-devgan"
   },
   {
    "name": "Lina Triana",
    "field": "Пластический хирург",
    "source": "lina-triana-23392"
   },
   {
    "name": "Sebastián Cotofana",
    "field": "Пластический хирург",
    "source": "sebastian-cotofana"
   },
   {
    "name": "Alan Matarasso",
    "field": "Пластический хирург",
    "source": "alan-matarasso"
   },
   {
    "name": "Diego Restrepo",
    "field": "Пластический хирург",
    "source": "diego-restrepo"
   },
   {
    "name": "Bryan Mendelson",
    "field": "Пластический хирург",
    "source": "bryan-mendelson"
   },
   {
    "name": "Alejandro Romero",
    "field": "Имплантолог",
    "source": "alejandro-romero"
   },
   {
    "name": "Hernán Vivanco",
    "field": "Пластический хирург",
    "source": "hernan-vivanco"
   },
   {
    "name": "Rafael Nunez",
    "field": "Пластический хирург",
    "source": "rafael-nunez"
   },
   {
    "name": "Rebeca García",
    "field": "Пластический хирург",
    "source": "rebeca-garcia"
   },
   {
    "name": "José L. Gómez",
    "field": "Пластический хирург",
    "source": "jose-l-gomez"
   },
   {
    "name": "Natalia Fandiño",
    "field": "Челюстно-лицевой хирург",
    "source": "natalia-fandino"
   },
   {
    "name": "Clara Martínez",
    "field": "Имплантолог",
    "source": "clara-martinez"
   },
   {
    "name": "Gabriel Rodríguez Buitrago",
    "field": "Стоматолог",
    "source": "gabriel-rodriguez-buitrago"
   },
   {
    "name": "Guillermo Bernal",
    "field": "Стоматолог",
    "source": "guillermo-bernal"
   },
   {
    "name": "Juan Carlos Farré",
    "field": "Имплантолог",
    "source": "juan-carlos-farre"
   },
   {
    "name": "Paula Villa",
    "field": "Имплантолог",
    "source": "paula-villa"
   },
   {
    "name": "Federico Hernández Alfaro",
    "field": "Челюстно-лицевой хирург",
    "source": "federico-hernandez-alfaro-23376"
   },
   {
    "name": "Federico Hernández-Alfaro",
    "field": "Челюстно-лицевой хирург",
    "source": "federico-hernandez-alfaro-23377"
   },
   {
    "name": "Larry Wolford",
    "field": "Челюстно-лицевой хирург",
    "source": "larry-wolford"
   },
   {
    "name": "Michael Miloro",
    "field": "Челюстно-лицевой хирург",
    "source": "michael-miloro-23399"
   },
   {
    "name": "Istvan Urban",
    "field": "Челюстно-лицевой хирург",
    "source": "istvan-urban"
   },
   {
    "name": "Javier Moreno",
    "field": "Челюстно-лицевой хирург",
    "source": "javier-moreno"
   },
   {
    "name": "Mónica Rivera",
    "field": "Специалист по оральной реабилитации",
    "source": "monica-rivera"
   },
   {
    "name": "Paula Moyano",
    "field": "Специалист по оральной реабилитации",
    "source": "paula-moyano"
   },
   {
    "name": "Natalie Ramírez",
    "field": "Пластический хирург",
    "source": "natalie-ramirez"
   },
   {
    "name": "Ricardo L. Rodríguez",
    "field": "Пластический хирург",
    "source": "ricardo-l-rodriguez"
   },
   {
    "name": "Christian Coachman",
    "field": "Стоматолог",
    "source": "christian-coachman-23370"
   },
   {
    "name": "Steven Cutbirth",
    "field": "Стоматолог",
    "source": "steven-cutbirth"
   },
   {
    "name": "Miguel Stanley",
    "field": "Стоматолог",
    "source": "miguel-stanley"
   },
   {
    "name": "Andrés Duque",
    "field": "Пластический хирург",
    "source": "andres-duque"
   },
   {
    "name": "Adriana Martínez",
    "field": "Протезист",
    "source": "adriana-martinez"
   },
   {
    "name": "Martha Reyes",
    "field": "Челюстно-лицевой хирург",
    "source": "martha-reyes"
   },
   {
    "name": "Camila Arredondo",
    "field": "Стоматолог",
    "source": "camila-arredondo"
   },
   {
    "name": "María E. Góngora",
    "field": "Эндодонтист",
    "source": "maria-e-gongora"
   },
   {
    "name": "Michael Norton",
    "field": "Имплантолог",
    "source": "michael-norton"
   }
  ]
 },
 {
  "country": "Колумбия",
  "code": "co",
  "city": "Кали",
  "name": "Centro Quirúrgico de la Belleza (CQB)",
  "source": "centro-quirurgico-de-la-belleza-cqb",
  "doctors": [
   {
    "name": "Maria Juliana Villafañe",
    "field": "Хирург-дерматолог",
    "source": "maria-juliana-villafane"
   },
   {
    "name": "Dr. Patricia Betancourt",
    "field": "Пластический хирург",
    "source": "dr-patricia-betancourt"
   },
   {
    "name": "Dr. David Guarín",
    "field": "Пластический хирург",
    "source": "dr-david-guarin"
   },
   {
    "name": "Maria Mercedes Valencia Arango",
    "field": "Пластический хирург",
    "source": "maria-mercedes-valencia-arango"
   },
   {
    "name": "Julio Cesar Escobar Fonseca",
    "field": "Пластический хирург",
    "source": "julio-cesar-escobar-fonseca"
   },
   {
    "name": "Juan Felipe Ayala Monroy",
    "field": "Пластический хирург",
    "source": "juan-felipe-ayala-monroy"
   },
   {
    "name": "Jaime Alberto Zapata Saladarriaga",
    "field": "Пластический хирург",
    "source": "jaime-alberto-zapata-saladarriaga"
   },
   {
    "name": "Jairo Enrique Romero Vargas",
    "field": "Стоматолог",
    "source": "jairo-enrique-romero-vargas"
   },
   {
    "name": "Alfredo Paredes Jiménez",
    "field": "Пластический хирург",
    "source": "alfredo-paredes-jimenez"
   },
   {
    "name": "Álvaro Villegas Victoria",
    "field": "Пластический хирург",
    "source": "alvaro-villegas-victoria"
   },
   {
    "name": "Andrés Felipe Ospina Muñoz",
    "field": "Пластический хирург",
    "source": "andres-felipe-ospina-munoz"
   },
   {
    "name": "Bernardo Camacho Nuñez",
    "field": "Пластический хирург",
    "source": "bernardo-camacho-nunez"
   },
   {
    "name": "Jaime Roberto Arias González",
    "field": "Пластический хирург",
    "source": "jaime-roberto-arias-gonzalez"
   },
   {
    "name": "Dr. Mildred Martínez Millán",
    "field": "Пластический хирург",
    "source": "dr-mildred-martinez-millan"
   },
   {
    "name": "Dr. Rosalba Bejarano Arana",
    "field": "Пластический хирург",
    "source": "dr-rosalba-bejarano-arana"
   },
   {
    "name": "Dr. Luis Enrique Meza",
    "field": "Пластический хирург",
    "source": "dr-luis-enrique-meza"
   },
   {
    "name": "Alejandro Jiménez Áviles",
    "field": "Пластический хирург",
    "source": "alejandro-jimenez-aviles-23482"
   },
   {
    "name": "Juan Carlos Gómez Pérez",
    "field": "Пластический хирург",
    "source": "juan-carlos-gomez-perez"
   },
   {
    "name": "Victor Mauricio Sanabria Storino",
    "field": "Пластический хирург",
    "source": "victor-mauricio-sanabria-storino"
   },
   {
    "name": "William Fernández Ospina",
    "field": "Пластический хирург",
    "source": "william-fernandez-ospina"
   },
   {
    "name": "Lina Marcela Ramos Amezquita",
    "field": "Пластический хирург",
    "source": "lina-marcela-ramos-amezquita"
   },
   {
    "name": "Juan Jacobo Mera Trujillo",
    "field": "Пластический хирург",
    "source": "juan-jacobo-mera-trujillo"
   },
   {
    "name": "Maria Isabel Cadena",
    "field": "Пластический хирург",
    "source": "maria-isabel-cadena"
   },
   {
    "name": "Elizabeth Ruiz Camargo",
    "field": "Пластический хирург",
    "source": "elizabeth-ruiz-camargo"
   },
   {
    "name": "Ilitch Ramón Nieto",
    "field": "Пластический хирург",
    "source": "ilitch-ramon-nieto"
   }
  ]
 },
 {
  "country": "Колумбия",
  "code": "co",
  "city": "Медельин",
  "name": "Premium Dental Medellín",
  "source": "premium-dental-medellin",
  "doctors": [
   {
    "name": "Dr. Andrea Martin Zarate",
    "field": "Стоматолог",
    "source": "dr-andrea-martin-zarate"
   },
   {
    "name": "Dr. Bellatriz Montilla",
    "field": "Стоматолог",
    "source": "dr-bellatriz-montilla"
   },
   {
    "name": "Diva Marín",
    "field": "Врач эстетической медицины",
    "source": "diva-marin"
   },
   {
    "name": "Melisa Piedrahita",
    "field": "Стоматолог",
    "source": "melisa-piedrahita"
   },
   {
    "name": "Catalina Llano",
    "field": "Ортодонт",
    "source": "catalina-llano"
   },
   {
    "name": "Dr. Natalia Mira",
    "field": "Пародонтолог",
    "source": "dr-natalia-mira"
   },
   {
    "name": "Dr. Norma M. Moncada",
    "field": "Стоматолог",
    "source": "dr-norma-m-moncada"
   },
   {
    "name": "Juan Álvarez",
    "field": "Специалист по оральной реабилитации",
    "source": "juan-alvarez"
   },
   {
    "name": "Juan Diego Tobón",
    "field": "Ортодонт",
    "source": "juan-diego-tobon"
   },
   {
    "name": "Edicson Rivera",
    "field": "Ортодонт",
    "source": "edicson-rivera"
   },
   {
    "name": "Dr. Sandra Mosquera",
    "field": "Ортодонт",
    "source": "dr-sandra-mosquera"
   }
  ],
  "services": [
   "Установка керамического винира",
   "Осложненное удаление зуба"
  ]
 },
 {
  "country": "Колумбия",
  "code": "co",
  "city": "Богота",
  "name": "Institute of Orthopedics and Plastic Surgery (IOCP)",
  "source": "institute-of-orthopedics-and-plastic-surgery-iocp",
  "doctors": [
   {
    "name": "Diego Arango",
    "field": "Пластический хирург",
    "source": "diego-arango"
   },
   {
    "name": "Félix Durán G",
    "field": "Пластический хирург",
    "source": "felix-duran-g"
   },
   {
    "name": "Luis Devoz",
    "field": "Специалист по реконструктивной хирургии",
    "source": "luis-devoz"
   },
   {
    "name": "CARLOS PEREZ RUBIO",
    "field": "Ортопед",
    "source": "carlos-perez-rubio"
   },
   {
    "name": "JUAN PIÑEROS CAMACHO",
    "field": "Ортопед",
    "source": "juan-pineros-camacho"
   },
   {
    "name": "Cesar Alvarado",
    "field": "Ортопед",
    "source": "cesar-alvarado"
   },
   {
    "name": "OSWALDO LAZALA VARGAS",
    "field": "Ортопед",
    "source": "oswaldo-lazala-vargas"
   },
   {
    "name": "NELSÓN REYES BOCANEGRA",
    "field": "Ортопед",
    "source": "nelson-reyes-bocanegra"
   }
  ]
 },
 {
  "country": "Колумбия",
  "code": "co",
  "city": "Медельин",
  "name": "Clínica Láser",
  "source": "clinic-laser",
  "doctors": [
   {
    "name": "Carmen Galera",
    "field": "Дерматолог",
    "source": "carmen-galera"
   },
   {
    "name": "Josefina Royo",
    "field": "Дерматолог",
    "source": "josefina-royo"
   },
   {
    "name": "Angel Martín",
    "field": "Врач эстетической медицины",
    "source": "angel-martin"
   },
   {
    "name": "Vivian Lacera",
    "field": "Пластический хирург",
    "source": "vivian-lacera"
   },
   {
    "name": "Daniel Correa",
    "field": "Пластический хирург",
    "source": "daniel-correa-23235"
   },
   {
    "name": "Jennifer Gaona",
    "field": "Пластический хирург",
    "source": "jennifer-gaona"
   },
   {
    "name": "Hugo Ballón",
    "field": "Сосудистый хирург",
    "source": "hugo-ballon"
   },
   {
    "name": "Juan Carlos Zambrano",
    "field": "Пластический хирург",
    "source": "juan-carlos-zambrano"
   },
   {
    "name": "Mary Lupo",
    "field": "Дерматолог",
    "source": "mary-lupo"
   }
  ]
 },
 {
  "country": "Коста-Рика",
  "code": "cr",
  "city": "Сан-Хосе",
  "name": "PediaClinic",
  "source": "pediaclinic",
  "doctors": [
   {
    "name": "Manuel Saborio Rocafort",
    "field": "Педиатр",
    "source": "manuel-saborio-rocafort"
   },
   {
    "name": "Monica Murillo",
    "field": "Детский кардиолог",
    "source": "monica-murillo"
   },
   {
    "name": "Andrea Acuña Flores",
    "field": "Реабилитолог",
    "source": "andrea-acuna-flores"
   },
   {
    "name": "Diego Mora",
    "field": "Психиатр",
    "source": "diego-mora"
   },
   {
    "name": "Jose Pablo Muñoz Espeleta",
    "field": "Ортопед",
    "source": "jose-pablo-mun-oz-espeleta"
   },
   {
    "name": "Elizabeth Alpírez Monge",
    "field": "Детский кардиолог",
    "source": "elizabeth-alpirez-monge"
   },
   {
    "name": "Guillermo Rincón Luque",
    "field": "Педиатр",
    "source": "guillermo-rincon-luque"
   },
   {
    "name": "Amanda María Leis Chanto",
    "field": "Педиатр",
    "source": "amanda-maria-leis-chanto"
   },
   {
    "name": "Maricela Aranna",
    "field": "Детский офтальмолог",
    "source": "maricela-aranna"
   },
   {
    "name": "Verónica Castro Rojas",
    "field": "",
    "source": "veronica-castro-rojas"
   },
   {
    "name": "Flory Varela Bulgarelli",
    "field": "Кардиолог",
    "source": "flory-varela-bulgarelli"
   },
   {
    "name": "Julieta Solís Chacón",
    "field": "Педиатр",
    "source": "julieta-solis-chacon"
   },
   {
    "name": "Juan Manuel Sobrado",
    "field": "Специалист общей хирургии",
    "source": "juan-manuel-sobrado"
   },
   {
    "name": "Kathia Valverde Muñoz",
    "field": "Педиатр",
    "source": "kathia-valverde-mun-oz"
   },
   {
    "name": "Adrián Delgado Coronado",
    "field": "Гастроэнтеролог",
    "source": "adrian-delgado-coronado"
   },
   {
    "name": "José Pablo Muñoz",
    "field": "Ортопед",
    "source": "jose-pablo-munoz"
   },
   {
    "name": "Vivianne Haehner",
    "field": "Психолог",
    "source": "vivianne-haehner"
   },
   {
    "name": "Natalie Goldgewicht",
    "field": "",
    "source": "natalie-goldgewicht"
   },
   {
    "name": "María Fernanda Alfaro Solís",
    "field": "",
    "source": "maria-fernanda-alfaro-solis"
   },
   {
    "name": "Nancy Barquero Morales",
    "field": "Педиатр",
    "source": "nancy-barquero-morales"
   },
   {
    "name": "Natalia Viquez Viquez",
    "field": "Педиатр",
    "source": "natalia-viquez-viquez"
   },
   {
    "name": "Marisol Campos Villalobos",
    "field": "Педиатр",
    "source": "marisol-campos-villalobos"
   },
   {
    "name": "Kalia Patricia Ulate",
    "field": "Педиатр",
    "source": "kalia-patricia-ulate"
   },
   {
    "name": "Alexandra Balma",
    "field": "Педиатр",
    "source": "alexandra-balma"
   },
   {
    "name": "Ramsés Badilla Porras",
    "field": "Педиатр",
    "source": "ramses-badilla-porras"
   },
   {
    "name": "Fabián Castro Leandro",
    "field": "Неонатолог",
    "source": "fabian-castro-leandro"
   },
   {
    "name": "Silvia Sanabria",
    "field": "Неонатолог",
    "source": "silvia-sanabria"
   },
   {
    "name": "Fiorella Aglietti Calvo",
    "field": "Педиатр",
    "source": "fiorella-aglietti-calvo"
   },
   {
    "name": "Joaquín Acuña Mora",
    "field": "Неонатолог",
    "source": "joaquin-acuna-mora"
   },
   {
    "name": "Jose Leonel Rosales",
    "field": "Педиатр",
    "source": "jose-leonel-rosales"
   },
   {
    "name": "Jose Pablo Gutiérrez",
    "field": "Детский пульмонолог",
    "source": "jose-pablo-gutierrez"
   },
   {
    "name": "María José Montealegre Sauma",
    "field": "Педиатр",
    "source": "maria-jose-montealegre-sauma"
   },
   {
    "name": "Natalia Campos",
    "field": "Педиатр",
    "source": "natalia-campos"
   },
   {
    "name": "Natalia Zapata Aguilar",
    "field": "Неонатолог",
    "source": "natalia-zapata-aguilar"
   },
   {
    "name": "Marcela Araya Fallas",
    "field": "",
    "source": "marcela-araya-fallas"
   },
   {
    "name": "María Lidilia Rodríguez Salguero",
    "field": "Семейный врач",
    "source": "maria-lidilia-rodriguez-salguero"
   },
   {
    "name": "Tannia Castro Fuentes",
    "field": "Гинеколог",
    "source": "tannia-castro-fuentes"
   },
   {
    "name": "Sarah Villalobos Peralta",
    "field": "Стоматолог",
    "source": "sarah-villalobos-peralta"
   },
   {
    "name": "German Guerrero Quesada",
    "field": "Детский хирург",
    "source": "german-guerrero-quesada"
   },
   {
    "name": "Adriana Vega Rodríguez",
    "field": "Детский ЛОР-хирург",
    "source": "adriana-vega-rodriguez"
   },
   {
    "name": "Adriana Vega",
    "field": "Оториноларинголог",
    "source": "adriana-vega"
   },
   {
    "name": "Adriana Villalobos",
    "field": "Педиатр",
    "source": "adriana-villalobos"
   },
   {
    "name": "Georgina Madriz Vargas",
    "field": "Педиатр",
    "source": "georgina-madriz-vargas"
   },
   {
    "name": "Adriana Estrada Norza",
    "field": "Педиатр",
    "source": "adriana-estrada-norza"
   },
   {
    "name": "Hagny Katarina Holtermann Ruiz",
    "field": "Неонатолог",
    "source": "hagny-katarina-holtermann-ruiz"
   },
   {
    "name": "Jacqueline Díaz Leandro",
    "field": "Педиатр",
    "source": "jacqueline-diaz-leandro"
   },
   {
    "name": "Jessica Gomez Vargas",
    "field": "Педиатр",
    "source": "jessica-gomez-vargas"
   },
   {
    "name": "Marilys González Anglada",
    "field": "Педиатр",
    "source": "marilys-gonzalez-anglada"
   },
   {
    "name": "Maricela Arana Méndez",
    "field": "Детский офтальмолог",
    "source": "maricela-arana-mendez"
   },
   {
    "name": "Dora Matus Obregón",
    "field": "Иммунолог",
    "source": "dora-matus-obregon"
   },
   {
    "name": "María Matus Obregón",
    "field": "Педиатр",
    "source": "maria-matus-obregon"
   },
   {
    "name": "Alejandra Soriano Fallas",
    "field": "Педиатр",
    "source": "alejandra-soriano-fallas"
   },
   {
    "name": "Simón Benjamín Curling",
    "field": "Детский уролог",
    "source": "simon-benjamin-curling"
   },
   {
    "name": "Ana Cristina Jiménez",
    "field": "Педиатр",
    "source": "ana-cristina-jimenez"
   },
   {
    "name": "Melissa Araya Jimenez",
    "field": "",
    "source": "melissa-araya-jimenez"
   },
   {
    "name": "Irene Berzosa",
    "field": "",
    "source": "irene-berzosa"
   },
   {
    "name": "Carina Breuning",
    "field": "Педиатр",
    "source": "carina-breuning"
   },
   {
    "name": "Jose Luis Castillo Fernandez",
    "field": "Педиатр",
    "source": "jose-luis-castillo-fernandez"
   },
   {
    "name": "Mauricio Rivera Cerdas",
    "field": "Педиатр",
    "source": "mauricio-rivera-cerdas"
   },
   {
    "name": "Rolando Ulloa",
    "field": "Педиатр",
    "source": "rolando-ulloa"
   },
   {
    "name": "Adolfo Collado Piedra",
    "field": "Ортодонт",
    "source": "adolfo-collado-piedra"
   }
  ]
 },
 {
  "country": "Коста-Рика",
  "code": "cr",
  "city": "Сан-Хосе",
  "name": "ConfiDental Costa Rica",
  "source": "confidental-costa-rica",
  "doctors": [
   {
    "name": "Eduardo Gazel",
    "field": "Пародонтолог",
    "source": "eduardo-gazel"
   },
   {
    "name": "José V. Garita Carrillo",
    "field": "Стоматолог",
    "source": "jose-v-garita-carrillo"
   },
   {
    "name": "Susan C. Montero Masis",
    "field": "Ортодонт",
    "source": "susan-c-montero-masis"
   }
  ]
 },
 {
  "country": "Коста-Рика",
  "code": "cr",
  "city": "Санта-Тереза",
  "name": "Esthetic Dent",
  "source": "esthetic-dent",
  "doctors": [
   {
    "name": "Graciela Garro Matarrita",
    "field": "Стоматолог",
    "source": "graciela-garro-matarrita"
   },
   {
    "name": "Leidy Vanessa Bedoya Ramírez",
    "field": "Имплантолог",
    "source": "leidy-vanessa-bedoya-ramirez"
   },
   {
    "name": "Anderson González",
    "field": "Стоматолог",
    "source": "anderson-gonzalez"
   },
   {
    "name": "Graciela Angulo Orozco",
    "field": "Стоматолог",
    "source": "graciela-angulo-orozco"
   },
   {
    "name": "Bryan Barrantes",
    "field": "Имплантолог",
    "source": "bryan-barrantes"
   },
   {
    "name": "Fernando Alfaro Víquez",
    "field": "Эндодонтист",
    "source": "fernando-alfaro-viquez"
   }
  ],
  "services": [
   "Имплантация системы Straumann",
   "Преображение улыбки"
  ]
 },
 {
  "country": "Коста-Рика",
  "code": "cr",
  "city": "Сан-Хосе",
  "name": "Americas Dental Care",
  "source": "americas-dental-care",
  "doctors": [
   {
    "name": "Хуан Мануэль Донато",
    "field": "Стоматолог",
    "source": "juan-manuel-donato"
   }
  ]
 },
 {
  "country": "Коста-Рика",
  "code": "cr",
  "city": "Сан-Хосе",
  "name": "Ideal Image Medical Spa",
  "source": "ideal-image-medical-spa",
  "doctors": [
   {
    "name": "Dr Oscar Suarez Ramos",
    "field": "Пластический хирург",
    "source": "dr-oscar-suarez-ramos"
   }
  ]
 },
 {
  "country": "Доминиканская Республика",
  "code": "do",
  "city": "Санто-Доминго",
  "name": "Instituto Dermatológico Dr. Huberto Bogaert Díaz",
  "source": "dermatology-institute-and-skin-surgery-dr-huberto-bogaert-diaz-idcp-dhbd",
  "doctors": [
   {
    "name": "Huberto Bogaert Díaz",
    "field": "Дерматовенеролог",
    "source": "huberto-bogaert-diaz-24031"
   },
   {
    "name": "Elfida Sánchez",
    "field": "Патолог",
    "source": "elfida-sanchez"
   },
   {
    "name": "Juan Periche Fernández",
    "field": "Дерматолог",
    "source": "juan-periche-fernandez"
   },
   {
    "name": "Miguel Lora",
    "field": "Хирург-дерматолог",
    "source": "miguel-lora"
   },
   {
    "name": "Polibio Batista",
    "field": "Хирург-дерматолог",
    "source": "polibio-batista"
   },
   {
    "name": "Solange Reynoso",
    "field": "Дерматолог",
    "source": "solange-reynoso"
   },
   {
    "name": "Sonia Read",
    "field": "Дерматолог",
    "source": "sonia-read"
   },
   {
    "name": "Victoria Michelen",
    "field": "Аллерголог",
    "source": "victoria-michelen"
   },
   {
    "name": "Alina Hernández",
    "field": "Дерматолог",
    "source": "alina-hernandez"
   },
   {
    "name": "Edward Guzmán",
    "field": "",
    "source": "edward-guzman"
   },
   {
    "name": "Denis Martínez",
    "field": "Дерматолог",
    "source": "denis-martinez"
   },
   {
    "name": "Alexandro Bonifaz",
    "field": "",
    "source": "alexandro-bonifaz"
   },
   {
    "name": "Fátima Núñez",
    "field": "Дерматолог",
    "source": "fatima-nunez"
   },
   {
    "name": "Fátima Agüero",
    "field": "Дерматолог",
    "source": "fatima-agueero"
   },
   {
    "name": "Yeycy Donastorg",
    "field": "Дерматолог",
    "source": "yeycy-donastorg"
   },
   {
    "name": "Priscilla De Los Santos",
    "field": "Дерматолог",
    "source": "priscilla-de-los-santos"
   },
   {
    "name": "Roberto Arenas",
    "field": "",
    "source": "roberto-arenas"
   },
   {
    "name": "Marcello Menta Simonsen Nico",
    "field": "Дерматолог",
    "source": "marcello-menta-simonsen-nico"
   },
   {
    "name": "Lidia González",
    "field": "Дерматолог",
    "source": "lidia-gonzalez-24074"
   },
   {
    "name": "Jose Luiz López Estebaranz",
    "field": "Дерматолог",
    "source": "jose-luiz-lopez-estebaranz"
   },
   {
    "name": "Mariel Isa",
    "field": "Дерматолог",
    "source": "mariel-isa"
   },
   {
    "name": "Omar Lupi",
    "field": "",
    "source": "omar-lupi"
   },
   {
    "name": "Milda Moreta",
    "field": "Дерматолог",
    "source": "milda-moreta"
   },
   {
    "name": "Mariel Almeida",
    "field": "Дерматолог",
    "source": "mariel-almeida"
   },
   {
    "name": "Martha Miniño",
    "field": "Хирург-дерматолог",
    "source": "martha-minino"
   },
   {
    "name": "Jose Antonio Sánchez Jr",
    "field": "",
    "source": "jose-antonio-sanchez-jr"
   },
   {
    "name": "Severo Mercedes Acosta",
    "field": "Пластический хирург",
    "source": "severo-mercedes-acosta-24089"
   },
   {
    "name": "Cristina Santana",
    "field": "",
    "source": "cristina-santana"
   },
   {
    "name": "Cristina Adrián",
    "field": "",
    "source": "cristina-adrian"
   },
   {
    "name": "Daysi Blanco",
    "field": "Педиатр",
    "source": "daysi-blanco"
   },
   {
    "name": "Daisy Blanco",
    "field": "Педиатр",
    "source": "daisy-blanco"
   },
   {
    "name": "Delza Canto",
    "field": "",
    "source": "delza-canto-24035"
   },
   {
    "name": "Manuel Cochón",
    "field": "Хирург-дерматолог",
    "source": "manuel-cochon"
   },
   {
    "name": "Vanessa Massiel Taveras Ruffén",
    "field": "Дерматолог",
    "source": "vanessa-massiel-taveras-ruffen"
   },
   {
    "name": "Laura Sánchez",
    "field": "Хирург-дерматолог",
    "source": "laura-sanchez-24073"
   },
   {
    "name": "Laura Cecilia Báez Pérez",
    "field": "Хирург-дерматолог",
    "source": "laura-cecilia-baez-perez"
   },
   {
    "name": "Jenny Jacqueline Torres Espinal",
    "field": "Дерматолог",
    "source": "jenny-jacqueline-torres-espinal"
   },
   {
    "name": "Frank Molina Tavarez",
    "field": "",
    "source": "frank-molina-tavarez"
   },
   {
    "name": "Celeste Marte",
    "field": "Дерматолог",
    "source": "celeste-marte"
   },
   {
    "name": "Lina Pichardo Di",
    "field": "",
    "source": "lina-pichardo-di"
   },
   {
    "name": "Carmen Y. Taveras",
    "field": "",
    "source": "carmen-y-taveras"
   },
   {
    "name": "Luz Almánzar",
    "field": "",
    "source": "luz-almanzar"
   },
   {
    "name": "Marisa Vólquez",
    "field": "Семейный врач",
    "source": "marisa-volquez-24079"
   },
   {
    "name": "Rafael Isa Isa",
    "field": "Дерматолог",
    "source": "rafael-isa-isa"
   },
   {
    "name": "Jeyce Reynoso",
    "field": "Патолог",
    "source": "jeyce-reynoso-24040"
   },
   {
    "name": "Fernanda Nanita de Estévez",
    "field": "",
    "source": "fernanda-nanita-de-estevez"
   },
   {
    "name": "Mikaela Selman",
    "field": "Дерматолог",
    "source": "mikaela-selman"
   },
   {
    "name": "Juan Félix Fuentes Cruz",
    "field": "Врач анестезиолог-реаниматолог",
    "source": "juan-felix-fuentes-cruz"
   },
   {
    "name": "Ynca Nina",
    "field": "Дерматовенеролог",
    "source": "ynca-nina"
   },
   {
    "name": "Emma Guzmán",
    "field": "Дерматовенеролог",
    "source": "emma-guzman"
   },
   {
    "name": "Fredis Reyes",
    "field": "Дерматовенеролог",
    "source": "fredis-reyes"
   },
   {
    "name": "Pedro Sing",
    "field": "Гематолог",
    "source": "pedro-sing"
   },
   {
    "name": "Betssy Hazoury",
    "field": "Хирург-дерматолог",
    "source": "betssy-hazoury"
   },
   {
    "name": "Luisa González de Bogaert",
    "field": "Хирург-дерматолог",
    "source": "luisa-gonzalez-de-bogaert"
   },
   {
    "name": "Víctor Pou Soares",
    "field": "Пластический хирург",
    "source": "victor-pou-soares"
   }
  ]
 },
 {
  "country": "Доминиканская Республика",
  "code": "do",
  "city": "Санто-Доминго",
  "name": "Clínica Corazones Unidos",
  "source": "clinic-corazones-unidos",
  "doctors": [
   {
    "name": "SÓCRATES MONTAS",
    "field": "Семейный врач",
    "source": "socrates-montas"
   },
   {
    "name": "OMAR ALBERTO SANCHEZ CASTILLO",
    "field": "Кардиолог",
    "source": "omar-alberto-sanchez-castillo"
   },
   {
    "name": "VICTOR IVÁN CUELLO GONZÁLEZ",
    "field": "Кардиолог",
    "source": "victor-ivan-cuello-gonzalez"
   },
   {
    "name": "LEONEL A. LEMBERT MORALES",
    "field": "Семейный врач",
    "source": "leonel-a-lembert-morales"
   },
   {
    "name": "JOSE PLACIDO MONTERO",
    "field": "Гастроэнтеролог",
    "source": "jose-placido-montero"
   },
   {
    "name": "ERWIN GARCIA ALTERIO",
    "field": "Врач по медицинской профилактике",
    "source": "erwin-garcia-alterio"
   },
   {
    "name": "Dr. ELAINE GARRIDO",
    "field": "Детский кардиолог",
    "source": "dr-elaine-garrido"
   },
   {
    "name": "Dr. ONEYDA RAMÍREZ",
    "field": "Кардиолог",
    "source": "dr-oneyda-ramirez"
   },
   {
    "name": "LUIS NEY NOVAS",
    "field": "Кардиолог",
    "source": "luis-ney-novas"
   },
   {
    "name": "LUIS RAFAEL CUELLO GONZALEZ",
    "field": "",
    "source": "luis-rafael-cuello-gonzalez"
   },
   {
    "name": "Luis Cuello Mainardi",
    "field": "Кардиолог",
    "source": "luis-cuello-mainardi-24503"
   }
  ]
 },
 {
  "country": "Доминиканская Республика",
  "code": "do",
  "city": "Сантьяго-де-лос-Кабальерос",
  "name": "Preventis",
  "source": "preventis-preventis",
  "doctors": [
   {
    "name": "Raquel Peniche",
    "field": "Эндокринолог",
    "source": "raquel-peniche"
   },
   {
    "name": "Cristina Castellanos",
    "field": "",
    "source": "cristina-castellanos"
   },
   {
    "name": "Socorro Gómez",
    "field": "",
    "source": "socorro-gomez"
   },
   {
    "name": "Lissette Martinez",
    "field": "Семейный врач",
    "source": "lissette-martinez"
   },
   {
    "name": "Junior Cabrera",
    "field": "Диетолог",
    "source": "junior-cabrera"
   },
   {
    "name": "José Polanco",
    "field": "Семейный врач",
    "source": "jose-polanco"
   },
   {
    "name": "Patricia Cruceta",
    "field": "Семейный врач",
    "source": "patricia-cruceta"
   },
   {
    "name": "Carmen Rosa De Los Santos",
    "field": "Диетолог",
    "source": "carmen-rosa-de-los-santos"
   },
   {
    "name": "Aneury Gomez",
    "field": "Диетолог",
    "source": "aneury-gomez"
   },
   {
    "name": "Heydi Rodríguez",
    "field": "Диетолог",
    "source": "heydi-rodriguez"
   },
   {
    "name": "Fatima Franco",
    "field": "Диетолог",
    "source": "fatima-franco"
   },
   {
    "name": "Denny María Grullón",
    "field": "Диетолог",
    "source": "denny-maria-grullon"
   },
   {
    "name": "Carolin Torres",
    "field": "Семейный врач",
    "source": "carolin-torres"
   },
   {
    "name": "Perla Severino Diaz",
    "field": "Семейный врач",
    "source": "perla-severino-diaz"
   },
   {
    "name": "Ramón Reyes",
    "field": "Семейный врач",
    "source": "ramon-reyes"
   },
   {
    "name": "Raysa Esperanza Cruz Espaillat",
    "field": "Семейный врач",
    "source": "raysa-esperanza-cruz-espaillat"
   },
   {
    "name": "Guillermina Reyes",
    "field": "Семейный врач",
    "source": "guillermina-reyes"
   },
   {
    "name": "Jennifer Perez Aguilera",
    "field": "Семейный врач",
    "source": "jennifer-perez-aguilera"
   },
   {
    "name": "Marcos Aureli Sarita Pichardo",
    "field": "Семейный врач",
    "source": "marcos-aureli-sarita-pichardo"
   },
   {
    "name": "Maria Pou",
    "field": "Семейный врач",
    "source": "maria-pou"
   },
   {
    "name": "Paulette Sibilia",
    "field": "Врач по медицинской профилактике",
    "source": "paulette-sibilia"
   },
   {
    "name": "Wendy Arias",
    "field": "Семейный врач",
    "source": "wendy-arias"
   },
   {
    "name": "Mirtha Peralta",
    "field": "Акушер-гинеколог",
    "source": "mirtha-peralta"
   },
   {
    "name": "Ramona García",
    "field": "",
    "source": "ramona-garcia"
   },
   {
    "name": "Meliza Minaya",
    "field": "",
    "source": "meliza-minaya"
   },
   {
    "name": "Yanilsa Gomez",
    "field": "Семейный врач",
    "source": "yanilsa-gomez"
   },
   {
    "name": "Edili Garcia",
    "field": "Семейный врач",
    "source": "edili-garcia"
   },
   {
    "name": "Vivian Cedaño",
    "field": "Семейный врач",
    "source": "vivian-cedano"
   },
   {
    "name": "Mildred Cabrera",
    "field": "Диетолог",
    "source": "mildred-cabrera"
   },
   {
    "name": "Milca Laluz",
    "field": "Семейный врач",
    "source": "milca-laluz"
   },
   {
    "name": "Ignacia Sánchez",
    "field": "Семейный врач",
    "source": "ignacia-sanchez"
   },
   {
    "name": "Yasmin Almanzar",
    "field": "Семейный врач",
    "source": "yasmin-almanzar"
   }
  ]
 },
 {
  "country": "Доминиканская Республика",
  "code": "do",
  "city": "Сальвалеон-де-Игуэй",
  "name": "Clínica Dr. Virgilio Cedano",
  "source": "clinic-dr-virgilio-cedano",
  "doctors": [
   {
    "name": "George Alberto Payano Morin",
    "field": "Эндокринолог",
    "source": "george-alberto-payano-morin"
   },
   {
    "name": "Carlos Miguel Sánchez Saviñón",
    "field": "Ортопед",
    "source": "carlos-miguel-sanchez-savinon"
   },
   {
    "name": "Fátima Guerrero",
    "field": "Гастроэнтеролог",
    "source": "fatima-guerrero"
   },
   {
    "name": "Edaline Lavender",
    "field": "",
    "source": "edaline-lavender"
   },
   {
    "name": "Ashley Fletcher",
    "field": "",
    "source": "ashley-fletcher"
   },
   {
    "name": "Emilia Elizabeth Charles Calderón",
    "field": "Анестезиолог",
    "source": "emilia-elizabeth-charles-calderon"
   },
   {
    "name": "Evelyn Addyn Rijo Rijo",
    "field": "Педиатр",
    "source": "evelyn-addyn-rijo-rijo"
   },
   {
    "name": "Joan Manuel Santana De la Cruz",
    "field": "Врач внутренней медицины и интенсивной терапии",
    "source": "joan-manuel-santana-de-la-cruz"
   },
   {
    "name": "Anthony Arias Bravo",
    "field": "Акушер-гинеколог",
    "source": "anthony-arias-bravo"
   },
   {
    "name": "Daysi Francisca De Oleo Richardson",
    "field": "Педиатр",
    "source": "daysi-francisca-de-oleo-richardson"
   },
   {
    "name": "Mercedes A. Felix Valera",
    "field": "Акушер-гинеколог",
    "source": "mercedes-a-felix-valera"
   },
   {
    "name": "Jorge Luis Pérez Olivero",
    "field": "Оториноларинголог",
    "source": "jorge-luis-perez-olivero"
   },
   {
    "name": "Rodney Stratton",
    "field": "Гастроэнтеролог",
    "source": "rodney-stratton"
   },
   {
    "name": "George F. Cedeño Mora",
    "field": "Специалист общей хирургии",
    "source": "george-f-cedeno-mora"
   },
   {
    "name": "Virgilio Cedano",
    "field": "Специалист общей хирургии",
    "source": "virgilio-cedano"
   },
   {
    "name": "Erika Paola Castillo Matos",
    "field": "Офтальмолог",
    "source": "erika-paola-castillo-matos"
   }
  ]
 },
 {
  "country": "Доминиканская Республика",
  "code": "do",
  "city": "Санто-Доминго",
  "name": "Odontologique",
  "source": "odontologique",
  "doctors": [
   {
    "name": "Isaury Castillo",
    "field": "Детский стоматолог",
    "source": "isaury-castillo"
   },
   {
    "name": "Raúl Del Toro",
    "field": "Ортодонт",
    "source": "raul-del-toro"
   },
   {
    "name": "Pamela Montero",
    "field": "Стоматолог",
    "source": "pamela-montero"
   },
   {
    "name": "Indira Toribio",
    "field": "Челюстно-лицевой хирург",
    "source": "indira-toribio"
   },
   {
    "name": "Erick Mota",
    "field": "Имплантолог",
    "source": "erick-mota"
   },
   {
    "name": "Tejada Miquí",
    "field": "Пародонтолог",
    "source": "tejada-miqui"
   },
   {
    "name": "Víctor Peña",
    "field": "Челюстно-лицевой хирург",
    "source": "victor-pena"
   },
   {
    "name": "Cristian Hernández",
    "field": "Специалист по оральной реабилитации",
    "source": "cristian-hernandez-23319"
   },
   {
    "name": "Eileen Rodríguez",
    "field": "Ортодонт",
    "source": "eileen-rodriguez"
   },
   {
    "name": "Manuel Sanabia",
    "field": "Врач эстетической медицины",
    "source": "manuel-sanabia"
   },
   {
    "name": "Harold Jeffers",
    "field": "Ортодонт",
    "source": "harold-jeffers"
   },
   {
    "name": "Marcelle Morales",
    "field": "Протезист",
    "source": "marcelle-morales"
   },
   {
    "name": "Yamil Asjana",
    "field": "Стоматолог",
    "source": "yamil-asjana"
   },
   {
    "name": "Karina Quiñones",
    "field": "Протезист",
    "source": "karina-quinones"
   },
   {
    "name": "Alicia Navarro",
    "field": "Стоматолог",
    "source": "alicia-navarro"
   },
   {
    "name": "Laura García",
    "field": "Ортодонт",
    "source": "laura-garcia"
   },
   {
    "name": "Ana Jiménez",
    "field": "Эндодонтист",
    "source": "ana-jimenez"
   },
   {
    "name": "Estefanía Sanabia",
    "field": "Эндодонтист",
    "source": "estefania-sanabia"
   }
  ]
 },
 {
  "country": "Панама",
  "code": "pa",
  "city": "Панама",
  "name": "DHI Panamá — Hair Restoration Clinic",
  "source": "dhi-panama-dhi-hair-restoration-clinic",
  "doctors": [
   {
    "name": "Juan Vlieg",
    "field": "Специалист по пересадке волос",
    "source": "juan-vlieg"
   }
  ],
  "services": [
   "Пересадка бороды",
   "Пересадка волос методом DHI"
  ]
 },
 {
  "country": "Панама",
  "code": "pa",
  "city": "Панама",
  "name": "Panamá Sonríe — Dental Clinic",
  "source": "panama-sonrie-dental-clinic",
  "doctors": [
   {
    "name": "Juan Cisneros",
    "field": "Стоматолог",
    "source": "juan-cisneros"
   }
  ],
  "services": [
   "Установка импланта с коронкой",
   "Одноэтапная имплантация зубов All-on-4"
  ]
 },
 {
  "country": "Эквадор",
  "code": "ec",
  "city": "Кито",
  "name": "OdontoCenter clinic Dental",
  "source": "odontocenter-clinic-dental",
  "doctors": [
   {
    "name": "Dr. Jimmy Tintín",
    "field": "Ортодонт",
    "source": "dr-jimmy-tintin"
   }
  ]
 },
 {
  "country": "Эквадор",
  "code": "ec",
  "city": "Кито",
  "name": "Стоматологическая клиника Dentalis (Atelier)",
  "source": "dentalis",
  "doctors": [
   {
    "name": "Фаусто Абдо",
    "field": "Стоматолог",
    "source": "fausto-abdo"
   }
  ],
  "services": [
   "Имплантация зубов по технологии All-on-4 (\"все на четырех\")",
   "Удаление зуба"
  ]
 },
 {
  "country": "Эквадор",
  "code": "ec",
  "city": "Кито",
  "name": "Ortodoncia & Implantes clinic de Especialistas",
  "source": "ortodoncia-implantes-clinic-de-especialistas",
  "doctors": [
   {
    "name": "Juan Pablo del Valle",
    "field": "Стоматолог",
    "source": "juan-pablo-del-valle"
   }
  ],
  "services": [
   "Эстетическая композитная пломба",
   "Установка импланта с коронкой"
  ]
 },
 {
  "country": "Сальвадор",
  "code": "sv",
  "city": "El Salvador",
  "name": "clinic Endodontics",
  "source": "clinic-endodontics",
  "doctors": [
   {
    "name": "Stefany Colato",
    "field": "Эндодонтист",
    "source": "stefany-colato"
   }
  ]
 },
 {
  "country": "Аргентина",
  "code": "ar",
  "city": "Буэнос-Айрес",
  "localCity": "Buenos Aires",
  "name": "Hospital Italiano de Buenos Aires",
  "url": "https://www.hospitalitaliano.org.ar/hiba/sitio/obstetricia",
  "departments": [
   "Ведение беременности",
   "Роды",
   "Кардиология"
  ],
  "doctors": [
   {
    "name": "César Meller",
    "field": "Акушер",
    "url": "https://www.hospitalitaliano.org.ar/hiba/es/news/estamos-para-ayudarte"
   },
   {
    "name": "Lucía Vázquez",
    "field": "Акушер",
    "url": "https://www.hospitalitaliano.org.ar/hiba/es/news/estamos-para-ayudarte"
   },
   {
    "name": "Rodolfo Pizarro",
    "field": "Кардиолог",
    "url": "https://www.hospitalitaliano.org.ar/hiba/es/node/3996"
   }
  ]
 },
 {
  "country": "Аргентина",
  "code": "ar",
  "city": "Буэнос-Айрес",
  "localCity": "Buenos Aires",
  "name": "Hospital Alemán",
  "url": "https://www.hospitalaleman.org.ar/nuestro-hospital/servicios-medicos/pediatria/",
  "departments": [
   "Педиатрия",
   "Детская кардиология",
   "Детская хирургия"
  ],
  "doctors": [
   {
    "name": "Diego Alfredo Painceira",
    "field": "Педиатр",
    "url": "https://www.hospitalaleman.org.ar/nuestro-hospital/servicios-medicos/pediatria/"
   },
   {
    "name": "Esteban Sebastian Gallino",
    "field": "Детский хирург",
    "url": "https://www.hospitalaleman.org.ar/nuestro-hospital/servicios-medicos/cirugia-pediatrica/"
   }
  ]
 },
 {
  "country": "Аргентина",
  "code": "ar",
  "city": "Буэнос-Айрес",
  "localCity": "Buenos Aires",
  "name": "Fundación Favaloro",
  "url": "https://www.fundacionfavaloro.org/cardiologia-clinica/",
  "departments": [
   "Кардиология",
   "Диагностика сердца",
   "Кардиология при беременности"
  ],
  "doctors": [
   {
    "name": "Adrián Lescano",
    "field": "Кардиолог",
    "url": "https://www.fundacionfavaloro.org/cardiologia-clinica/"
   }
  ]
 },
 {
  "country": "Аргентина",
  "code": "ar",
  "city": "Кордова",
  "localCity": "Córdoba",
  "name": "Sanatorio Allende",
  "url": "https://www.sanatorioallende.com/especialidades/obstetricia/",
  "departments": [
   "Ведение беременности",
   "Роды",
   "Послеродовое наблюдение"
  ],
  "doctors": [
   {
    "name": "Victoria Medina",
    "field": "Акушер",
    "url": "https://www.sanatorioallende.com/especialidades/obstetricia/"
   },
   {
    "name": "Nadia Kusaky",
    "field": "Акушер",
    "url": "https://www.sanatorioallende.com/especialidades/obstetricia/"
   }
  ]
 },
 {
  "country": "Аргентина",
  "code": "ar",
  "city": "Годой-Крус (Мендоса)",
  "localCity": "Godoy Cruz Mendoza",
  "name": "Hospital Español de Mendoza",
  "url": "https://hespanol.com.ar/info-pacientes",
  "departments": [
   "Роды",
   "Гастроэнтерология",
   "Хирургия"
  ],
  "doctors": [
   {
    "name": "Diego Cutropia",
    "field": "Хирург",
    "url": "https://hespanol.com.ar/novedades/el-hospital-espanol-de-mendoza-presenta-su-unidad-de-pancreas"
   },
   {
    "name": "Carolina Duto",
    "field": "Гастроэнтеролог",
    "url": "https://hespanol.com.ar/novedades/el-hospital-espanol-de-mendoza-presenta-su-unidad-de-pancreas"
   },
   {
    "name": "Guillermo Camus",
    "field": "Гастроэнтеролог",
    "url": "https://hespanol.com.ar/novedades/el-hospital-espanol-de-mendoza-presenta-su-unidad-de-pancreas"
   }
  ]
 },
 {
  "country": "Чили",
  "code": "cl",
  "city": "Сантьяго",
  "localCity": "Santiago",
  "name": "Clínica Alemana de Santiago",
  "url": "https://www.clinicaalemana.cl/especialidades/maternidad-y-familia/equipo-medico",
  "departments": [
   "Акушерство и гинекология",
   "Роды",
   "Репродуктивная медицина"
  ],
  "doctors": [
   {
    "name": "Marcela Andrea López Pizarro",
    "field": "Акушер-гинеколог",
    "url": "https://www.clinicaalemana.cl/profesionales/?idAreaMedica=204&searchType=especialidad"
   },
   {
    "name": "María Francisca Bocaz Escobedo",
    "field": "Акушер-гинеколог",
    "url": "https://www.clinicaalemana.cl/profesionales/?idAreaMedica=204&searchType=especialidad"
   }
  ]
 },
 {
  "country": "Чили",
  "code": "cl",
  "city": "Сантьяго",
  "localCity": "Santiago",
  "name": "Clínica Universidad de los Andes",
  "url": "https://www.clinicauandes.cl/medicos-y-especialidades/especialidades",
  "departments": [
   "Акушерство и гинекология",
   "Кардиология",
   "Педиатрия"
  ],
  "doctors": [
   {
    "name": "Enrique Oyarzún Ebensperger",
    "field": "Акушер-гинеколог",
    "url": "https://www.clinicauandes.cl/profesionales/perfil/dr-enrique-oyarzun-ebensperger"
   },
   {
    "name": "María Lorena Jofré Sainte-Marie",
    "field": "Кардиолог",
    "url": "https://www.clinicauandes.cl/profesionales/perfil/dra-maria-lorena-jofre-sainte-marie"
   }
  ]
 },
 {
  "country": "Чили",
  "code": "cl",
  "city": "Винья-дель-Мар",
  "localCity": "Viña del Mar",
  "name": "Clínica Ciudad del Mar",
  "url": "https://www.ccdm.cl/especialidades",
  "departments": [
   "Педиатрия",
   "Кардиология",
   "Травматология"
  ],
  "doctors": [
   {
    "name": "Alexa Puchi Silva",
    "field": "Педиатр",
    "url": "https://www.ccdm.cl/medicos/alexa-puchi-silva"
   },
   {
    "name": "María Arantzazu Perurena Smitmans",
    "field": "Кардиолог",
    "url": "https://www.ccdm.cl/medicos/maria-arantzazu-perurena-smitmans"
   }
  ]
 },
 {
  "country": "Чили",
  "code": "cl",
  "city": "Талькауано",
  "localCity": "Talcahuano",
  "name": "Clínica Biobío",
  "url": "https://www.clinicabiobio.cl/especialidades",
  "departments": [
   "Травматология",
   "Кардиология",
   "Педиатрия"
  ],
  "doctors": [
   {
    "name": "Joaquín Pinochet Briones",
    "field": "Травматолог-ортопед",
    "url": "https://www.clinicabiobio.cl/medicos/joaquin-pinochet-briones"
   },
   {
    "name": "Pablo Salazar Sáez",
    "field": "Кардиолог",
    "url": "https://www.clinicabiobio.cl/medicos/pablo-salazar-saez"
   }
  ]
 },
 {
  "country": "Чили",
  "code": "cl",
  "city": "Пуэрто-Монт",
  "localCity": "Puerto Montt",
  "name": "Clínica Puerto Montt Achs Salud",
  "url": "https://clinicapuertomontt.cl/medicos/",
  "departments": [
   "Кардиология",
   "Дерматология",
   "Неврология"
  ],
  "doctors": [
   {
    "name": "Pedro López Gallardo",
    "field": "Кардиолог",
    "url": "https://clinicapuertomontt.cl/cardiologia/"
   },
   {
    "name": "Ricardo Muñoz González",
    "field": "Кардиолог",
    "url": "https://clinicapuertomontt.cl/cardiologia/"
   },
   {
    "name": "Tabata Montero Gutiérrez",
    "field": "Дерматолог",
    "url": "https://clinicapuertomontt.cl/dermatologia/"
   }
  ]
 }
];
