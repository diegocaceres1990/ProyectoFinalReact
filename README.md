# salesflow

salesflow es una app web en react con typescript para una pequena empresa que recibe pedidos de informacion por telefono, redes sociales, correo y whatsapp.
sirve para llevar los clientes potenciales, sus oportunidades de negocio, las cotizaciones y las tareas de seguimiento, desde el primer contacto hasta que la venta se gana o se pierde.
no usa servidor: los datos se guardan en el localstorage del navegador.

## requisitos

- node.js 20.19 o mas nuevo
- npm

## como instalar y correr

- npm install
- npm run dev (abrir http://localhost:5173)
- npm run build

## secciones

para moverte entre secciones usas el menu de la izquierda. el orden normal es: primero creas el cliente, despues su oportunidad, luego la cotizacion y las tareas de seguimiento.

### resumen

esta seccion significa como va el proceso comercial. es la pantalla de inicio y aqui no se crea nada, los numeros se calculan solos con lo que registras en las otras secciones.

- arriba hay 4 tarjetas: oportunidades abiertas (las que estan nuevas o en negociacion), valor en negociacion (la suma del valor de las abiertas), valor ganado (la suma de las ganadas) y tareas pendientes.
- abajo salen las tareas pendientes y las cotizaciones sin respuesta. una tarea la puedes marcar como hecha desde aqui con la casilla.

### clientes

esta seccion significa las personas que pidieron informacion y por donde llegaron (telefono, redes sociales, correo o whatsapp).

- para crear un cliente le das click a clientes en el menu.
- en el cuadro nuevo cliente escribes el nombre y un telefono o correo, y en canal de origen eliges por donde llego.
- le das click a agregar cliente y aparece en la lista de la derecha con una etiqueta de color segun su canal.
- si dejas un campo vacio sale un mensaje de error y no se guarda.
- con el boton eliminar se borra el cliente y tambien sus oportunidades, cotizaciones y tareas.

### oportunidades

esta seccion significa un posible negocio con un cliente. empieza como nueva y avanza hasta que se gana o se pierde.

- para crear una oportunidad le das click a oportunidades en el menu.
- en el cuadro nueva oportunidad eliges el cliente, escribes que se quiere vender y el valor estimado en quetzales.
- le das click a agregar oportunidad y sale en la lista con la etiqueta nueva.
- cuando ya estas negociando con el cliente le das click a pasar a negociacion.
- al final le das click a ganada o a perdida. ahi la oportunidad se cierra y ya no muestra esos botones.
- el cliente tiene que existir antes, se crea en la seccion clientes.

### cotizaciones

esta seccion significa el precio que se le manda al cliente para una oportunidad, y si ya respondio o no.

- para crear una cotizacion le das click a cotizaciones en el menu.
- en el cuadro nueva cotizacion eliges la oportunidad (solo salen las que siguen abiertas), escribes que incluye y el monto.
- le das click a agregar cotizacion. queda como sin respuesta y tambien sale en el resumen.
- cuando el cliente contesta le das click a aceptada o a rechazada.

### tareas

esta seccion significa los seguimientos que tiene que hacer el equipo, por ejemplo llamar o mandar un correo, para que no se olviden.

- para crear una tarea le das click a tareas en el menu.
- en el cuadro nueva tarea escribes la tarea, en va ligada a eliges si es de un cliente o de una oportunidad, y abajo eliges cual.
- le das click a agregar tarea y sale en pendientes.
- cuando ya la hiciste marcas la casilla y pasa a hechas.

Importante: cada parte del codigo tiene comentarios que explican que hace y por que.
