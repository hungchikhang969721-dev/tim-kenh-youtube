/* Số liệu đọc từ ảnh chụp trang Videos (12/2026): [tuổi video (ngày, ước lượng), phút, view nghìn, tiêu đề] */
const P=s=>s.trim().split('\n').map(l=>{const[d,m,w,...t]=l.split('~');return{days:+d,min:+m,views:+w*1000,title:t.join('~')}});
module.exports={
Yarnhub:{subs:3520000,key:'lịch sử',lang:'en',v:P(`
14~17~11000~When 37 Nazi Jets fought 1000 B-17s
30~16.7~10000~When Tigers and Joseph Stalin Clashed
40~19.7~24000~When the US Hit Tokyo After Pearl Harbor
60~5.7~237~Upcoming Yarnhub Games
65~59.6~1700~Fighter Pilots React to Yarnhub
75~19~13000~When Ha-Go Tanks Ambushed M3 Stuarts`)},
vicesat:{subs:4200000,key:'độ xe',lang:'es',v:P(`
8~23.4~1800~Compre un Porsche 911 (Despues de Probar Todos)
30~17.3~2500~Construi un Bunker Subterraneo para Jugar | Mi Setup Casero
40~17~3500~Camperizar una Furgoneta con Poco Dinero | Conversion Camper
60~16.6~2500~Como Comprar un Coche Desde 100€ | Rescatar una Ambulancia Abandonada
75~14.9~1500~Mismo Coche por 10 veces Menos? | Lotus Elise vs Toyota MR2 Spider
90~12.8~1900~Como Hacer Un Tren Casero (Con un Formula 1)
120~18.8~1600~TRUCOS | Restaurar un Coche con Poco Dinero (Kei Truck)
130~18.6~2400~Modernizando Un Coche Antiguo (Pick-Up)
150~11.1~1500~Mi Coleccion de Coches Restaurados | Actualizacion del Garaje
160~10.8~1400~Abandone Mi Coche 4 Años y lo Arregle con Poco Dinero
180~11.6~785~Patinete Electrico +100km Barato | Ninebot MAX G3
210~14.2~910~McLaren 765lt | El Mejor Superdeportivo
240~12.6~1800~Compro la Camioneta mas Barata de Japon (Kei Truck)
270~34.8~779~Los mejores Sitios de SHANGHAI | La Ciudad Mas Rica de CHINA
280~11~956~El Mejor Patinete Electrico Casero (100 Km/h)
300~13.5~788~COCHE CASERO || Como Hacer el Coche de un Videojuego Desde 0
310~12.8~668~Hot Rod Moderno | El Coche Mas Raro de los 90 | Plymouth Prowler
335~17.3~1900~Como Comprar un Coche por 600€ (Y Arreglarlo en 48h) | Voy a una subasta y Gano Esto
380~17.8~1100~Superdeportivo BARATO vs CARO | Corvette C8 vs Ferrari F8 Tributo
400~10.6~865~Delorean | El Coche del Futuro de 1980 ¿Merece la Pena Hoy?
420~23.8~1800~Citroen de 1934 + Toyota Supra 2JZ Swap [+800% CV]`)},
WellDoneTips:{subs:924000,key:'chế tạo',lang:'en',v:P(`
5~13.3~126~I Tow, I Don't Carry Anymore!
30~9.1~460~Hoverboards Are Useless... Until You Do This!
40~8.07~13~Why I Built My Own Metal Roller Bender?
60~10.2~206~I Built a Bike With Invisible Wheels!
90~10.1~1400~I Replaced My Bike Spokes With Trampoline Springs!
120~10.7~6.7~I Tested Temu Dust Cyclones - and Kept ONE!
125~29.4~437~I Was Lazy, So I Built These To Work For Me!
150~14.7~933~I Actually Reinvented a Wheel for My Fat Bike!
210~14.9~1200~This 1,000W Flashlight Will Literally Melt Itself (Without This)!
240~8.03~77~I Turned a 9V Battery Into a Rechargeable Lithium Power Cell!
270~8.07~379~This Repair Should NOT Exist... But It Works!
275~9.5~32~Electric Kart Gets Upgraded | Now It Actually Works
335~10.1~459~A Perfect Battery Doesn't Exist... Or Does It?
380~8.03~245~Fixing Locked Makita 18V Batteries!
390~11.2~297~I Solved the Biggest Makita 18V Battery Problem!
400~14.2~457~I Built a Chainless Bike - Is This the Future?
420~9.5~170~How I Fixed My Messy Wires in Minutes!
430~4~17~Protect Your Battery - ANT BMS Install & Setup Guide
450~11.9~787~DIY Onewheel from Hoverboard
480~8.1~254~This Tubeless Wheel Has 2 Motors Inside
500~12.7~134~I Build a 200A Battery in Army Metal Box!
520~11.8~45~Cabinets are expensive. Do this instead!
740~17.5~1100~How to Cut Square & Round Glass Bottle
760~14.3~399~I Built a DNA LED Light and It's Insane!`)},
ABISMO:{subs:97300,key:'vũ trụ',lang:'es',v:P(`
6~18.6~18~¿Vivimos Dentro de un Agujero Negro? El Misterio de las Primeras Galaxias
9~15.4~276~¿Hasta Dónde Llegaría el Mar con Cada Planeta en el Lugar de la Luna? Lo Simulamos
14~19.9~350~Cruzamos un Agujero de Gusano en una Simulación
21~12.7~1500~¿Cómo Se Verían los Planetas en el Lugar de la Luna? (Simulación)
30~8.13~4500~¿Cómo Se Vería TON 618 Desde la Tierra a Distintas Distancias? (Simulación)
33~13.3~814~La Voyager 1 Ya Está a 1 Día Luz de la Tierra (Hito Histórico)
38~19.7~89~Exoplanetas: ¿podrían ser mejores que la Tierra?
43~18~77~Materia Oscura y Energía Oscura: Una Nos Jala, la Otra Nos Aleja
48~17.5~181~¿Cuál Es la Estrella Más Grande? (Ninguna Puede Crecer Más)
60~20.1~613~¿Cuál Es el Agujero Negro Más Grande? (El Último No Tiene Foto)
65~11.6~765~¿Cómo Se Ven los Amaneceres en Otros Planetas? (En Marte Son Azules)
70~16.2~479~¿Qué Te Pasaría Si Pudieras Viajar a la Velocidad de la Luz? (El Problema Es Volver)
85~12.9~424~¿Podemos Vivir en la Luna? (Ya Están Construyendo la Base)
90~12.3~1600~¿Por Qué Es Imposible Vivir en Titán? (Aunque Parezca la Tierra)
95~8.4~406~El Universo en 3D: De una Luna de 12 km a lo MÁS GRANDE que Existe
100~9.2~263~¿De Dónde Salió el Oro de la Tierra? (No Se Hizo Aquí)
110~12.2~278~¿Qué es una estrella de neutrones? (La que no llegó a ser agujero negro)
120~12~813~¿Por qué el cielo es oscuro? (No Debería Serlo)`)},
OlvidoAbsoluto:{subs:27600,key:'bí ẩn, khảo cổ',lang:'es',v:P(`
14~34.7~13~El DEDO de 38 cm: ¿la prueba de que Egipto tuvo GIGANTES?
16~35~101~Lo que la historia oculta sobre el mapa de Michio Kushi
18~33.8~260~¿De verdad vivió gente en Chile hace 14.500 años?
21~34.6~48~Por qué esta cueva de Sudáfrica incomoda tanto a la ciencia
24~34.1~11~MISTERIOS DEL LAGO VAN — El Castillo Hundido del Reino de Ararat
28~35.1~3.8~3 hallazgos que prueban que los apócrifos no eran un invento
30~34~17~Los Gigantes Pelirrojos de la Cueva Lovelock Lo Que los Paiute Contaban en 1911
32~34.7~2.9~Enoch 108: The Final Chapter— What does it hide that the West lost?
34~35.2~284~Un pueblo amazónico convive con una bestia que la ciencia niega
36~34.6~4.4~Lo que revelan las tablillas de Nínive: Grecia no fue la primera
38~34.4~5.3~El lugar científicamente imposible que existe bajo Rumanía
40~34.4~2.5~Lo que esconde la Biblia etíope que tu Biblia nunca imprimió
42~34.1~3.8~El Libro de Enoc Hallado en una Tumba: La Palabra que Nadie Borró
44~40.2~8.6~Lo que esconde la Antártida | Es más antiguo de lo que pensabas
46~39.1~5.6~13 Lugares Reales Donde NO Puedes Entrar (Y Nadie Explica Por Qué)
48~41.4~8.3~Las 7 Habilidades Que Enoc Dice Que Fueron Removidas Del Cuerpo Humano
50~37~1.5~Arrojaron 132 Esclavos al Mar y Luego Cobraron el Seguro - El Barco Zong, 1781
52~29.3~28~Zonas cerradas del Gran Cañón: el hallazgo que nadie verificó
55~33~318~La tragedia real que se convirtió en cuento infantil
60~34.8~5~El ovni que Australia negó durante 44 años | Westall (1966)
63~37~470~Lo grabaron en el Kailash en 1999 y nadie ha vuelto a verlo
66~38.3~290~¿Qué camina realmente por la selva de Sumatra?
69~30.3~5.7~Los pilotos vieron algo bajo el lago Iliamna — y medía 9 metros
72~34.9~3.7~TERROR en Point Pleasant: la declaración REAL de cuatro testigos`)},
NikStories:{subs:9550,key:'khảo cổ, lịch sử',lang:'en',v:P(`
4~23.7~1.8~It Lay in the Earth for 770,000 Years, and People LOST It in 12 Years
8~25.8~300~Cowboys Were Looking for Cattle and Stumbled Upon a City in the CLIFF
14~20.5~2.4~He Was Brought Up From the Mine 42 Years Later, and His Bride Recognized Him Already OLD
17~24.7~2.1~Footprints Found in America of People Who Arrived BEFORE Everyone
21~57.8~3.8~Scientists Studied This Man for 40 Years, but He Turned Out to Be a FAKE
24~27.3~1500~This Man Lay in Salt for 1700 Years and Still Looks ALIVE
30~19~797~117 Englishmen Vanished, And 100 Years Later Native Americans Were Found With GRAY Eyes
33~19~402~He Hid in the Forest for 40 Years, Then Became a Living Museum EXHIBIT
36~23.9~122~In England They Unearthed the Ship of a King Who VANISHED From His Own Grave
39~34.7~1600~150,000 Years Ago He Fell Into a Cave, and They Still Can't GET HIM OUT
42~18~58~In Germany They Found a Woman Who Was Believed to Be a SEER 9,000 Years Ago
45~22.3~5.3~Helen Was Only a PRETEXT to Start the Trojan War
54~19.3~475~They READ This Burned Book Without Opening It`)},
Robertico:{subs:179000,key:'thám hiểm',lang:'es',v:P(`
11~23.2~313~¡Encontramos Un Celular En La Cueva Del CARTEL… Y Ahora Nos Amenazan!
14~34.4~334~¡Noche 2 En La Cueva Del CARTEL… ¿Los Sacamos De Aquí?
21~33~632~¡Pasamos La Noche En La Cueva Del CARTEL… Y Nos Encontraron!
30~22.2~625~¡Lo Encontramos Dentro de la Cueva del CARTEL… Y Estaba Armado!
35~24~772~¡Encontramos Una Niña En La CABAÑA DEL TERROR… La Vandalizaron!
42~29.6~341~Lo Encontramos En El Desierto… ¿Pero Quién Era?
50~19.4~151~Su Madre Nos Pidió Ayuda… Estamos Buscando A Su Hijo Desaparecido
60~18.1~349~Regresamos al Desierto… Le Dimos el Último Adiós
66~39.8~838~La Encontramos en el Desierto… ¿Quién Haría Esto con un Bebé?
72~28.9~275~Llevé a un Niño al Desierto Fronterizo… Y Esto Pasó
78~23.7~560~Encontramos A Su Papá En El Desierto… Pero Era Tarde
90~19.4~286~Tiene Cáncer… Su Vida Está En Peligro
96~25.6~1400~Lo Encontramos en el Desierto… Y Apuntó Su Arma
105~13.6~371~La Encontramos Enterrada en el Desierto… ¿Quién Era?
120~30.3~1000~Lo Encontramos Enterrado en el Desierto… ¿Quién Hizo Esto?`)},
KenyiNakamura:{subs:4080000,key:'độ xe',lang:'es',v:P(`
4~67.1~8100~Rescatando un auto de DRIFT abandonado en JAPÓN
21~35.7~5700~Si lo arreglas te lo quedas (Jeep Wrangler)
35~47.2~11000~Modificando Autos con Piezas BARATAS vs CARAS (Honda Civic)
150~65.1~9800~Intentando cruzar el desierto en autos baratos
215~58.4~20000~Esta camioneta es mi UNICA manera de SALIR DEL DESIERTO!
305~58.7~13000~Modificamos el Auto de un Seguidor en 14 días
335~44.2~16000~Building a Honda Civic with $1500
380~33.9~5600~Nuevo Motor al BMW E46 de Need For Speed
400~49.7~16000~Building a subscriber's DREAM CAR in only 14 days! (Ford Mustang)
420~42.3~9100~Hicimos el BMW E46 de NEED FOR SPEED en 24 HORAS
440~48~7500~Le regalo la moto de sus sueños a mi amigo (Modificando Harley Davidson en 7 días)
460~50~8200~Renovando mi primer auto (BMW E36) | Kenyi Nakamura
480~18.2~2000~Modificando Subaru Impreza WRX de Rally
500~28~8600~Restaurando un BMW ABANDONADO`)},
ProfessorMomento:{subs:27900,key:'lịch sử',lang:'en',v:P(`
7~39.3~1100~Why Did the Vikings Flee America?
13~26.7~84~Malleus Maleficarum: The Book That Sent 60,000 People to the Stake
14~33.5~3100~No King Was More Inbred – And His Body Paid the Price
21~28.4~419~Horrifying Discoveries in the Devil's Bible
28~30.6~2900~Archaeologists Found 41 Vikings – and Knew at Once: Something Is Wrong Here
32~14.1~1000~Freiherr, Graf or Fürst? The Hierarchy of German Nobility
35~22.8~667~The Walled-Up Crypt: What the Templars Really Hid
38~18.4~53~Why Rome suddenly abandoned this city
41~15.8~20~Plague Doctor on Duty: What Nobody Ever Told You
44~25.4~18~1453: The Last Battle of the Roman Empire | The Sultans 2
47~17.1~40~The Worst Job of the Middle Ages
50~18.3~65~The Lost King Who Exposed 500 Years of Lies
53~21~52~The Ottomans: How a Shepherd Founded a World Empire | The Sultans 1
60~21.4~115~Seltsame Regeln aus dem Mittelalter, die ihr heute noch befolgt
64~19.9~62~Warum hat sich im Mittelalter keiner gewaschen?`)},
ManuscritoOculto:{subs:3700,key:'kinh thánh',lang:'es',v:P(`
1~24.9~1.9~Cuando Mueres, Alguien Viene a Buscarte. Tu Biblia Dice Quién
4~25.7~0.872~¿De Dónde Salieron los Demonios? El Libro de Enoc Dice Por Qué Siguen Aquí
7~25.6~29~Jesús Bajó a los Infiernos, y el Libro de Enoc Revela a Quién Fue a Ver
9~25.7~0.908~Dos Hombres de Tu Biblia Nunca Murieron, y Uno Se Convirtió en Ángel
11~24.8~28~Caín No Era Hijo de Adán, y un Texto Antiguo Revela Quién Era Su Padre
13~26.9~4.4~Las Sirenas Estaban en la Biblia, Hasta Que Alguien Las Quitó
14~24.7~31~El Libro de Enoc Revela Dónde Encerró Dios a los Ángeles Caídos, y Siguen Ahí
16~23.8~3.2~Dios Separó a Dos Monstruos, y el Libro de Enoc Revela Dónde Escondió al Segundo
18~21.6~110~Un Libro Perdido Revela Por Qué Satanás Odia a los Humanos
20~23.7~2.3~Tu Biblia Describe Criaturas Que Saldrán del Abismo, y Nombra a Su Rey
22~24.1~2.9~Los Querubines No Son Bebés con Alas, y Tu Biblia Dice Que Uno de Ellos Cayó
24~22.2~2~¿El Ángel Que Mató a 185.000 Soldados Fue el Mismo Que Visitó a María?
28~23~3.1~El Diluvio No Mató a Todos los Gigantes, y Tu Biblia Nombra al Último
30~26.3~1.2~Dios Prohíbe Hablar con los Muertos, Pero Tu Biblia Cuenta Quién Lo Hizo
32~29.8~339~Tu Biblia Describe a Leviatán, y el Libro de Enoc Revela Dónde Lo Escondió Dios
34~26.5~197~El Libro de Enoc Nombra al Ángel Que Engañó a Eva, y Su Nombre No Está en el Génesis
36~27.4~1.4~Los Gigantes Soñaron Su Propio Final, y Uno de Ellos Se Llamaba Gilgamesh
38~27.9~5.1~Tu Biblia Dice Que Hay Siete Ángeles Ante Dios, y el Libro de Enoc Dice Sus Nombres
40~26.7~4.7~Tu Biblia Nombra a Lilith Una Sola Vez, y los Rollos del Mar Muerto Revelan Qué Era
42~27.3~1.3~El Libro de Enoc divide toda la historia en diez semanas, y describe la última
44~22~31~El Libro de Enoc Culpa a un Solo Ángel de Todo el Pecado, y Su Nombre Está en Tu Biblia`)}};
