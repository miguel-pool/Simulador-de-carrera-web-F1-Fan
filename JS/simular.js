const btnSimular = document.getElementById('btn-simular');
const menuInicial = document.getElementById('menu-inicial');
const pantallaCarrera = document.getElementById('pantalla-carrera');

const equiposF1 = ["Mercedes", "Red Bull", "Ferrari", "McLaren", "Alpine", "Racing Bulls", "Aston Martin", "Williams", "Audi", "Haas", "Cadillac"];

const equiposF2 = ["Prema", "ART Grand Prix", "Carlin", "MP Motorsport", "Campos Racing", "Virtuosi Racing", "Trident", "DAMS", "Invicta Racing", "Hitech Grand Prix"];

const equiposF3 = ["Prema", "ART Grand Prix", "Carlin", "MP Motorsport", "Campos Racing", "Virtuosi Racing", "Trident", "DAMS", "Invicta Racing", "Hitech Grand Prix"];

const logoF1 = {
    "Mercedes": "./public/mercedes.svg",
    "Red Bull": "./public/redbull.svg",
    "Ferrari": "./public/ferrari.svg", 
    "McLaren": "./public/mclaren.svg",
    "Alpine": "./public/alpine.svg",
    "Racing Bulls": "./public/racingbulls.svg",
    "Aston Martin": "./public/astonmartin.svg",
    "Williams": "./public/williams.svg",
    "Audi": "./public/audi.svg",
    "Haas": "./public/haas.svg",
    "Cadillac": "./public/cadillac.svg"
}

const equipoAzar1 = equiposF1[Math.floor(Math.random() * equiposF1.length)];
const equipoAzar2 = equiposF2[Math.floor(Math.random() * equiposF2.length)];
const equipoAzar3 = equiposF3[Math.floor(Math.random() * equiposF3.length)];

// Atrapamos los botones de las ofertas
const btnOferta1 = document.getElementById('btn-oferta-1');
const btnOferta2 = document.getElementById('btn-oferta-2');
const btnOferta3 = document.getElementById('btn-oferta-3');
const btnOferta4 = document.getElementById('btn-oferta-4');

btnSimular.addEventListener('click', () => {

    if (continenteSeleccionado === "" || categoriaSeleccionada === "") {
        alert("Selecciona una categoría y un continente para simular la carrera");
    }
    else {
        // 1. Apagamos el menú inicial por completo
        menuInicial.style.display = 'none';
        
        // 2. Encendemos la pantalla de carrera
        pantallaCarrera.style.display = 'block';
        
        // Un pequeño truco para que la pantalla suba al principio automáticamente
        window.scrollTo(0, 0); 

        
        const spanEdad = document.getElementById('dato-edad');
        const spanMedia = document.getElementById('dato-media');
        const spanValor = document.getElementById('dato-valor');

        // 1. Creamos las variables con 'let'. La edad dijimos que siempre arranca en 19.
        let edadPiloto = 19; 

        // 2. La media es aleatoria, pero entera y entre 56 y 59.
        let mediaPiloto = Math.floor(Math.random() * (59 - 56 + 1)) + 56; 

        // 3. El valor puede ser aleatorio entre 1 y 5 (para simular 1 a 5 millones).
        let valorPiloto = Math.floor(Math.random() * (5 - 1 + 1)) + 1; 

        // Inyectamos los valores en el HTML
        spanEdad.textContent = edadPiloto;
        spanMedia.textContent = mediaPiloto; // Se lo pasamos directo, sin decimales
        spanValor.textContent = valorPiloto.toFixed(2) + "M"; // Le pegamos la letra 'M' para que se vea como "3M" ademas el .toFixed(2) es para que se vea con 2 decimales, aunque en este caso no los va a tener porque el valor es un número entero entre 1 y 5.
        
        // 4. LÓGICA DE OFERTAS INTELIGENTES
        let ofertasDisponibles = []; // Aquí guardaremos la lista correcta de equipos

        // Seleccionamos la lista según la categoría
        if (categoriaSeleccionada === "F1") ofertasDisponibles = [...equiposF1];
        if (categoriaSeleccionada === "F2") ofertasDisponibles = [...equiposF2];
        if (categoriaSeleccionada === "F3") ofertasDisponibles = [...equiposF3];

        // Definimos un "Equipo Actual" aleatorio para empezar la carrera
        let equipoActual = ofertasDisponibles[Math.floor(Math.random() * ofertasDisponibles.length)];
        
        // El botón 4 siempre será mantenerte en tu equipo actual
        document.getElementById('btn-oferta-4').querySelector('span').textContent = "Mantenerte en " + equipoActual;

        // Filtramos la lista para quitar el equipo en el que ya estamos (para que no nos oferte)
        let equiposParaOfertar = ofertasDisponibles.filter(equipo => equipo !== equipoActual);

        // Mezclamos la lista de equipos sobrantes al azar
        equiposParaOfertar.sort(() => Math.random() - 0.5);

        // Tomamos los 3 primeros de la lista mezclada
        let oferta1 = equiposParaOfertar[0];
        let oferta2 = equiposParaOfertar[1];
        let oferta3 = equiposParaOfertar[2];

        // Escribimos los nombres en la pantalla
        document.getElementById('texto-oferta-1').textContent = oferta1;
        document.getElementById('texto-oferta-2').textContent = oferta2;
        document.getElementById('texto-oferta-3').textContent = oferta3;
        document.getElementById('texto-oferta-4').textContent = "Mantenerte en " + equipoActual;

        if (categoriaSeleccionada === "F1") {
            document.getElementById('img-oferta-1').src = logoF1[oferta1];
            document.getElementById('img-oferta-2').src = logoF1[oferta2];
            document.getElementById('img-oferta-3').src = logoF1[oferta3];
            document.getElementById('img-oferta-4').src = logoF1[equipoActual];
        }

        document.getElementById('valor-oferta-1').textContent = "Valor: " + valorPiloto.toFixed(2) + "M";
        document.getElementById('valor-oferta-2').textContent = "Valor: " + valorPiloto.toFixed(2) + "M";
        document.getElementById('valor-oferta-3').textContent = "Valor: " + valorPiloto.toFixed(2) + "M";

        // Función para correr la temporada
        // Función para correr la temporada
        function correrTemporada(equipoElegido) {
            // === 1. SUBIR EDAD ===
            edadPiloto++; // El piloto envejece 1 año
            spanEdad.textContent = edadPiloto;

            // === 2. GENERAR ESTADÍSTICAS ===
            let podiosSimulados = Math.floor(Math.random() * 15);
            let polesSimulados = Math.floor(Math.random() * podiosSimulados);
            let victoriasSimuladas = Math.floor(Math.random() * podiosSimulados);
            
            document.getElementById('stat-poles').textContent = polesSimulados;
            document.getElementById('stat-podios').textContent = podiosSimulados;
            document.getElementById('stat-victorias').textContent = victoriasSimuladas;
            document.getElementById('panel-estadisticas').classList.remove('hidden');

            // === 3. ACTUALIZAR MEDIA Y VALOR ===
            if (victoriasSimuladas >= 3) {
                mediaPiloto += Math.floor(Math.random() * 4) + 1; 
                valorPiloto += Math.floor(Math.random() * 5) + 2; 
            } else {
                mediaPiloto += Math.floor(Math.random() * 2); 
                valorPiloto += Math.floor(Math.random() * 2); 
            }
            
            spanMedia.textContent = mediaPiloto;
            spanValor.textContent = valorPiloto.toFixed(2) + "M";

            // === 4. AGREGAR LOGO AL HISTORIAL ===
            // ¡Corregido el detalle de la L mayúscula!
            let nombreEquipoLimpio = equipoElegido.replace("Mantenerte en ", "");
            let rutaImagen = logoF1[nombreEquipoLimpio];

            if (rutaImagen) {
                let nuevaImagen = document.createElement("img");
                nuevaImagen.src = rutaImagen;
                nuevaImagen.className = "w-16 h-16 bg-slate-700 p-2 rounded-lg object-contain border border-emerald-500/30"; 
                nuevaImagen.title = nombreEquipoLimpio; 

                document.getElementById('contenedor-historial').appendChild(nuevaImagen);
            }

            console.log("¡Temporada terminada! Nuevo equipo en historial: " + nombreEquipoLimpio);

            // === 5. GENERAR NUEVAS OFERTAS PARA EL SIGUIENTE AÑO ===
            // 5.1 Actualizamos en qué equipo estamos ahora
            equipoActual = nombreEquipoLimpio;

            // 5.2 Filtramos la lista para que no nos oferte el equipo en el que ya estamos
            let equiposParaOfertar = ofertasDisponibles.filter(equipo => equipo !== equipoActual);

            // 5.3 Mezclamos la lista sobrante
            equiposParaOfertar.sort(() => Math.random() - 0.5);

            // 5.4 Tomamos 3 nuevos equipos
            let nuevaOferta1 = equiposParaOfertar[0];
            let nuevaOferta2 = equiposParaOfertar[1];
            let nuevaOferta3 = equiposParaOfertar[2];

            // 5.5 Escribimos los nuevos textos en la pantalla
            document.getElementById('texto-oferta-1').textContent = nuevaOferta1;
            document.getElementById('texto-oferta-2').textContent = nuevaOferta2;
            document.getElementById('texto-oferta-3').textContent = nuevaOferta3;
            document.getElementById('texto-oferta-4').textContent = "Mantenerte en " + equipoActual;

            // 5.6 Inyectamos las nuevas imágenes dinámicamente
            if (categoriaSeleccionada === "F1") {
                document.getElementById('img-oferta-1').src = logoF1[nuevaOferta1];
                document.getElementById('img-oferta-2').src = logoF1[nuevaOferta2];
                document.getElementById('img-oferta-3').src = logoF1[nuevaOferta3];
                document.getElementById('img-oferta-4').src = logoF1[equipoActual];
            }

            // 5.7 Actualizamos el nuevo valor económico en los botones
            document.getElementById('valor-oferta-1').textContent = "Valor: " + valorPiloto.toFixed(2) + "M";
            document.getElementById('valor-oferta-2').textContent = "Valor: " + valorPiloto.toFixed(2) + "M";
            document.getElementById('valor-oferta-3').textContent = "Valor: " + valorPiloto.toFixed(2) + "M";
        }

        // Escuchamos los clics de los botones
        btnOferta1.addEventListener('click', () => {
            let equipoSeleccionado = document.getElementById('texto-oferta-1').textContent;
            correrTemporada(equipoSeleccionado);
        });

        btnOferta2.addEventListener('click', () => {
            let equipoSeleccionado = document.getElementById('texto-oferta-2').textContent;
            correrTemporada(equipoSeleccionado);
        });

        btnOferta3.addEventListener('click', () => {
            let equipoSeleccionado = document.getElementById('texto-oferta-3').textContent;
            correrTemporada(equipoSeleccionado);
        });

        btnOferta4.addEventListener('click', () => {
            let equipoSeleccionado = document.getElementById('texto-oferta-4').textContent;
            correrTemporada(equipoSeleccionado);
        });
        
    }
    
});

const btnF1 = document.getElementById('btn-f1');
const btnF2 = document.getElementById('btn-f2');
const btnF3 = document.getElementById('btn-f3');
const btnAmerica = document.getElementById('btn-america');
const btnAfrica = document.getElementById('btn-africa');
const btnAsia = document.getElementById('btn-asia');
const btnEuropa = document.getElementById('btn-europa');
const btnOceania = document.getElementById('btn-oceania');


btnF1.addEventListener('click', () => {
    
    categoriaSeleccionada = "F1";
    
    console.log("Categoría elegida: " + categoriaSeleccionada); 
});

btnF2.addEventListener('click', () => {
    
    categoriaSeleccionada = "F2";
    
    console.log("Categoría elegida: " + categoriaSeleccionada); 
});

btnF3.addEventListener('click', () => {
    
    categoriaSeleccionada = "F3";
    
    console.log("Categoría elegida: " + categoriaSeleccionada); 
});

btnAmerica.addEventListener('click', () => {
    
    continenteSeleccionado = "America";
    
    console.log("Continente elegido: " + continenteSeleccionado); 
});

btnAfrica.addEventListener('click', () => {
    
    continenteSeleccionado = "Africa";
    
    console.log("Continente elegido: " + continenteSeleccionado); 
});

btnAsia.addEventListener('click', () => {
    
    continenteSeleccionado = "Asia";
    
    console.log("Continente elegido: " + continenteSeleccionado); 
});

btnEuropa.addEventListener('click', () => {
    
    continenteSeleccionado = "Europa";
    
    console.log("Continente elegido: " + continenteSeleccionado); 
});

btnOceania.addEventListener('click', () => {
    
    continenteSeleccionado = "Oceania";
    
    console.log("Continente elegido: " + continenteSeleccionado); 
});
