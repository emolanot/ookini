//Condiciones para reserva

const cupoCata = 8;
const inscritos = 5;

if(cupoCata > inscritos) {console.log("Aún hay cupos, vamos a resevar");}
else {console.log("La cata está llena, te agregamos a la lista de espera");}

const cantidadTazas = 0;

if(cantidadTazas === 0) {console.log("¿Cuántas tazas deseas ordenar?");
return cantidadTazas}

if(cantidadTazas >= 3) {console.log("Sólo puedes reservar máximo dos tazas");}
else {console.log("Reserva confirmada");} 
