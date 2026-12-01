// Textos de la página "Raindance" (/raindance).
// Todo lo que dice la página se cambia desde aquí.

export const textos = {
  titulo: 'Raindance',
  artista: 'Dave & Tems',
  subtitulo: 'Nuestra canción',
  tocar: 'Toca para que empiece a llover',

  // Aparece cuando empieza la lluvia
  intro: 'Hay una canción que suena a nosotros. Empieza con dos personas lejos, y termina con dos personas bailando bajo la lluvia.',

  // Instrucción para ir descubriendo la canción
  pista: 'Toca la lluvia: cada gota trae un pedacito de la canción, y nos acerca un poquito más.',

  // Cuando se juntan las dos luces
  final: 'Y así, gota a gota, el océano entre Pereira y Londres se hizo pequeñito. Esta canción es nuestra.',
  botonBaile: 'Bailar contigo',

  // Después del baile
  saludoBaile: 'Raindance',
  textoBaile: 'Ahora ya no llueve agua, llueven tulipanes. Baja un poquito: te cuento qué significa la canción y tengo una pregunta para ti.',
  bajar: 'Nuestra canción',
};

// Cada gota: un tema de la canción y lo que significa para nosotros.
// "cancion" se lee en la sección de abajo; "nosotros" aparece también en la escena de la lluvia.
export const gotas: { titulo: string; cancion: string; nosotros: string }[] = [
  {
    titulo: 'De amigos a algo más',
    cancion: 'La historia empieza en un bar: dos personas que se conocen, que hablan, y que un día se dan cuenta de que ya no quieren ser solo amigos.',
    nosotros: 'Así empezamos: el 31 de mayo nos conocimos, y el 4 de agosto decidimos dejar de ser solo dos personas que hablaban todos los días.',
  },
  {
    titulo: 'Ver al otro de verdad',
    cancion: 'Dave nota la vulnerabilidad de ella, y en vez de irse, se acerca. Lo que ve no lo aleja: lo hace quedarse.',
    nosotros: 'Yo quiero ser eso para ti: el que ve tus días difíciles, tu cansancio y tus miedos, y aun así se queda. Sobre todo ahí.',
  },
  {
    titulo: 'Cambiar la historia',
    cancion: 'Él cuenta que no creció viendo muchos matrimonios que duraran, y aun así sueña con algo serio. Habla de palabras grandes como «fiancée» y «spouse».',
    nosotros: 'No importa qué historias de amor vimos antes: la nuestra la escribimos nosotros. Quiero construir contigo algo que dure, a nuestra manera.',
  },
  {
    titulo: 'Donde quiero estar',
    cancion: 'Tems responde con ternura: «You’re where I wanna be». No es un lugar en el mapa, es una persona.',
    nosotros: 'Tú eres donde quiero estar. Hoy estás en Londres y yo en Pereira, pero mi lugar favorito del mundo sigue siendo contigo.',
  },
  {
    titulo: 'Deseo y cuidado',
    cancion: 'La canción equilibra las ganas y la atracción con algo más profundo: el apoyo, el cuidado, el «I love you» dicho en voz baja.',
    nosotros: 'Te quiero con todo: con las ganas de verte y con las ganas de cuidarte. Tus sueños de medicina y los míos de música caben en el mismo abrazo.',
  },
  {
    titulo: 'Bailar bajo la lluvia',
    cancion: 'La lluvia y la danza son el lugar donde los dos se acercan: un espacio solo de ellos, donde lo demás deja de importar.',
    nosotros: 'Que llueva lo que tenga que llover: la distancia, el estrés, los días grises. Yo quiero bailar contigo debajo de todo eso.',
  },
];

export const significado = {
  titulo: 'Lo que dice la canción',
  texto: '«Raindance» es de Dave con Tems, del álbum The Boy Who Played the Harp (2025). Habla de pasar de amigos a amantes, del deseo profundo y de buscar un compromiso de verdad, aunque uno no haya crecido con ejemplos de amores que duren. Estas son las gotas que recogiste:',
  cancion: 'En la canción',
  nosotros: 'En nosotros',
};

export const escuchar = {
  titulo: 'Escúchala pensando en mí',
  texto: 'Ponte audífonos, cierra los ojos, e imagina que está lloviendo y que estoy ahí contigo.',
  spotify: 'https://open.spotify.com/search/Raindance%20Dave%20Tems',
  youtube: 'https://www.youtube.com/results?search_query=Raindance+Dave+Tems',
};

export const pregunta = {
  titulo: 'Una pregunta para ti',
  texto: 'El día que llueva en Londres y yo esté ahí contigo, ¿bailarías conmigo bajo la lluvia? Cuéntame cómo te imaginas ese momento.',
  placeholder: 'Imagínalo y escríbemelo, mi amor…',
  boton: 'Bailaría contigo',
  gracias: 'Entonces es una promesa: la próxima lluvia es nuestra. Te amo.',
};
