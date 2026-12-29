// En cada pregunta la PRIMERA respuesta es la correcta; la app las baraja.
// "s" es la curiosidad que sale después de contestar.
// "anos" decide de qué años salen las canciones de "adivina la canción".
const NIVELES=[
{n:'Calentamiento',d:'Para ir entrando en materia.',anos:[2016,2017,2018,2023],q:[
 {p:'¿De qué provincia es Dellafuente?',r:['Granada','Sevilla','Málaga','Almería'],s:'Creció en Armilla, un pueblo pegado a la capital granadina.'},
 {p:'¿Cuál es su nombre de pila?',r:['Pablo','Antonio','Manuel','Álvaro'],s:'Se llama Pablo Enoc Bayo Ruiz. Quédate con lo de Enoc, que vuelve a salir.'},
 {p:'¿Con quién canta «Guerrera»?',r:['C. Tangana','Morad','Maka','Rels B'],s:'Salió en diciembre de 2017 y es una de sus canciones más conocidas.'},
 {p:'¿De dónde viene el nombre «Dellafuente»?',r:['Del apellido de su abuela','De una fuente de su barrio','De un equipo de fútbol','De una canción de Camarón'],s:'Su abuela es una figura clave en su historia, y así lo cuenta el documental «Mil Futuros».'},
 {p:'¿Qué género se mezcla con lo urbano en buena parte de su música?',r:['El flamenco','El heavy metal','La ópera','El country'],s:'Trap, pop, flamenco y música tradicional, todo en la misma olla.'},
 {p:'¿Con qué rapero comparte «Dineros» y «Ven a Ver»?',r:['Morad','Kase.O','Duki','Ayax'],s:'Las dos salieron en 2019. Años después harían un EP entero juntos.'},
 {p:'¿En qué pueblo creció?',r:['Armilla','Motril','Baza','Loja'],s:'Rolling Stone lo llama directamente «el artista de Armilla».'}
]},
{n:'Los primeros años',d:'De YouTube a «Azulejos de Corales».',anos:[2014,2015,2016],q:[
 {p:'¿Cómo se titula su primer álbum?',r:['Azulejos de Corales','Ansia Viva','Milagro','Descanso En Poder'],s:'Es de 2015 y ya mezclaba hip hop con sonidos flamencos.'},
 {p:'¿Con qué canción empezó en YouTube en 2012?',r:['Speakin Chichos','Consentía','Bailaora','Veneno'],s:'La publicó en noviembre de 2012.'},
 {p:'¿Por qué dejó el fútbol de pequeño?',r:['Por una lesión','Por mudarse a Madrid','Por suspender','Por la música'],s:'El fútbol nunca se fue del todo: años después tendría hasta camisetas propias.'},
 {p:'¿Qué empezó a estudiar?',r:['Diseño audiovisual','Derecho','Magisterio','Enfermería'],s:'No llegó a terminar los estudios.'},
 {p:'¿Quién le acompaña en «Bendito Castigo»?',r:['Maka','Haze','Pepe','C. Tangana'],s:'Maka es uno de sus compañeros más repetidos: «La Vida Es», «Md Md», «Olvídame»...'},
 {p:'¿Con quién canta «Entre Tú y Yo»?',r:['Haze','Rvfv','Morad','Saiko'],s:'Salió en enero de 2016.'},
 {p:'¿Cuál de estas canciones es más antigua?',r:['Tuyyo','Guerrera','Nubes','Sharila'],s:'«Tuyyo» es de diciembre de 2015.'}
]},
{n:'Ansia Viva',d:'El disco de 2016, a fondo.',anos:[2016,2017],q:[
 {p:'¿En qué año salió «Ansia Viva»?',r:['2016','2014','2018','2020'],s:'Se lanzó el 13 de septiembre de 2016.'},
 {p:'¿Cuál de estas canciones está en «Ansia Viva»?',r:['Jaquetona','Nubes','Figo','3 Caras'],s:'Comparte disco con «Veneno», «Miénteme» o «Mamá».'},
 {p:'¿Quién colabora en «Te Amo Sin Límites»?',r:['Maka','Morad','Ñejo','Judeline'],s:'Sonó también en el Metropolitano, casi nueve años después.'},
 {p:'¿Qué plato aparece en el título de un tema de «Ansia Viva»?',r:['Macarrones','Paella','Croquetas','Lentejas'],s:'«Cookin Macarrones», ni más ni menos.'},
 {p:'¿Quién le acompaña en «Dame Luz»?',r:['Nano Cortés','Niña Pastori','Israel Fernández','Raimundo Amador'],s:'Es uno de los temas de «Ansia Viva».'},
 {p:'¿Qué canción de «Ansia Viva» publicó también en acústico en 2017?',r:['Veneno','Menos','Escarmiento','Dile'],s:'La versión acústica salió en junio de 2017.'},
 {p:'Completa el título de 2017: «Romea y...»',r:['Julieto','Julieta','Romeo','Montesca'],s:'Shakespeare, pero del revés.'}
]},
{n:'Buenas compañías',d:'¿Quién canta con quién?',anos:[2018,2019,2020,2021],q:[
 {p:'¿Con qué artista hizo «Tenamoras»?',r:['Mala Rodríguez','Ana Mena','Lola Indigo','Cazzu'],s:'Se publicó en julio de 2019.'},
 {p:'¿Quién canta con él «La Pared»?',r:['Ana Mena','Aitana','Lia Kali','Bad Gyal'],s:'Salió en mayo de 2020.'},
 {p:'¿Con qué grupo gallego hizo «Ya No Te Veo»?',r:['Novedades Carminha','Siniestro Total','Tanxugueiras','Triángulo de Amor Bizarro'],s:'Fue a finales de 2018.'},
 {p:'¿Qué artista argentina canta en «Cowboy»?',r:['Cazzu','Nicki Nicole','Tini','María Becerra'],s:'En el tema también está Lowlight.'},
 {p:'¿Qué clásico de Niña Pastori cantó con ella por su 25 aniversario?',r:['Ese Gitano','Cai','Válgame Dios','Tú me camelas'],s:'La versión de «Ese Gitano (25 Aniversario)» es de 2021.'},
 {p:'¿Quiénes firman «París» con él?',r:['C. Tangana y Alizzz','Morad y Beny Jr','Pepe y Vizio','Maka y Haze'],s:'Salió el 14 de febrero de 2019. Qué romántico.'},
 {p:'¿Con qué leyenda de la guitarra tocó frente a la catedral de Granada?',r:['Raimundo Amador','Paco de Lucía','Tomatito','Vicente Amigo'],s:'Fue en un concierto de Red Bull, y se ve en el documental «Mil Futuros».'}
]},
{n:'Descanso y milagros',d:'De 2020 a 2022, con otro nombre incluido.',anos:[2020,2021,2022],q:[
 {p:'¿Qué disco sacó en junio de 2020?',r:['Descanso En Poder','Milagro','Tanteo','Torii Yama'],s:'Salió el 5 de junio de 2020, en plena pandemia.'},
 {p:'¿Cómo se llama su alter ego de sonido rock andaluz?',r:['Taifa Yallah','Salomon Sessions','3NOC','Vatocholo'],s:'Debutó en enero de 2020 con «Ep.01-Causa».'},
 {p:'¿Quién canta en «Pa\' Que No Te Duermas»?',r:['Rels B','Ñejo','Maka','Morad'],s:'Está en «Descanso En Poder».'},
 {p:'¿Qué artista puertorriqueño aparece en «Palante y Patrás»?',r:['Ñejo','Tego Calderón','Arcángel','Residente'],s:'Lujazo de reguetón clásico para «Descanso En Poder».'},
 {p:'Completa el título: «León Con Uñas De...»',r:['Gel','Oro','Acero','Tigre'],s:'Es uno de los temas de «Milagro», de 2021.'},
 {p:'¿Con qué cantaor hizo «De plata y madera»?',r:['Israel Fernández','Miguel Poveda','José Mercé','Arcángel'],s:'Está en «Tanteo», de 2022.'},
 {p:'¿Con quién comparte «K alegría»?',r:['Rvfv','Saiko','Beny Jr','Rels B'],s:'Es de 2022, y Rvfv subió a cantarla al Metropolitano.'}
]},
{n:'Lágrimas y goles',d:'2023: el año en que no paró.',anos:[2023],q:[
 {p:'¿Qué disco sacó en abril de 2023?',r:['Lágrimas pa otro día','Torii Yama','Milagro','Tanteo'],s:'Salió el 27 de abril de 2023 con ocho canciones.'},
 {p:'¿Con quién hizo el EP «ZIZOU»?',r:['Morad','Maka','Beny Jr','Rvfv'],s:'Seis canciones publicadas en noviembre de 2023.'},
 {p:'¿A qué futbolista alude el título «ZIZOU»?',r:['Zinedine Zidane','Ronaldinho','Thierry Henry','Karim Benzema'],s:'Y dentro hay otra canción con nombre de galáctico: «Figo».'},
 {p:'¿Qué marca de motos da título a un tema de «ZIZOU»?',r:['KTM','Yamaha','Ducati','Vespa'],s:'Comparte EP con «Manos Rotas» y «La Brea».'},
 {p:'¿Con quién canta «MALA SUERTE»?',r:['Lola Indigo','Ana Mena','Judeline','Amore'],s:'Dos granadinos juntos: está en «GRX», el disco de Lola Indigo.'},
 {p:'¿Qué dos artistas le acompañan en «El camino»?',r:['Ralphie Choo y rusowsky','Morad y Beny Jr','Pepe y Vizio','C. Tangana y Alizzz'],s:'Ralphie Choo repite en «Carameloraro».'},
 {p:'¿Qué estilo explora «INCURSION», con Salomon Sessions?',r:['Electrónica','Salsa','Rock andaluz','Bolero'],s:'Por eso muchos títulos llevan los BPM y la tonalidad.'},
 {p:'¿Con quién canta «Supersaiyan»?',r:['Maka','Morad','Saiko','Haze'],s:'Más de ocho años después de «Bendito Castigo», seguían juntos.'}
]},
{n:'Torii Yama y el estadio',d:'2024 y 2025: a lo grande.',anos:[2024,2023,2025],q:[
 {p:'¿Quién canta con él «Romero Santo»?',r:['Judeline','Lia Kali','Amore','Lola Indigo'],s:'Fue la primera invitada en salir en el concierto del Metropolitano.'},
 {p:'¿Quién le acompaña en «Fosforito»?',r:['Lia Kali','Judeline','Ana Mena','Amore'],s:'Está en «Torii Yama», de junio de 2024.'},
 {p:'¿En qué estadio tocó dos noches en junio de 2025?',r:['Metropolitano','Camp Nou','La Cartuja','Los Cármenes'],s:'Iban a ser en el Santiago Bernabéu, pero se cambiaron de sitio.'},
 {p:'¿Qué había en el centro del campo en aquellos conciertos?',r:['Una fuente gigante','Un coche antiguo','Una noria','Una réplica de la Alhambra'],s:'Con chorros de agua al ritmo de la música y escenario de 360 grados. Muy «de la fuente».'},
 {p:'¿Con qué canción abrió el Metropolitano el 20 de junio de 2025?',r:['Bailaora','Consentía','Guerrera','Veneno'],s:'Unas 32 canciones después, cerró con «Consentía» y los móviles encendidos.'},
 {p:'¿Qué publicó junto a «Torii Yama», además del disco?',r:['Un libro de poemas','Un videojuego','Un cómic','Un perfume'],s:'«Los escritos de Torii Yama». En la presentación, los móviles se guardaban en un sobre.'},
 {p:'¿En qué se inspiró la camiseta 2018-19 del Dellafuente F.C.?',r:['Los mosaicos de la Alhambra','La nieve de Sierra Nevada','La bandera de Brasil','El traje de luces'],s:'La hicieron con Nike y LATIGO. El mosaico de esta app también va por ahí.'},
 {p:'Completa el título: «Si te lo comes, lo...»',r:['crías','pagas','cuentas','repites'],s:'Es de «Torii Yama», y volvió en 2025 en el EP «RONDO».'}
]},
{n:'BRIGADO,',d:'El presente. Solo para gente al día.',anos:[2026,2024,2025],q:[
 {p:'¿De qué palabra portuguesa viene «BRIGADO,»?',r:['Obrigado','Abrigado','Brigada','Embriagado'],s:'Obrigado significa «gracias». Y su madre es brasileña.'},
 {p:'¿Quién es 3NOC, que sale en varios temas de «BRIGADO,»?',r:['Él mismo','Su hermano','Un productor francés','Morad'],s:'Es otro de sus alter egos. Cambia el 3 por una E y tendrás su segundo nombre.'},
 {p:'¿Cuántas canciones tiene «BRIGADO,»?',r:['12','7','18','21'],s:'Salió el 19 de junio de 2026.'},
 {p:'¿Qué pintor da título a un tema de «BRIGADO,»?',r:['Caravaggio','Velázquez','Goya','Picasso'],s:'Se publicó como adelanto en mayo de 2026.'},
 {p:'¿Qué libro de la Biblia aparece en un título de «BRIGADO,»?',r:['Filipenses','Génesis','Salmos','Romanos'],s:'La canción se llama «2:3 Filipenses».'},
 {p:'¿Cuál de estos NO es uno de sus alter egos?',r:['Vatocholo','3NOC','Taifa Yallah','Salomon Sessions'],s:'Vatocholo es otro artista, con el que canta «Ni soy santo».'},
 {p:'¿Cómo llama él a su propia música?',r:['Música Folklórica Atemporal','Trap Nazarí','Flamenco del Futuro','Nuevo Cante Urbano'],s:'También es el nombre de sus conciertos de 2027.'},
 {p:'¿Dónde toca en septiembre de 2027?',r:['Movistar Arena de Madrid','Palau Sant Jordi','Estadio Metropolitano','Plaza de toros de Granada'],s:'¿Te suena de algo ese plan?'}
]}
];
