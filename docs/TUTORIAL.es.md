# SmollSpenda – Tutorial y ayuda

Generado automáticamente a partir de la sección Ayuda de la app (`FAQ`). Se actualiza en cada versión: cualquier función nueva aparece aquí y en Ayuda.

## Movimientos

**¿Cómo registro un gasto?**
En Mov., pulsa Gasto y rellena día, descripción, importe y categoría. Lo demás (dividir, cómo pagué, crédito…) está en botones opcionales debajo.

**¿Para qué sirven los botones opcionales?**
Cada uno abre una sección solo cuando la necesitas: dividir entre categorías, forma de pago, artículos de la despensa, etiquetas, crédito, compra conjunta, IRS, garantía, vehículo y ticket.

**¿Cómo encuentro una categoría rápido?**
Al registrar un gasto, empieza a escribir en el cuadro de búsqueda junto a la categoría: la lista salta a la primera coincidencia, sin distinguir acentos ni mayúsculas.

## Categorías

**¿Por qué no veo todas las categorías?**
Las categorías se activan solas cuando reciben valores y se desactivan cuando quedan a cero. Las desactivadas están al final del selector, en «Otras categorías». En Ajustes puedes forzar una activada o desactivada y editar su explicación.

**¿Puedo crear mis propias categorías?**
Sí, en Ajustes → Categorías → Crear categoría propia. Dale grupo, nombre y una explicación.

## Tickets

**¿Cómo leo un ticket?**
Usa Leer ticket con foto o PDF, o pega el texto. Confirma categorías y artículos antes de guardar: no se guarda nada mientras un artículo no tenga categoría, y la app te lleva hasta él. En el Laboratorio de tickets ves la tienda, el día, cómo se pagó y el total, y un solo Guardar crea el movimiento y enseña a la app. Para pagos divididos, cantidades de la despensa o etiquetas, toca Más detalles: la lectura pasa al formulario del movimiento y se guarda allí.

**¿Por qué falló un ticket?**
Prueba con un PDF en vez de una foto, o pega el texto. Si la suma de las líneas no coincide con el total, corrígelo en el Laboratorio y pulsa Guardar.

**¿El Lector de Tickets y la app pueden usar códigos QR?**
Sí, en los dos sentidos. En Importar: Mostrar QR para el Lector pone la clave de un solo uso y tus categorías en un solo código; en el Lector, «Ler QR da App» abre una captura o una foto de él (nada que escribir). De vuelta, con el Lector en un ordenador: «Mostrar QR Para a App» muestra los tickets cifrados en códigos que cambian solos; en la app, Leer el QR del Lector con la cámara. Los archivos y el copiar-pegar siguen funcionando; los avisos de movimientos que ya existen necesitan el archivo de contexto.

**¿Cómo sugiere la app la categoría de cada artículo?**
Primero por lo que ya sabe de la despensa y de lo que corregiste. Si no conoce el artículo, usa palabras comunes (arroz, cerdo, plátano, detergente…). Lo que quede dudoso entra dividido como sugerencia: confirma y corrige, y la app aprende.

**¿Cómo funciona la lectura de tickets en cada nivel de IA?**
PDF con texto: se lee sin IA, en el propio teléfono, con las reglas de cada tienda. Foto: necesita una IA que lea imágenes. OldSchool: solo PDF con texto o texto pegado. IA Lite: tu cuenta gratuita (p. ej., Gemini) o, dentro de claude.ai, tu cuenta de Claude. IA+: cualquier cuenta, de pago o gratuita. La casa puede limitar el nivel en “Lo que Permite la Casa”.

## Créditos y Tarjetas

**¿Qué es una etiqueta de crédito?**
Un crédito no es una categoría: es una etiqueta en un gasto. La cuota queda en la categoría del bien y los intereses en Intereses y Cargos.

**¿Dónde indico el TIN, la TAE o el 0 % de intereses?**
En el crédito (Planificación → Créditos) y en las tarjetas y plataformas de crédito (Cuentas → Crédito y tarjetas temporales).

**¿Qué es el saldo de una tarjeta de tienda?**
Es lo que acumulas con las compras. Puede ser perpetuo o tener caducidad; la app avisa antes de que caduque.

**Cómo Entran las Compras con Saldo de Tarjeta**
 _(en la app hay un esquema)_

## Despensa

**¿Cómo funcionan los mínimos?**
Cada producto tiene un stock mínimo. Cuando baja de él, aparece en las alertas y se sugiere en la lista de la compra.

**¿De qué caducidades me avisa la app?**
Solo de las que escribes a mano, desde 3 días antes. Un producto sin caducidad escrita queda sin fecha y sin aviso. Si quieres que la app calcule las demás, abre Configuración, busca «Caducidades de la Despensa» y activa «Estimar las Demás»; aparecen con ≈. Los avisos de esas son una segunda opción en el mismo sitio.

**¿Puedo usar onzas, libras y fl oz en lugar de gramos y mililitros?**
Sí. Elige el sistema en el asistente o en Ajustes › Idioma: Métrico (gr, kg, ml, cl, L), Imperial de EE. UU. (oz, lb, fl oz, cup, gal), Imperial del Reino Unido (oz, lb, fl oz, pt, gal; la fl oz y el galón británicos son distintos de los americanos) o Mixto (muestra en métrico y deja escribir en ambos). Cada móvil elige: la app guarda siempre en gr, ml o unidades y convierte al mostrar y al escribir, así que dos personas de la misma casa pueden ver sistemas distintos sin cambiar los datos. Los productos por unidad siguen por unidad; puedes indicar cuánto pesa o contiene cada una (Cada unidad ≈) para las recetas.

**¿Cómo funciona Contar por Foto?**
En la Despensa, toca Contar por Foto (BETA). Elige Revisar Stock (ajusta solo lo que aparece en las fotos) o Dar Entrada (suma). Haz una foto por estante, de frente, con las etiquetas hacia ti y hasta unos 15 artículos. La IA recibe tu lista de productos, primero señala cada objeto y luego cuenta; tú lo revisas todo (dudas en amarillo, desconocidos en azul) y el stock solo cambia al tocar Aplicar, con Deshacer. Sin IA en la app, usa el Lector de Tickets en claude.ai. Es una herramienta en pruebas: revisa siempre los recuentos.

**¿La app aprende? ¿Cómo lo paso a otra IA?**
La IA no se entrena: la app guarda tus correcciones. Al escribir un movimiento, propone el rubro más usado para ese nombre (calculado del historial); una línea de ticket o etiqueta de foto que vinculaste a un producto queda en el Cuaderno de Lectura y se reconoce sola; las palabras de tickets que corriges pasan por delante de las de origen. En la próxima lectura, la app aplica esto antes de la IA y le manda solo los ejemplos útiles. En Ajustes › Cuaderno de Lectura ves y borras lo aprendido, y Exportar Skill genera un SKILL.md (Agent Skills) para Claude u otras IAs.

**Creé productos de más o registré una entrada por error. ¿Cómo lo corrijo sin «consumir»?**
En la Despensa, abre el producto (⋯). En Actividad, la ✕ de cada línea borra esa entrada, compra o consumo como si nunca hubiera existido. En Producto y Formas de Compra, «Unir a» pasa todo a otro producto y «Borrar Producto» lo quita con sus líneas. Si el mismo nombre aparece varias veces, la tarjeta Productos Repetidos los une de una vez. Siempre hay Deshacer arriba en la Despensa.

## Listas

**¿Cómo comparto una lista?**
En Ajustes → Otras Casas y Compartir → Compartir con Otra Casa. Puedes dar solo lectura o también marcar y añadir, con código y plazo.

**¿Qué pasa al tachar un artículo de la lista?**
Tachar lo marca como comprado y el artículo baja al final de su sección. El stock entra en la Despensa cuando registras el tique (los artículos del tique se tachan solos en la lista); sin tique, usa “→ Despensa” en los que dicen “Va a la Despensa”. “Quitar Comprados” saca de la lista todo lo tachado, con Deshacer durante unos segundos.

**¿Cómo cambio, creo u ordeno las secciones de la lista?**
Cada sección tiene un icono y un número con lo que falta comprar; tocar el título la pliega o la abre. El ✎ cambia el nombre y el icono (“Restaurar Original” vuelve al de origen). “＋ Nueva Sección”, al final de la lista o al elegir la sección de un artículo, crea otra. “↕ Ordenar Secciones” las pone en el orden de los pasillos de tu tienda. Los cambios valen para todo el hogar, en las listas y en la Despensa; los adultos del hogar pueden hacerlos. Al escribir un artículo, la app sugiere la sección por el nombre (de la Despensa o de compras anteriores); toca el botón de la sección para elegir otra.

**Me equivoqué en un artículo o lo borré sin querer. ¿Y ahora?**
Toca el nombre del artículo: se abre un panel para cambiar el nombre, la cantidad, la sección y si va a la Despensa. La ✕ borra, pero aparece “Deshacer” arriba de la lista durante unos segundos; lo mismo tras “Quitar Comprados”.

**¿Qué es la estrella ★ en los artículos de la lista?**
Marca un artículo como imprescindible. Mientras no esté comprado, aparece en los avisos, en rojo, para quien tiene acceso a las listas.

**¿Qué artículos son imprescindibles por defecto?**
Los esenciales del día a día (agua, leche, pan, huevos, arroz, pasta, aceite de oliva, papel higiénico, pañales, detergentes, higiene, medicamentos, café, mantequilla…) ya vienen con ★ sin que tengas que marcarlos. Toca la ★ para quitarla o ponerla en otro artículo. Mientras falten por comprar, generan un aviso.

**¿Cómo funcionan varias listas de la compra?**
La pantalla Listas abre siempre la última lista que usaste en este móvil. Para cambiar de lista, toca su nombre arriba (con ▾); “+ Lista” crea otra y el botón ⋯ cambia el nombre, muestra el tipo o borra la lista. La flecha de volver cierra primero el panel abierto y luego te lleva al menú principal.

**¿Qué tipos de lista hay?**
Compras (las que alimentan avisos y despensa), Futuro (ideas para después), Checklist (tareas o cosas que llevar: nunca toca la despensa ni los avisos) y Donación (marcar un elemento de la despensa lo quita del stock sin contar como desperdicio; lo que aún debes comprar solo se marca).

## Diezmo

**¿Cómo se calcula el diezmo?**
Sobre los ingresos marcados como «cuenta para el diezmo». Los reembolsos, intereses y ajustes no cuentan.

**¿Qué es una Ofrenda Suelta?**
Las pequeñas ofrendas de los otros domingos (≈2 €). No descuentan del diezmo ni son redondeo.

**¿Qué cuenta para el diezmo y qué no?**
 _(en la app hay un esquema)_

**Recibí un regalo en dinero directo a una hucha. ¿Y el diezmo?**
La hucha solo se queda con lo que sobra tras el diezmo. Si el ingreso cuenta para el diezmo (regalo, propina, venta), la parte del diezmo, por ejemplo el 10 %, se queda en el flujo de la cuenta hasta que la entregues, y la hucha recibe el resto. El formulario muestra el reparto en cuanto eliges la hucha. Las ofrendas del subsidio de los hijos se retienen igual. Si el ingreso no cuenta para el diezmo, o el diezmo está oculto, la hucha se queda con todo. El total nunca cambia, solo dónde está. En el ingreso eliges de dónde sale: «Cuenta» (la hucha lo recibe todo) o «Hucha». En los ajustes del diezmo fijas lo habitual.

**¿Cómo configuro el diezmo?**
En Ajustes, en la tarjeta «Diezmo»: elige el porcentaje (10, 11, 15, 20 % u otro valor), el redondeo (ninguno, al 0,10 más cercano, al 0,50 siguiente o al 1 € siguiente) y el día habitual de la entrega. Puedes entregar el diezmo en partes, en días distintos: lo que falta sigue pendiente. «Ocultar Diezmo» quita todas las referencias en la app tras un aviso; puedes volver a mostrarlo cuando quieras sin perder datos. Los cambios cuentan desde ese momento: lo que ya entregaste queda como estaba, y un ingreso solo debe diezmo desde el día en que entra. En un ingreso recibido en una hucha eliges de dónde sale el diezmo. Con efectivo en un frasco la app propone la cuenta, salvo que el diezmo sea justo un billete.

## Casa y Personas

**¿Qué roles existen?**
Administrador (todo), Gestor (todo menos roles, lo que ve cada uno y borrar la casa; los administradores reciben aviso de lo que cambia en sus registros y pueden deshacerlo), Miembro (ve y añade), Júnior (solo lo que no es sensible, con la opción de añadir artículos) y Solo lectura.

**¿Qué pasa cuando dos móviles tocan el mismo gasto?**
La app une los cambios. Los gastos distintos se intercalan por fecha y hora; un gasto que parece repetido genera un aviso a ambos y decide quien tiene más privilegios.

**¿Qué puede hacer un gestor? ¿Y cómo sé qué cambió?**
Casi todo lo que hace un administrador: registra, edita y borra movimientos (también los creados por otros), gestiona la despensa, el stock, las listas, los planes y las comidas, y abre todas las secciones de Ajustes. No toca los privilegios de la pirámide (roles, lo que ve cada persona, quién ve las finanzas, quién usa la app) ni borra la casa para todos. Lo que un gestor cambia en lo que creó un administrador llega a los administradores: una alerta en Inicio, una notificación (con los avisos activados) y Ajustes › Seguridad › Cambios del Gestor, donde cada cambio se deshace o se mantiene.

## Datos

**¿Cómo hago una copia de seguridad?**
En Ajustes → Copias y Recuperación: Hacer Copia Ahora guarda un archivo firmado y, si hay destinos, lo envía a ellos. Antes de restaurar, la app confirma que el archivo es de la misma casa.

**¿Mis datos salen del móvil?**
Solo van al destino que elijas (tu propio servidor o tu nube). La IA solo se llama si la activas, con tus cuentas.

**¿Por qué las tiendas, productos y recetas de ejemplo cambian con el idioma?**
En el primer arranque la app crea datos de ejemplo del país de tu idioma (Portugal, EE. UU., España, Francia, Alemania, Italia, Ucrania, Rusia o Países Bajos): tiendas, productos de la despensa con envases locales, lista de la compra y recetas. Son solo ejemplos: edítalos o bórralos sin problema. Cambiar de idioma después no reescribe tus datos, pero las sugerencias de recetas pasan a ser del nuevo país.

**¿Qué pasa cuando algo sale mal?**
La app nunca falla en silencio: avisa en la parte inferior de la pantalla y registra el error en Ayuda → Errores registrados. Si escribes un valor que no es un número, vuelve al último valor aceptado. Si una pantalla da error, vuelve al Inicio; si el último cambio impide que la app se abra, se deshace. Si los datos del dispositivo están dañados, restaura la copia automática del día (se guardan 3) y guarda el original aparte.

**¿Cómo paso mis datos a otro móvil o a la app instalada?**
En Ajustes → Copias y Recuperación, “Exportar copia (JSON)” guarda todo (con el historial de Excel). En el otro aparato, Restaurar una Copia › De un Archivo de Copia con ese archivo: en la app instalada queda en Documentos/SmollSpenda y puedes compartirlo. Después conecta los dos en Conectar un Aparato para que se sincronicen.

## Entradas y Salidas

**¿Por qué están plegados los registros posteriores de este mes?**
En el mes actual, los registros con fecha posterior a hoy (por ejemplo, los recurrentes ya registrados) quedan tras un botón sobre la lista, así ves de inmediato hoy y los días anteriores sin bajar. Toca el botón para abrirlos o cerrarlos. Los totales del mes siguen contándolos. La barra del mes y el botón Nuevo quedan siempre arriba. Buscar, filtrar por etiqueta o elegir Por Revisar muestra todo.

**¿Cómo duplico un movimiento?**
Abre el movimiento, pulsa «Duplicar» (junto a borrar) y elige la fecha. Se crea un movimiento igual en esa fecha, con la misma categoría, división, pago, etiquetas y artículos de despensa; el original no cambia. El cuentakilómetros y la solicitud de revisión no se copian.

## Cuentas y Tarjetas

**¿Qué muestra Cuentas y Tarjetas?**
Dónde está tu dinero: el saldo del banco, las huchas, el efectivo en casa y las deudas. Tarjetas que guardan valor: saldos de tarjetas de tienda, tarjetas regalo y tarjetas de crédito.

**¿Qué es el dinero fuera del banco y «Aproximado»?**
No entra en la comparación con el banco, así que la futura conexión con el banco no crea diferencias. «Aproximado» = no hace falta contar al céntimo; se ajusta cuando se abra el sobre (botón Contar).

**¿Cómo funciona el efectivo en casa?**
Opcional. Si quieres que el saldo real incluya el efectivo que guardas, añade un lugar (cartera, sobre, caja fuerte…) y cuéntalo. El primer lugar (★) es el predeterminado: las retiradas y los pagos en efectivo van allí salvo que elijas otro. Ese dinero ya es tuyo: no se suma a la cuenta. El campo de cada lugar muestra lo que hay ahora; escribe tu recuento para corregirlo. Los dólares cuentan 1 a 1 hasta que indiques el cambio; las demás monedas entran en el total cuando lo indiques. Para cambiar el orden, pulsa «↕ Ordenar»: el primero en la moneda de la casa se queda con la ★.

**Me han dado dinero en mano (una propina, un regalo). ¿Cómo lo registro?**
En Nuevo registro elige Ingreso, escribe el importe y en «Recibido en» elige la cartera. El dinero cuenta allí al momento y no se busca en el extracto del banco. La próxima vez que escribas la misma descripción, la app ya propone la cartera. Si contaste la cartera ese mismo día, la app pregunta si ese dinero ya estaba en el recuento.

**¿Cómo veo solo lo que pagué o recibí de una forma concreta?**
En Movimientos, debajo de la búsqueda, elige en «Método» el banco, una cartera, una hucha o una tarjeta. Aparece la lista y, encima, cuánto entró, cuánto salió y la diferencia de ese mes. Lo pagado en efectivo lleva una etiqueta de otro color con el nombre de la cartera; «(por defecto)» significa que ese movimiento no decía cuál: ábrelo y elige la correcta. En Cuentas y Tarjetas, «Ver Movimientos» en cada lugar del efectivo te lleva a la misma lista.

**¿Cómo registro una retirada de efectivo?**
Solo si controlas el efectivo. En Nuevo registro elige Transferencia: en «De» la cuenta bancaria y en «A» tu cartera (u otro lugar). No es un gasto: el dinero solo pasa del banco a tu efectivo, así que los presupuestos y los totales del mes no cambian. La misma lista sirve para lo demás: ingresar, pasar de una hucha a la cartera o entre dos carteras. Al importar el extracto, las líneas de retirada se proponen como retirada. Desde el último recuento, la app estima cada lugar: recuento + retiradas − lo que pagaste en efectivo desde él (en Cómo Pagué, elige Efectivo o el lugar). Si no registras lo que pagas en efectivo, registra la retirada como gasto y listo.

**¿Qué extractos bancarios puedo importar?**
Los de cualquier banco que exporte los movimientos en CSV, XLS o XLSX (en la web o la app del banco, busca «exportar movimientos»). En Cuentas y Tarjetas › Revisión del Extracto, la app busca por su nombre las columnas de fecha, concepto e importe (o cargo y abono), en 9 idiomas, y deduce si la fecha empieza por el día o por el mes. Los movimientos ya registrados se enlazan solos; solo pregunta lo dudoso o nuevo. Reconoce retiradas e ingresos de efectivo. Es opcional: puedes registrarlo todo a mano. También lee el extracto en PDF y comprueba cada línea con el saldo.

**¿Cómo gestiono las huchas (cambiar el nombre, archivar, borrar)?**
→ Cuentas y Tarjetas › Banco y Efectivo — cada hucha tiene un ⋯: ahí cambias el nombre, dónde está el dinero (banco, sobre en casa, cartera, otro) y si el importe es aproximado, ajustas el importe contado, archivas o reactivas, creas un plan, dices de quién es y pasas dinero a otra. Una hucha archivada deja de aparecer al registrar transferencias, pero el historial se mantiene. No hay «borrar» porque los apuntes antiguos apuntan a ella; archivar da el mismo resultado sin romper nada. Las archivadas quedan al final; en ⋯ sube o baja cada una con las flechas, o toca «Mayor saldo primero».

**¿Cómo se lee el saldo de la tarjeta de la tienda en un tique?**
El saldo usado entra como forma de pago: el total sigue siendo el de la compra. El saldo ganado en esa compra se guarda en la tarjeta. Lo que ya había en la tarjeta no cuenta. En el Laboratorio de Tiques ves y corriges los dos importes antes de crear el movimiento. Si el tique repite el saldo ganado, cuenta solo el valor más alto, nunca la suma; y el saldo solo está disponible desde el día que indica el tique.

**¿Y si añado el mismo tique otra vez?**
La app lo reconoce por el código fiscal del tique (o por fecha, hora y total). No crea un segundo movimiento: al guardar, añade al primero solo lo que faltaba, como el saldo de la tarjeta, las categorías o los artículos de la despensa. Lo que ya estaba no se sustituye. Si un movimiento escrito a mano parece el mismo, pulsa «Completar el Movimiento Existente».

**¿Cómo reviso el mes con el extracto del banco?**
En Cuentas y Tarjetas abre «Revisión del Extracto» y elige el archivo del banco. La app muestra la diferencia en esos días y una tarjeta por cada punto que la explica: lo que falta por registrar, importes mal escritos, repetidos, o lo que en realidad se pagó en efectivo. Resuelves cada uno con un toque y siempre puedes Deshacer. Cuando no quede ninguno, pulsa «Marcar como Revisado». Lo que aún no ha salido del banco espera al próximo extracto. El archivo no se guarda: si cierras la app a medias, elígelo otra vez y sigues donde estabas. Si un movimiento que ya tienes aparece como pendiente, toca «Buscar en la App» y márcalo, o marca las partes en que lo dividiste: la app aprende el nombre para los próximos extractos. Una compra anotada hasta 15 días antes del inicio del extracto y cobrada ahora (habitual en línea y en el extranjero) también se encuentra: con un nombre parecido queda enlazada; si solo coincide el importe, la app pregunta. Si el banco solo deja exportar pocos días, elige varios archivos a la vez o usa «Añadir Otro Archivo»: un movimiento repetido cuenta una sola vez y la app avisa si quedan días sin archivo.

**¿Cómo registro una tarjeta regalo con caducidad?**
En Cuentas → Tarjetas regalo y caducidad → «Nueva tarjeta regalo»: tienda, importe, fecha límite y quién la regaló. El saldo entra en la tarjeta de esa tienda y la caducidad aparece en la Agenda y en los avisos.

**¿Una persona puede tener dos huchas, una en la cuenta y otra en casa?**
Sí. En Cuentas y Tarjetas › Banco y Efectivo, crea una hucha para cada lugar. En el ⋯ de cada una, elige dónde está el dinero y, en «De quién es», la misma persona: aparecen juntas, con el total. Para llevar dinero de una a otra, toca «Pasar Dinero» en el ⋯ de la hucha de la que sale, escribe el importe y guarda. Es un solo movimiento y no cuenta como gasto.

## Avisos y Revisión

**¿Para qué sirve Revisar Mes a Mes?**
Mientras un mes no está revisado, las rúbricas usan los totales de Excel. Al marcarlo como revisado, pasan a venir solo de las líneas: sustituye, no suma, así que nada se duplica.

**¿Qué hace el contador ⚠ de la esquina superior?**
Muestra cuántos avisos tienes. Al tocarlo se abre Revisión y Avisos: saldos por caducar, despensa por debajo del mínimo, solicitudes de revisión y artículos imprescindibles sin comprar. Cada aviso se puede ocultar durante un tiempo. Toca una alerta para abrir lo que indica (el movimiento, la lista, el producto…).

**¿Cómo le pido a alguien que revise un registro?**
En el registro, abre “Más” y elige “Pedir Revisión”, escribe lo que no sabes (por ejemplo “no sé la categoría”). Quien tiene acceso a las finanzas ve la solicitud en los avisos y en Revisión, la abre, la corrige y marca “Resuelto”.

## Compras y Deudas

**¿Para qué sirve Contratos y Plazos?**
Sigue el importe, la permanencia y la renovación. Avisa cuando el precio sube o se acerca el plazo. También puedes crearlas al registrar un gasto (Más → Garantía). Gastos grandes que llegan de vez en cuando (Navidad, vacaciones, seguros): cuánto reservar al mes para que el presupuesto no se lleve sorpresas. Crea un plan de ahorro con un clic.

**Compré algo para otra persona. ¿Cómo queda registrado?**
En el registro, activa “Compra conjunta o hecha para otra persona”, escribe quién es y pulsa “Total de la 1.ª Persona”. De tu cuenta sale el importe completo, pero en las categorías queda solo tu parte (cero, si es todo suyo). La deuda aparece en “Nos Deben”.

**Ya me devolvieron el dinero. ¿Cómo lo registro?**
En Nuevo registro elige Reembolso y, en «Quién devuelve», la persona. En «Recibido en» indica si entró en el banco, en una cartera o en una hucha. El ✓ de «Nos Deben» abre esa misma pantalla ya rellena. Si registraste el reembolso sin decir de quién era, la app pregunta en «Nos Deben» si fue ese el pago.

**¿Y si me pagan solo una parte, o de más?**
Una parte: el resto queda abierto hasta que lo recibas o pulses “Asumir el Resto”, que lo pasa a coste tuyo en la categoría de la compra. De más: aparece “a favor”, se descuenta de la próxima compra de esa persona, o pulsas “Devolver”.

## Transporte

**¿Cómo sigo el combustible (precio, consumo y previsión)?**
Al registrar un repostaje, abre «Más → ⛽ Combustible» e indica los litros (en un ticket leído, la app los rellena sola). Si indicas también los km del cuentakilómetros, la app calcula el consumo en L/100 km. En Contratos y Plazos → Vehículos ves el precio por litro de cada repostaje, la media, el consumo, el coste por 100 km y, a partir de 3 meses de datos, la previsión del gasto mensual. Con varios vehículos, elige el vehículo en cada repostaje.

## Finanzas e Impuestos

**¿Cómo funcionan los años? ¿La app continúa después de 2026?**
Sí, sin límite: cada mes nuevo aparece solo, también en el cambio de año, y los selectores de mes están agrupados por año. Nada de lo que registraste cambia de sitio.

**¿Qué medias muestra la app y cómo comparo años?**
En Finanzas: «Media 12 Meses» usa los últimos 12 meses con datos (ignora los meses vacíos); «Media de 2027» usa solo los meses del año en curso; los años anteriores tienen su media. En «Comparar», «2027 vs 12 meses» y «2027 vs 2026» (mismos meses) muestran, por categoría, cuánto has pasado a gastar de más (barra roja, a la derecha) o de menos (verde, a la izquierda): útil para ver el efecto de impuestos, retenciones del IRS, precios y salarios a principios de año. La «Evolución Mensual» muestra los gastos mes a mes, con el año en curso destacado.

**¿Qué año muestra el IRS?**
Las facturas con NIF se agrupan por año fiscal. Hasta junio la app muestra primero el año anterior (el de la presentación de la declaración); puedes elegir otro año en el selector.

## Sugerencias

**¿Puedo borrar mis sugerencias?**
Sí. En Ayuda y Sugerencias, cada sugerencia tiene Borrar y, con dos o más, hay Borrar Todas las Sugerencias; el primer toque solo pregunta, el segundo borra. Se borran solo de este teléfono (las sugerencias nunca se sincronizan). Un correo ya enviado sigue en el buzón al que llegó, y borrar no devuelve el límite de 3 por hora.

## Sincronización

**¿Qué sincroniza la cuenta de un adolescente o un niño?**
Todo lo que hace se guarda en su propio teléfono y se sincroniza como el de cualquier miembro. Con el rol Listas (el habitual para niños y adolescentes) ve las listas compartidas y puede añadir y marcar artículos y productos; las listas nuevas, los gastos y los ajustes del hogar se rechazan: aparece un aviso y el cambio se deshace en ese teléfono. Con el rol Miembro también crea listas y registra sus gastos, que los adultos ven. Solo los adultos cambian los ajustes del hogar. Apariencia, idioma, país y moneda se quedan en cada teléfono.

**¿La sincronización gasta muchos datos o batería?**
Muy poco. Cada sincronización envía solo un pequeño archivo con lo que cambió desde la anterior (una entrada, un movimiento, un ajuste); el registro completo solo se reescribe de vez en cuando, para ordenarlo, preferiblemente en Wi-Fi. Al comprobar, solo se descarga lo nuevo: si nada cambió, no se descarga nada. Entre dos sincronizaciones automáticas pasan al menos 2 minutos (10 con datos móviles) y, si todos los destinos están esperando tras un fallo, no se ejecuta nada. En Ajustes › Sincronización › «Con Datos Móviles» eliges Solo Envíos Pequeños (por defecto), Todo, Como en Wi-Fi, o Esperar al Wi-Fi. Las comprobaciones solo se hacen con la app abierta y en línea, y se espacian cuando no hay novedades. «Sincronizar ahora» lo lee siempre todo.

**Veo movimientos o productos repetidos. ¿Cómo los quito?**
En Ajustes › Sincronización, toca «Quitar Repetidos». La app muestra los grupos de elementos iguales; desmarca lo que se repita a propósito y confirma. Queda una copia de cada uno y las demás se quitan en todos los dispositivos en la próxima sincronización. «Reponer los Quitados» lo deshace.

**¿Puedo guardar en más de un sitio y elegir el orden?**
Sí. En Ajustes → Sincronización y Dispositivos → Sincronización → Destinos de sincronización, cada posición (1.º, 2.º…) tiene una lista donde eliges el tipo; al elegir se abre la configuración, con «Guardar» y «Probar». Usa las flechas para cambiar el orden. La app graba en todos, uno tras otro.

**¿Qué pasa si un destino está caído?**
La app no se detiene: graba en los demás, registra que ese quedó pendiente y reintenta sola (por defecto a los 2 min, luego 4, 8… hasta el tope que elijas). Cuando vuelve, recibe todo lo que le faltaba. Si ninguno responde, ves un aviso y los datos quedan seguros en el móvil.

**¿Cuándo recibo alertas de sincronización?**
Si hay datos actualizados por enviar desde hace más de 1 hora, aparece en la pantalla principal «Sin sincronizar desde…» con la fecha y hora de la última sincronización. Si un destino queda inaccesible más de 24 horas, recibes un aviso propio. Tocar «Intentar Ahora» fuerza un nuevo intento.

**¿Qué tipos de destino puedo usar y cuáles son seguros?**
Nextcloud/ownCloud, pCloud, Koofr, Hetzner Storage Box, NAS (Synology/QNAP), tu VPS o servidor (WebDAV con HTTPS), compatible con S3 (Backblaze B2, Cloudflare R2, MinIO, AWS…), Google Drive, OneDrive y Dropbox. Todo lo que sale del móvil va cifrado con la clave de la casa, así que el proveedor no lee tus datos. Solo se aceptan direcciones https:// (http:// solo en la red local). Usa un usuario o clave solo para la casa.

**¿Cómo conecto pCloud?**
Elige pCloud en una posición, la región (Europa o EE. UU., la de tu cuenta), la carpeta (créala antes en pCloud), el correo y la contraseña de la cuenta, toca Guardar y después Probar. Si tienes verificación en dos pasos, pCloud te pide confirmar el inicio de sesión por correo.

**¿Cómo uso mi VPS o servidor como destino?**
Elige VPS / Servidor propio (WebDAV con HTTPS: Caddy, nginx, Apache, rclone serve webdav) o Compatible con S3 (MinIO). Indica dirección, carpeta, usuario y contraseña (o clave), guarda y prueba. SFTP/SSH no está soportado: las apps no pueden usarlo sin un servidor intermedio.

**Conecté OneDrive (o Google Drive) en un móvil. ¿Tengo que conectarlo en los demás?**
No. En la siguiente sincronización, los otros móviles del hogar reciben la conexión cifrada y empiezan a usar ese destino solos; un móvil que entre después la recibe en el código de bienvenida. La app solo pide acceso a su propia carpeta privada en esa cuenta, con los archivos cifrados que todos ya comparten. Para no compartir, desactiva «Compartir con los Otros Móviles del Hogar» en el destino, en Ajustes › Sincronización. Si alguien sale del hogar, revoca el acceso de la app en tu cuenta y vuelve a conectar: los demás reciben la nueva conexión. Cada hogar elige: «Una para Todo el Hogar» (por defecto) o «Cada Móvil con la Suya» (cada uno inicia sesión en su cuenta y nada viaja); solo un administrador cambia esta elección. El administrador no ve la casilla de compartir: usa esta elección.

**¿Por qué dice que los relojes difieren si los dispositivos están en zonas horarias distintas?**
La zona horaria no cuenta: la app compara el instante real (el mismo en todo el mundo), así que un móvil en España y otro en Portugal coinciden si cada uno tiene bien su zona horaria. El aviso solo aparece cuando el instante de un dispositivo es erróneo, y una diferencia de exactamente 1 hora casi siempre es una zona horaria mal elegida o la hora puesta a mano. En los dos dispositivos, en Ajustes › Fecha y hora, activa la fecha y hora automáticas y la zona horaria automática, y muestra un código nuevo.

**¿Cómo añado un dispositivo o una persona con un código QR?**
Con los dos aparatos uno al lado del otro, en los dos el mismo sitio: Ajustes › Conectar un Aparato. El aparato nuevo (teléfono, tableta o la versión online) muestra su código; el del administrador o gestor abre la cámara, lo lee, comprueba que el número es el mismo en las dos pantallas y elige quién es (Otro Aparato Mío, Una Persona de la Casa o Sustituye un Teléfono); después el aparato nuevo lee el código de bienvenida (puede cambiar solo, en varias partes). El aparato nuevo recibe la clave de la casa, la lista de miembros y los destinos de sincronización, y la sincronización empieza sola. Hacen falta dos códigos porque uno solo, con la clave de la casa, dejaría leer tus datos a quien lo fotografiara. Para quien está lejos: Otras Formas › La Persona Está Lejos: Enviar Invitación. Cuando el código tiene varias partes, cambia más o menos cada segundo: tócalo para pararlo y usa ‹ y › para mostrar la parte que el otro aparato dice que falta.

**¿Qué hace «Otro Dispositivo Mío»?**
Añade una tableta, un segundo teléfono o la versión online como si fueras tú: lo que registre cuenta como tuyo, con tu papel (un administrador que no es el dueño le da gestor; un gestor le da miembro). Tu inicio de sesión en Google Drive, OneDrive o Dropbox no viaja; la app te recuerda iniciar sesión en el dispositivo nuevo si los usas. El aparato nuevo toma también tu idioma, tema, icono y tamaño de texto, se salta los Primeros Pasos y, si usas bloqueo, propone activarlo allí con un toque (nunca solo).

**El móvil dice que no puede leer las claves del hogar. ¿Qué hago?**
Ocurre cuando Android invalida el almacén de claves del móvil (por ejemplo, tras cambiar el bloqueo de pantalla o restaurar el móvil). En Ajustes › Sincronización, toca primero “Intentar de Nuevo”. Si sigue, “Volver a Unir Este Móvil” borra solo las claves ilegibles; después un administrador muestra el código QR en “Conectar un Aparato” y el móvil vuelve a entrar. Los datos del móvil y de la nube no se pierden.

**Uní a una persona del hogar y no ve los movimientos. ¿Por qué?**
Por dos razones posibles. Justo después de entrar, su móvil solo recibe las claves de la casa cuando el móvil de un adulto sincroniza una vez (su Inicio dice «Esperando las claves de la casa» y lo vuelve a intentar solo). Después, lo que ve depende del rol: administradores y gestores ven todas las finanzas; los miembros ven las suyas y las de quien está por debajo. Desde la v0.89 no hace falta esperar al móvil de quien lo registró: cualquier móvil con acceso pasa los cambios a quien tiene derecho a ellos. Para cambiar lo que ve, en Ajustes › Sincronización, en la lista de personas, elige Gestor o Administrador junto a su nombre; o, en «Quién Ve las Finanzas», elige «Compartidas», y los miembros también pasan a ver todas las finanzas, también las antiguas.

**¿Puedo guardar o restaurar solo una parte de los datos?**
Sí. En Ajustes › Copias y Recuperación, «Copia por Sección» exporta las secciones que elijas (listas, despensa, gastos, cuentas, planes, comidas, agenda, vehículos, personas…) en un solo archivo, o un archivo por sección. Para restaurar, elige cualquier archivo de copia o de sección: el administrador puede restaurar Todo o marcar solo las secciones que necesita; el gestor restaura las secciones del hogar; quien tiene el rol Listas no puede restaurar. Si el archivo tiene varios miembros, puedes recuperar solo los apuntes de los que marques (no se borra nada). Los roles, permisos, enlaces compartidos y aprobaciones nunca se restauran desde un archivo. Un archivo de otro hogar, o restaurar en un hogar sincronizado, pide tu confirmación, y puedes abrirlo como hogar aparte. Antes de cada restauración se guarda una copia de seguridad.

**¿Cómo se protegen mis datos contra pérdidas?**
Cada cambio se guarda primero en el teléfono, así que nada depende de la red. Un archivo dañado se recupera de las copias diarias (3) o de la copia hecha antes de cada actualización. La sincronización solo combina, nunca sobrescribe, y «Deshacer la Última Fusión» revierte la última; con dos o más destinos, cada uno guarda el hogar completo. Además, la app de Android guarda una vez al día un archivo de copia verificado (7 archivos rotativos en Documentos/SmollSpenda/auto, que se conservan aunque desinstales la app), y Ajustes → Datos muestra qué está protegido y avisa cuando no lo está. Para estar a salvo si pierdes el teléfono, mantén la sincronización activa o copia esos archivos a otro sitio de vez en cuando. Si alguien borra o daña los archivos de la casa en el destino, los móviles los reponen y la app te avisa.

**La misma persona aparece dos veces. ¿Qué hago?**
Un administrador abre los Ajustes de la casa y las personas. Encima de la lista aparece la pregunta de si son la misma persona: «Es la Misma: Unir» deja un solo registro, con las restricciones de los dos, y los dos móviles registran como esa persona. Si de verdad son dos personas con el mismo nombre, elige «Son Personas Distintas» y la app no vuelve a preguntar.

**¿Cómo uso la app 100 % sin conexión?**
En Ajustes → Sincronización y Dispositivos → Sincronización → Modo sin Conexión activa el modo (hasta que lo desactives, o durante 1 hora, 1 día o 1 semana). La sincronización, las cuentas vinculadas, la IA en línea y los lectores descargados quedan desactivados. Tú eliges si la app puede avisar de versiones nuevas, actualizarse sola o quedarse totalmente callada. Las copias y el intercambio por archivo siguen funcionando.

**¿Cómo junto los datos de varios teléfonos sin internet?**
En Modo sin Conexión → Intercambio de Datos por Archivo: cada uno toca “Crear Archivo de Intercambio”, pasa el archivo a los demás (cable, tarjeta, mensaje) y todos tocan “Fusionar Ahora”. Todo va cifrado y los permisos siguen valiendo.

**¿Puedo usar la app en un ordenador con los datos de mi teléfono?**
Sí, como el antiguo WhatsApp Web y sin servidor. En el ordenador, abre la versión online: Usar con el Teléfono. En el teléfono: Ajustes › Conectar un Aparato › Otras Formas › Vincular a un Ordenador › Leer el Código del Ordenador; después acerca el código del teléfono a la cámara del ordenador (o pega su texto). La app completa se abre en el ordenador con los datos del teléfono; lo que cambies se guarda en el teléfono y se sincroniza desde él (o solo queda allí, si el teléfono está solo sin conexión). Los dos deben estar en la misma red y la app abierta en el teléfono con la pantalla encendida; mientras están vinculados, el teléfono muestra una pantalla de vínculo para que nadie edite en los dos lados. La sesión termina tras 20 minutos sin uso, a las 12 horas o cuando uno de los lados la termina; para volver, un código nuevo.

## Seguridad

**¿Dónde más puedo usar códigos QR?**
Autenticador: en Ajustes › Seguridad, Usar Autenticador › Mostrar en QR, y tu app de autenticación añade la cuenta al escanearlo. Lista compartida con otra casa: la invitación y cada actualización tienen Mostrar en QR, y el otro teléfono usa Leer QR en vez de copiar y pegar. Un código de bienvenida de una invitación a distancia también puede mostrarse en QR y leerse con la cámara.

**¿Qué hago si olvido el PIN o la biometría se estropea?**
Con la biometría, Android también acepta el PIN o patrón del móvil, así que no necesitas otro. Al activar el bloqueo, la app muestra un código de recuperación (una sola vez): guárdalo fuera del móvil. En la pantalla de bloqueo, «No Puedo Desbloquear» acepta ese código (o el del autenticador, el PIN de administración o un código de reserva) y desactiva el bloqueo sin borrar nada. Puedes crear un código nuevo en Ajustes › Bloqueo de la App. Solo si no tienes ninguno queda borrar los datos de este móvil: la app te dice antes si hay copia para restaurarlos.

**¿Quién puede abrir mis copias de seguridad?**
Con una contraseña de las copias, solo tú. Ponla en Configuración › Copias y Recuperación. La app cifra las copias nuevas y también las antiguas que están en Documentos/SmollSpenda. En este móvil se abren sin preguntar; en otro piden la contraseña o la clave de recuperación de la caja fuerte. Si pierdes las dos, nadie puede abrirlas. Cada móvil tiene la suya. El archivo CSV para Excel siempre se puede leer.

**¿Tengo que crear una Caja Fuerte de Recuperación nueva cada vez?**
No. La creas una vez y guardas la clave. Después, el botón de guardar el archivo te da uno actualizado, que se abre con la misma clave, y «Probar Mi Clave» te dice si la que tienes escrita es correcta. El contenido del archivo siempre parece distinto porque se cifra de nuevo cada vez. «Cambiar la Clave» solo hace falta si la perdiste o si alguien la vio: la anterior deja de servir para los archivos nuevos, pero un archivo antiguo se sigue abriendo con la clave que tenía.

**¿Cómo desbloqueo la app? ¿Y si restauro una copia?**
Biometría o PIN, solo en este teléfono. Al restaurar una copia o paquete el bloqueo se restablece, para que nadie se quede fuera de su propia app. El PIN del autenticador (administrador) es otra cosa: confirma acciones sensibles.

**He perdido el móvil. ¿Qué hago?**
En Ajustes → «Perdí un Móvil». Si era el tuyo (y eres administrador): restaura tu identidad en el móvil nuevo con la caja fuerte y la clave de recuperación y pulsa «Invalidar el Móvil Perdido». Si era de otro miembro: elimínalo ya (las claves rotan) y, cuando tenga móvil nuevo, invítalo y al aprobar elige «Sustituir el Teléfono de …»: conserva su historial. Si era el del propietario y no hay caja fuerte, el heredero usa la clave de sucesión. No hace falta nube: los pasos viajan en el registro firmado del hogar y llegan a los demás móviles en la próxima sincronización o archivo de intercambio.

**¿Cómo entra alguien en la casa y por qué es seguro?**
1) Un administrador (o un gestor, para roles inferiores) genera una invitación en Ajustes → Conectar un Aparato → Otras Formas → La Persona Está Lejos: Enviar Invitación: un código y una contraseña, para enviar por dos canales distintos. Es válida 48 horas y para una sola persona, y no contiene la clave de la casa. 2) En el teléfono nuevo, pega ambos: la app muestra una solicitud y un código de seguridad. 3) El administrador pega la solicitud, pide a la persona que lea el código de seguridad por llamada o en persona, confirma que coincide y elige el rol, o «Sustituir el Teléfono de …» si sustituye a un teléfono perdido. 4) El administrador devuelve el código de bienvenida: solo ese teléfono puede abrirlo. Quien intercepte el código y la contraseña no obtiene nada legible ni puede entrar sin que el administrador confirme el código de seguridad. El código de bienvenida también da acceso a la carpeta de la casa: la invitación, por sí sola, nunca lo da.

**¿Puedo usar la app en dos teléfonos o en una tableta con la misma cuenta?**
Sí, con el mismo papel y sin conflictos: cada aparato tuyo junta lo que escribieron los otros antes de enviar. Lo más sencillo: en los dos, Ajustes › Conectar un Aparato; el nuevo muestra el código, el que ya usas lo lee y elige Otro Aparato Mío. Sin el otro aparato cerca: en el que ya usas, Enviar la Caja Fuerte a mi Correo (en Copias y Recuperación); en el nuevo, Copias y Recuperación › Restaurar una Copia › Recuperar con la Caja Fuerte, con tu clave de recuperación. No uses “Sustituye un Teléfono” para esto: ese apaga el teléfono antiguo.

**¿Cómo activo la IA (tickets, entrenador de ahorro, recetas)?**
Ajustes → Funciones Inteligentes → Añadir Cuenta. Elige el servicio (Google Gemini es gratis y el más fácil), toca Abrir la Página de Claves, crea allí una clave, vuelve y toca Pegar, luego Probar y Guardar. La app solo guarda la cuenta si el servicio responde, y dice qué corregir si no. Nombre, modelo y dirección vienen rellenados (Opciones Avanzadas es solo para expertos).

**Tengo varias cuentas de IA. ¿Cuál responde y qué pasa si falla?**
En Ajustes, Funciones Inteligentes, el orden de Tus Cuentas de IA es la prioridad (▲▼ para cambiarlo). En Quién Hace Cada Tarea puedes poner una cuenta primero en una herramienta, por ejemplo Gemini en las recetas; las demás siguen el orden global. Si una cuenta falla (límite, red, clave, respuesta ilegible) responde la siguiente sola, y el resultado dice quién respondió. Cada resultado de la IA tiene Pedir a Otro Modelo: tras confirmar, el siguiente modelo sustituye las sugerencias actuales; si ninguno responde, se quedan las actuales.

**¿Mi suscripción de Claude (Pro o Max) sirve para la IA de la app?**
Directamente no: la suscripción cubre solo claude.ai, y una clave de API para otra app se factura aparte, por uso. Gratis, usa una clave de Google Gemini (Ajustes → Funciones Inteligentes → Añadir Cuenta). Para usar tu suscripción de Claude, lee los tickets en el Lector de Tickets (claude.ai) e impórtalos: Movimientos → Nuevo Movimiento → Importar.

**La IA dio un error o Pegar no funciona. ¿Qué hago?**
Sobrecargado (503): la app ya reintenta una vez; espera un minuto e inténtalo de nuevo. Límite gratis alcanzado: espera unos minutos o añade otra cuenta. Clave rechazada: cópiala otra vez, sin espacios. Modelo desconocido: en Opciones Avanzadas vacía el campo Modelo. Si Pegar está bloqueado, mantén pulsado el campo de la clave y elige Pegar; no hace falta ningún permiso.

**¿Cómo leo tickets con mi suscripción de Claude?**
Movimientos → Nuevo Movimiento → Importar. Toca Nueva Clave y Guardar Archivo de Contexto. En el Lector de Tickets (un artefacto en claude.ai, código en la carpeta tools del proyecto) escribe la clave, carga el archivo de contexto, envía tus tickets, revísalos y exporta. De vuelta en la app, toca Elegir Archivo e importa: los movimientos aparecen divididos por categorías. La clave sirve una vez y se olvida tras la importación; el lector olvida todo al exportar. Si un ticket necesita arreglo, toca Corregir Ticket: se abre en el formulario normal, corriges líneas, categorías o total y al guardar vuelves a la lista. Las diferencias de céntimos entran solas como una línea de Ajuste.

**¿Cómo llena el Lector de Tickets la Despensa?**
Cada línea de comida, bebida, higiene o limpieza viene marcada como Despensa, con unidades y cantidad o peso. En el lector puedes marcar o desmarcar la casilla Despensa y corregir los números. Los artículos vendidos al peso que en realidad son piezas (hamburguesas, doradas, salchichas) cuentan en unidades y guardan el peso aproximado de cada una. Al importar, los artículos entran en la Despensa junto con el movimiento. Las facturas de agua, luz, gas o internet muestran solo el total, sin Despensa.

**¿Cómo evita duplicados el Lector de Tickets?**
Hay dos avisos. En la app, al importar, cada ticket se compara con tus movimientos (mismo importe, hasta 3 días de diferencia, nombre parecido): puedes Completar el Movimiento Existente (tu apunte rápido queda como base y recibe el desglose por rúbricas y los artículos de la Despensa), Añadir de Todos Modos o Ignorar. En el lector, si guardas el Contexto con Últimos Movimientos, el ticket se compara al leerlo. El contexto normal no lleva movimientos, para quien prefiere más privacidad. Y al anotar algo a mano, la app avisa si ya hay uno igual. El contexto normal lleva solo rúbricas, tema e idioma. El contexto con movimientos lleva también fecha, importe y nombre de los gastos de los últimos 60 días (cifrado), para que el lector avise si un ticket ya está en Movimientos. Elige el nivel de privacidad que prefieras; la app siempre comprueba al importar.

**¿Cómo oculto los importes en Inicio, por ejemplo para enseñar la app a alguien?**
Toca el ojo en la parte superior de Inicio: las tarjetas se cierran, solo quedan los puntos (rojo para urgente, amarillo para avisos) y los importes de los mosaicos pasan a puntos. Para volver a mostrarlos toca el ojo; si la app tiene bloqueo (PIN o biometría) lo pide antes, y si no abre al instante. Las tarjetas ya empiezan plegadas: toca un título para abrirlo. En Ajustes, Seguridad y Acceso hay un Modo Discreto que también oculta los importes en el resto de la app mientras el ojo esté cerrado. Esto se guarda solo en este teléfono.

**¿Qué pasa con las claves cuando se elimina a alguien?**
Al eliminar a un miembro, el administrador rota las claves del hogar (una «época» nueva): solo los miembros activos reciben la clave nueva. Quien fue eliminado sigue leyendo lo que ya tenía, pero nada nuevo. Un móvil sin sincronizar durante semanas recupera todas las épocas de golpe al volver.

**¿Puedo rotar las claves sin eliminar a nadie?**
Sí. En Ajustes → «Rotar las Claves del Hogar» (solo administrador). Úsalo si sospechas que se filtró una clave. Conviene tener dos administradores y un heredero designado para que el hogar no dependa de un único móvil.

**¿Quién es el propietario del hogar y qué significa?**
El propietario es quien creó el hogar. Solo él crea, degrada o quita administradores, entrega la propiedad o borra el hogar de la nube. Ningún administrador a quien él ascienda puede quitarlo, degradarlo ni cambiarle la clave, y nadie se asciende a sí mismo. Un administrador solo puede dejar de serlo si hay otro ya sincronizado.

**¿Y si el propietario pierde el móvil o ya no puede actuar?**
1) Con la caja fuerte y la clave de recuperación se restaura la identidad en un móvil nuevo («Perdí un Móvil»). 2) Si el propietario designó un heredero (un administrador) y guardó la clave de sucesión, el heredero escribe esa clave y pasa a ser propietario; luego quita al anterior y rota las claves. 3) Sin nada de esto, los administradores siguen gestionando el hogar, pero nadie añade ni quita administradores: un administrador sale del hogar conservando los datos, crea un hogar nuevo e invita a todos.

**¿Puedo entregar el hogar a otra persona?**
Sí. En Ajustes → «Propiedad del Hogar» → «Entregar la Propiedad», a un administrador que ya se ha sincronizado. Sigues siendo administrador, pero uno normal.

**¿Estoy obligado a usar un bloqueo o un código?**
No. El bloqueo de la app (biometría o PIN) y el código para acciones de administración son opcionales para todos, administrador incluido. Sin ellos, la app te avisa de los riesgos (quien coja el móvil desbloqueado lo ve y cambia todo) y te deja continuar bajo tu responsabilidad. Puedes activar cualquiera en Ajustes cuando quieras.

**¿Es segura la conexión entre el ordenador y el teléfono?**
Es una conexión directa y cifrada de extremo a extremo (WebRTC con DTLS); cada lado solo acepta el certificado cuya huella llegó en los códigos, y las dos pantallas muestran el mismo código de verificación. Nada pasa por un servidor y nada se guarda en el ordenador. El ordenador nunca recibe la clave de la casa, las contraseñas de la nube ni la identidad, así que no puede aprobar miembros ni cambiar la sincronización. Límites: quien esté en el ordenador durante la sesión ve lo que ve tu papel, así que termina la sesión al irte; y la página viene de la dirección de la versión online, usa la oficial. Mientras esté conectado, el bloqueo de la app en el móvil queda en pausa (el móvil solo muestra la pantalla de conexión, con «Terminar Sesión») y la app se bloquea en cuanto termina la sesión, desde cualquier lado y por cualquier motivo.

**¿Cómo enseño mis finanzas a alguien sin darle acceso a la casa?**
Con una Visita de Solo Lectura: Ajustes › Otras Casas y Compartir. Elige las áreas, si quieres ocultar importes o descripciones y cuántos días se abre. La app crea un archivo cifrado y una contraseña: envía el archivo y di la contraseña por otro medio. La otra persona lo abre en la app o en la versión online, sin instalar nada, y no puede cambiar nada. Lo que no compartas ni siquiera va en el archivo. Es una foto de ese día: no se actualiza y, una vez enviada, no se puede recuperar.

## Notificaciones

**¿Qué avisos puede dar la app cerrada?**
Plazos de contratos, garantías, vehículos y caducidades de la despensa; las comidas planificadas del día; y, si eliges un Día de Compras, un recordatorio con lo que hay en las listas y lo que falta reponer. Actívalos en Ajustes › Avisos con la App Cerrada, en el botón 🔔 de un plan de comidas o en el ⋯ de una lista de la compra. Cada móvil elige los suyos y, por defecto, la pantalla bloqueada no muestra detalles. Solo en el móvil (Android), no en la versión online.

## Ahorro

**¿SmollSpenda da asesoramiento financiero?**
No. SmollSpenda no es asesor financiero, de inversiones ni fiscal, ni contable ni abogado. La Salud Presupuestaria, el Ahorro Posible, las sugerencias y los consejos de la IA son cálculos automáticos e informativos, hechos solo con lo que registras: pueden estar equivocados o incompletos y no conocen toda tu situación. Tú decides qué hacer; para decisiones importantes (créditos, inversiones, impuestos, contratos), consulta a un profesional cualificado. Los Términos de Uso lo explican en detalle.

**Ya tengo un ahorro. ¿Cómo lo vinculo a un plan con objetivo?**
En Cuentas y Tarjetas, en la hucha, pulsa “Crear Plan”. El plan se abre ya vinculado a esa cuenta: indicas el objetivo y el plazo (el importe mensual es opcional). Lo que ya hay cuenta enseguida para el objetivo.

**¿Puedo parar un plan sin perder lo que he juntado?**
Sí: “Interrumpir” detiene la transferencia mensual, pero la cuenta y el importe quedan como están. “Retomar” continúa desde el importe actual, sin contar los meses parados como retraso. “Cancelar Plan” es lo que cierra el plan y pregunta adónde va el dinero.

**¿Cómo sugiere la app dónde ahorrar, sin IA?**
En Ahorro (pantalla de inicio → tarjeta 💡) la app usa solo cálculos hechos en tu móvil, sobre los últimos 12 meses completos: categorías que subieron (frente al mismo período del año pasado o a la media anterior), topes para los mayores gastos flexibles, contratos que conviene comparar (energía, comunicaciones, seguros, banco), suscripciones y duplicados, gasolinera más barata, desperdicio de la despensa, objetivo de alimentación y cambios de proteína. Cada medida muestra el ahorro estimado por mes y por año.

**¿Qué son las categorías esenciales, flexibles y protegidas?**
La app clasifica cada categoría por palabras y puedes corregirlo en Ahorro → Esencial, Flexible o Protegida. Solo las flexibles reciben sugerencias de recorte; las esenciales (alquiler, agua, luz, salud, supermercado…) solo reciben sugerencias de comparación de precio o proveedor; las protegidas (diezmos, ofrendas, misiones) nunca se tocan. Solo guardamos tus correcciones.

**¿Cómo funciona el cambio de proteína?**
Con los artículos de los tickets (la app los lee o pegas el texto) calcula cuánto gastas al mes en carne roja, cerdo, aves, charcutería, pescado, conservas, huevos y legumbres y cuánto cuestan 100 g de proteína de cada uno. Propone cambiar una parte (25 %, o 35 % si eliges «Ahorrar Más») por una fuente más barata con la misma proteína y muestra kilos y euros. Puede poner los artículos en la lista de la compra. Respeta tu prioridad alimentaria y las dietas activas. Sin tickets leídos, usa precios de referencia aproximados, marcados como «ref.».

**¿Cómo defino objetivos y veo el resultado de las medidas?**
En Ahorro → Objetivos defines cuánto quieres ahorrar al mes y/o el presupuesto de alimentación, y la prioridad alimentaria (equilibrar, ahorrar más o comer más sano). Al pulsar «Lo Aplicaré» (o «Fijar Tope») la app guarda la media de ese mes y, en los meses siguientes, muestra cuánto ahorras realmente en Medidas aplicadas.

**¿Cómo uso la IA para consejos de ahorro y qué se le envía?**
Es opcional y empieza desactivada. Un administrador la activa en Ajustes → Inteligencia artificial → Lo que SmollSpenda Permite (Asesor de Ahorro), la persona necesita los permisos «Usar IA» y «Movimientos y finanzas», y el dispositivo necesita una cuenta de IA (nivel Lite o IA+). Eliges el rigor (Básico, Detallado, Máximo solo en IA+) y puedes ver exactamente lo que se enviará antes de pedir: solo números agregados y nombres de categorías, suscripciones y artículos, nunca nombres de personas, NIF, IBAN ni notas. La IA puede pedir más datos: respondes y la respuesta entra en el análisis siguiente.

**¿Qué datos mejoran las sugerencias?**
Más meses de movimientos (con 12, compara con el mismo período del año pasado), tickets del supermercado con los artículos leídos, litros en los repostajes, suscripciones seguidas en Contratos, un objetivo definido y las categorías bien clasificadas. La sección «Para Sugerencias Más Completas» dice qué falta en cada momento.

## Planes

**¿Los planes de dieta son asesoramiento médico o nutricional?**
No. Los planes de comidas y de dieta combinan recetas de la biblioteca de la app según las fechas, las personas y el objetivo que eliges; no conocen tu salud ni calculan calorías o nutrientes por persona. Son sugerencias generales y automáticas, no asesoramiento médico, nutricional ni dietético. Con enfermedad, alergias o intolerancias, embarazo, niños y adolescentes u objetivos de peso, consulta a un médico o nutricionista antes de seguir un plan.

**¿Para qué sirve la Agenda?**
La Agenda es el calendario de comidas de la casa: muestra, día a día y por comida (desayuno, almuerzo, merienda, cena), lo que está planeado cocinar, de 7 días atrás a 21 por delante. Se alimenta de planes de comidas, planes de dieta y recetas agendadas a mano en la Despensa. Al agendar, los ingredientes que faltan van a la lista de la Compra; “Cociné” da de baja en la despensa.

**¿Cómo funciona la Agenda general?**
Muestra en un solo calendario comidas, contratos, garantías, vehículos, créditos, saldos de tarjeta a punto de caducar, cuentas fijas y tus recordatorios. Navegas por mes y por año (« ‹ › »), filtras por tipo y tocas un día para ver solo lo que hay. Solo las comidas y los recordatorios se guardan; lo demás se calcula al momento con los datos que ya tienes, por lo que no ocupa espacio. _(en la app hay un esquema)_

**¿Cómo exporto la agenda al calendario del móvil?**
En la Agenda, en «Exportar y Sincronizar con Calendarios»: elige los tipos y descarga un .ics único o uno por tipo, y ábrelo con Google, Outlook o Apple Calendar. Con carpeta de la casa puedes publicar los calendarios y dejar que se actualicen solos. Los archivos no están cifrados, por lo que salen con títulos genéricos salvo que actives los detalles.

**¿Puede un recordatorio familiar aparecer en los avisos de Inicio?**
Sí. En Planes → Agenda, toca Recordatorio (una cita médica, un día de compras, una oferta…), elige la fecha, opcionalmente la hora y la repetición, y en «Aviso en Inicio» con cuántos días de antelación debe aparecer (el mismo día, 1, 2, 3, 7, 14 o 30 días). Desde entonces y hasta el día aparece en los avisos de Inicio, con ✕ para ocultarlo un tiempo; cada persona puede desactivar los avisos de Recordatorios en sus ajustes de avisos. Los recordatorios se sincronizan con la casa como los demás registros y, con las notificaciones activadas, el teléfono te avisa el mismo día que elegiste.

**¿Qué pasa con la lista de la compra cuando planifico comidas?**
Al aprobar un plan de comidas o una dieta, la app suma a la lista solo lo que falta en la despensa. Si el producto ya estaba en la lista, tu cantidad se queda y se suma la del plan (2 kg + 550 g = 2,55 kg). Si cambias, quitas o dejas libre una comida, o terminas el plan, sale de la lista solo la parte que era para ella. Si ya hay comidas programadas esos días, la app pregunta si quieres mantenerlas o sustituirlas.

**¿Cómo creo un plan de comidas?**
En Planes → Comidas, toca “Nuevo Plan de Comidas”. Elige cuándo empieza, la duración, las comidas, quién come y de dónde salen los ingredientes, y toca “Ver Propuesta”. Ves la propuesta antes de programar nada; “Aprobar y Programar” la programa. Si esos días ya tienen comidas, puedes “Sustituir Todas”, “Mantener Todas” o “Elegir Una a Una”.

**¿Cómo creo un plan de dieta?**
En Planes → Dieta, toca “Nueva Dieta”. Elige el objetivo y el tipo de dieta, los días y quién la sigue; en “Alergias y Restricciones” marcas alergias e intolerancias. Revisa la propuesta y apruébala. Después responde en la tarjeta de la dieta si la seguiste y la app ajusta las comidas siguientes.

**¿Cómo cambio una receta?**
Toca la comida en la propuesta, en la tarjeta del plan o en la Agenda. Se abre la receta con los ingredientes que tienes (✓) y los que faltan (○). En “Cambiar por Otra”, toca la receta que prefieras; cada una dice cuántos ingredientes faltan. La lista de la compra se actualiza.

**¿Qué hace el “Día Libre” de una dieta?**
Sirve para cumpleaños, visitas o cenar fuera. En la tarjeta de la dieta toca “Día Libre”, elige el día y todo el día o una sola comida, y “Dejar Libre”. Esas comidas salen de la dieta y de la lista de la compra. Para deshacer, toca la ✕ de ese día en “Días Libres”.

## Ajustes

**¿Dónde está cada ajuste?**
Los Ajustes están agrupados por lo que quieres hacer, con un bloque por grupo: toca un bloque para ver solo sus opciones (la flecha ← de arriba, o el gesto de volver, regresa a los bloques; la búsqueda mira en todos); cada función tiene un solo sitio. Casa y Personas: la casa y el horario de comidas, personas, miembros, propiedad, vehículos, otras casas y compartir. Aspecto y Avisos: idioma, tema, tamaño del texto y avisos. Categorías y Reglas: rúbricas, etiquetas, diezmo e IRS. Funciones Inteligentes: IA y tickets. Seguridad y Acceso: bloqueo de la app, confirmación de acciones de administrador y quién ve las finanzas. Sincronización y Dispositivos: Conectar un Aparato (añadir un teléfono, tableta u ordenador) y Sincronización (destinos, modo sin conexión e intercambio por archivo). Copias y Recuperación: si tus datos están protegidos, Hacer Copia Ahora, Restaurar una Copia y Perdí un Móvil. Actualizaciones de la App: versión y actualizaciones. Avanzado: borrar datos.

## Gasto

**¿Cómo registro una propina?**
En un gasto de restaurante, peluquería o barbería, bienestar, taller o taxi, toque Propina e introduzca el valor que dio (ya incluido en el total pagado). Ese valor cuenta en Generosidad y el resto queda en la categoría del gasto.

## Borrar y Restablecer

**¿Puedo borrar solo una parte de los datos?**
Sí. En Ajustes → Avanzado → Restablecer y Borrar Datos eliges dónde (Solo en este móvil (local) o Datos de la casa (cada sección por separado)) y después la sección (por ejemplo solo la Despensa o solo los Gastos). Antes de borrar, la app guarda una copia; cada sección muestra lo que deja de existir y dónde aún puede haber copias.

**¿Cuál es la diferencia entre borrar en local y borrar la casa?**
Local solo afecta a este teléfono (útil si una actualización sale mal). Los datos de la casa se borran para todos los miembros, dentro de lo que permite el rol de cada uno. Solo el administrador puede borrar la casa entera. _(en la app hay un esquema)_

**¿Qué es el borrado forzado?**
Para emergencias (teléfono perdido, persona que dejó la casa). El administrador marca el destino y, cuando cada teléfono sincroniza, borra todo solo sin preguntar. Los teléfonos apagados solo borran cuando vuelvan a conectarse; las copias exportadas no se borran.

**¿Quién puede borrar qué?**
Apariencia, bloqueo e IA: todos, solo en su móvil. Secciones de la casa: gestor y administrador. Roles, lo que ve cada persona, quién ve las finanzas, quién usa la app y borrar la casa para todos: solo el administrador. La app oculta lo que tu rol no permite y lo rechaza igualmente.

## Etiquetas

**¿Cómo cambio el nombre o borro una etiqueta?**
En Ajustes → Etiquetas (gestor y administrador). Cambiar el nombre lo cambia en todos los registros y miembros. Borrar quita la etiqueta de todos los registros; los códigos internos nunca se reutilizan.

## Listas Compartidas

**¿Qué pasa si la otra casa borra la lista?**
Si la casa que creó la lista borra todo, la otra casa es avisada en la próxima sincronización: en el borrado normal la lista queda solo en ella; en el forzado se elimina. Hace falta que la carpeta común sea accesible.

## Diagnóstico

**Algo no funciona. ¿Cómo envío los detalles para resolverlo?**
Al final de esta Ayuda está Diagnóstico. Toca Copiar Informe y pégalo en un mensaje, o Guardar Archivo para enviarlo adjunto. El informe tiene la versión, el dispositivo, el espacio usado, el estado del arranque y de la sincronización y los últimos errores. No lleva contraseñas, claves, PIN, nombres, importes ni direcciones, así que puedes compartirlo sin problema. Léelo antes de enviar si quieres.

## Saldo Real

**¿Cómo se calcula el saldo real?**
Banco + efectivo (las otras monedas con el cambio que indiques; sin él, los dólares cuentan 1 a 1 y el resto queda fuera) + lo que falta cobrar este mes. Los lugares del efectivo son opcionales y solo sirven para contar dónde está. _(en la app hay un esquema)_

## Copias y Recuperación

**¿Dónde están las copias y la recuperación?**
En Ajustes → Copias y Recuperación, todo en el mismo sitio: el estado de la protección con Hacer Copia Ahora (archivo y destinos a la vez), Restaurar una Copia (copias automáticas, un archivo, la caja fuerte o la copia de otro miembro) y Perdí un Móvil. Borrar datos no borra copias ya hechas.

## SmollSpeak

**¿Qué es SmollSpeak?**
Es el lenguaje de la app: cada pantalla, tarjeta, botón y movimiento tiene un nombre que no cambia con el idioma ni con la versión, por ejemplo accounts/bank. Sirve para decir a otra persona, o a una IA, exactamente dónde está algo. Pega uno de esos nombres en la búsqueda de esta Ayuda y la app abre el lugar; también puedes escribir las palabras, por ejemplo «cartera». Exportar Skill crea un archivo que enseña estos nombres a una IA (Claude u otra compatible con Agent Skills). La skill no lleva datos del hogar. Después de actualizar la app, expórtala de nuevo para que conozca las novedades.

**Las cuentas no cuadran: ¿cómo envío los datos para revisarlos?**
En Ayuda, en SmollSpeak, toca Guardar Informe y envía el archivo a quien lo vaya a revisar, por ejemplo con el extracto del banco. El informe dice la versión de la app y explica cada campo, así que se sigue entendiendo más adelante. Lleva personas, cuentas, tarjetas, reglas y movimientos; quedan fuera claves, PIN, contraseñas, números de tarjeta, sincronización, niños, comidas y salud. Si quien lo recibe no necesita los nombres, marca «Cambiar Nombres por Códigos» antes de guardar: los importes y las fechas se mantienen. Solo quien gestiona los ajustes ve este botón.

**Me enviaron un archivo de ajustes: ¿qué hace?**
Trae las correcciones que alguien, o una IA, preparó a partir de tu informe. En Ayuda, en SmollSpeak, toca Abrir Archivo de Ajustes. La app muestra cada corrección con lo que hay ahora y cómo quedará, y cuánto cambian los saldos. No toca nada hasta que pulses el botón para hacerlas, y es todo o nada: si una ya no sirve, porque el movimiento cambió después del informe, no se hace ninguna. El mismo archivo no entra dos veces. Deshacer queda en el mismo sitio hasta que apliques otro archivo, en el móvil donde lo aplicaste. Solo los administradores y gestores que ven las finanzas tienen este botón.

## Actualizaciones

**¿Cómo actualizo la app sin conectarme a internet?**
Descarga el archivo nuevo (.apk) en otro sitio, pásalo al teléfono y elígelo en Modo sin Conexión → Actualizar la App Manualmente. La app compara versiones, te dice si puedes instalar encima o debes hacer copia y restauración, y abre el instalador de Android. Tus datos se conservan.

**¿Puedo instalar una actualización encima o tengo que hacer copia y restaurar?**
En Ajustes → Actualizaciones de la App → Actualizar la App Manualmente, la app te dice si el archivo sirve. Por regla se instala encima; solo cuando tu versión es muy antigua, o al saltar varias versiones principales, es mejor copiar y restaurar. En cualquier caso, la app convierte sola los datos antiguos a la nueva arquitectura y guarda antes una copia de seguridad.

## Primeros Pasos

**¿Existe un asistente de primera configuración?**
Sí. En una instalación nueva la app abre un asistente breve: idioma y moneda, ejemplos o empezar vacío, tu nombre y las demás personas del hogar, dónde se guardan los datos (solo en el teléfono, sincronizados o 100 % sin conexión), un primer paso y un tutorial básico. Puedes saltarlo y revisarlo cuando quieras en Ayuda → Asistente de Configuración. Si la app se cierra a mitad, el asistente vuelve a abrirse hasta que lo termines u omitas.

**¿Qué es la tarjeta Primeros Pasos en Inicio?**
Tras el asistente de configuración, Inicio muestra tres pasos: registrar un movimiento, crear la lista de compras y añadir un contrato o factura. Cada uno abre la pantalla correcta, se marca al terminar y la tarjeta desaparece cuando están los tres. Ocultar la quita antes. En el Modo Simple se omite el paso del contrato.

**¿Qué es el Modo Simple?**
Un modo opcional que deja Inicio y la barra inferior solo con Movimientos, Listas, Despensa y Finanzas, más alertas, Ajustes y Ayuda. Cuentas y Tarjetas, Diezmos, Contratos, Planes y las tarjetas extra de Inicio solo se guardan aparte, no se borran: los datos siguen sincronizando, los formularios funcionan y una alerta o un enlace aún los abre. Se elige en el asistente o en Ajustes. Mostrar Todo en Inicio lo desactiva.

**¿Puedo usar SmollSpenda en el navegador?**
Sí. La versión online está en ismaelmatoso.github.io/smollspenda-app y complementa la app del móvil: sirve para probar, para enviar datos del ordenador al servidor del hogar o para explicar la app a alguien. En la primera visita eliges el idioma (viene ya el del navegador) y una de tres entradas: Primera Vez (explicación corta), Modo Demo (familia inventada para practicar) o Ya Uso SmollSpenda. El idioma se cambia cuando quieras con el botón 🌐. Los datos quedan solo en ese navegador, así que guarda una copia de seguridad (Ajustes, Datos). Online no aparece lo que necesita la app Android: bloqueo con huella, alertas con la app cerrada, actualizaciones, Modo Offline y Google Drive, OneDrive y Dropbox; la sincronización funciona con servidores WebDAV o S3 que permitan el sitio (CORS). También sirve para abrir una Visita de Solo Lectura que te enviaron.

**¿Puedo probar la app sin mis datos?**
Sí, en la versión online: Modo Demo. Abre un hogar aparte con una familia inventada, meses de movimientos, contratos, un plan de ahorro y planes de comidas y de dieta. Sirve para practicar o para explicar la app a alguien. No sincroniza, no usa IA y tu hogar queda intacto. Reiniciar Demo crea datos nuevos; Salir del Modo Demo vuelve a tu hogar. También está en Ajustes, Versión Online.

## Palabras Usadas en la App

**¿Qué es una hucha?**
Un sobre dentro de una cuenta para reservar dinero para un objetivo, como vacaciones o impuestos. El dinero sigue en la cuenta; la hucha solo lo marca como reservado, así que nunca cuenta como ingreso ni gasto.

**¿Qué es la línea de flotación?**
El nivel desde el que parte tu dinero: lo que tenían las cuentas antes del primer movimiento. La estimación de lo que queda es la línea de flotación más el flujo desde entonces (ingresos menos gastos). Las huchas y la línea de flotación quedan fuera de ingresos y gastos.

**¿Qué significa Recurrentes por Registrar?**
Movimientos que se repiten cada mes, como el alquiler, suscripciones o la transferencia mensual de un plan. Cada mes esperan ahí para que ajustes el día y el importe y luego los registres como movimientos reales.

## Pantalla Ocupada y Pistas

**¿Por qué se oscurece la pantalla y qué hace el icono de arriba?**
Cuando una acción tarda (sincronizar, restaurar, leer un ticket o extracto), la pantalla se oscurece y muestra un indicador para bloquear toques por error; vuelve sola al terminar, o a los 45 s con un aviso. Un segundo toque en el mismo botón en menos de medio segundo se ignora. Mantén pulsado un botón para ver el nombre de su función. El icono de arriba solo aparece cuando hay algo que saber: ↻ trabajando, ⏸ destino en espera, ! fallo; púlsalo para abrir los ajustes de sincronización. Cuando hay una versión nueva, el aviso de Inicio tiene el botón Actualizar Ya; mientras se descarga, la pantalla se oscurece y dice “Actualizando…” hasta que se abre el instalador de Android. Toca el icono para ver qué destino falló y por qué; después abre los destinos de sincronización en Ajustes.

## Apariencia

**¿Cómo elijo la fecha de hoy rápidamente?**
Toca cualquier campo de fecha: se abre un calendario con el botón «Hoy». Tócalo y la fecha pasa a ser la de hoy; «Borrar» vacía el campo y «Cancelar» (o el botón Atrás) cierra sin cambiar nada. En el formulario de movimientos, «Hoy» también cambia al mes actual.

**¿El tamaño de letra sigue al del móvil?**
Sí, hasta que elijas otro. En Ajustes › Apariencia › Tamaño del Texto, «Sistema» (la opción por defecto) sigue el tamaño de letra del móvil; elegir un tamaño lo fija, sea cual sea el del móvil. Para volver a seguir el móvil, toca «Sistema». Un título largo pasa a dos líneas en vez de cortarse.

**¿Pueden los botones mostrar solo iconos o solo texto?**
Mixto muestra icono y texto. Solo Iconos oculta el texto donde el icono basta (mantén pulsado un botón para ver su nombre). Solo Texto quita también los emojis delante de las palabras. El estilo de los iconos sigue el tema. Sí. En Ajustes › Apariencia › Iconos elige Solo Texto, Mixto o Solo Iconos. En Solo Iconos queda solo el icono; mantienen el texto el botón principal de cada pantalla (el que termina la tarea, el más llamativo), las confirmaciones, las pestañas y filtros y los botones que muestran un valor; mantén pulsado cualquier botón para ver qué hace. Cada tema tiene su trazo: Cyberpunk fino y con brillo, Kawaii grueso y redondo, Fantasía y Clean equilibrados. Las tarjetas de Inicio tienen imágenes propias en cada tema (Clean clásico, Cyberpunk tecnológico con neón, Kawaii tierno en una burbuja, Fantasía mágico); en Solo Texto mantienen el emoji.

**¿Cómo cambio el icono de la app? ¿Puedo combinar temas e iconos?**
En Ajustes → Apariencia, al final de la lista de temas, está “Icono de la App”. Activa “Cambiar el Icono con el Tema” para que el icono siga al tema, o desactívalo y elige cualquier icono de la lista (mix and match: por ejemplo el tema Cyberpunk con el icono Base). Cada icono tiene versión clara y oscura: en “Versión”, Automática usa la clara en modo claro y la oscura en los modos oscuro y OLED (o fuerza una de ellas). La vista previa muestra la app y la pantalla de inicio. En Android el icono de la pantalla de inicio cambia de verdad; en iPhone y en la versión web cambia solo dentro de la app y en la pestaña del navegador. Es un ajuste de este teléfono. Cada icono tiene versión clara y oscura: en Automática, el modo claro usa la clara y los modos oscuro y OLED usan la oscura. Puedes combinar cualquier tema con cualquier icono. En Android el icono de la pantalla de inicio también cambia (al salir de la app, para no cerrar nunca la pantalla abierta); en iPhone y en la versión web cambia solo dentro de la app y en la pestaña del navegador. _(en la app hay un esquema)_

**¿Puedo leer tickets en otro idioma?**
Sí. La lectura local reconoce tickets en portugués, inglés, español, francés, alemán, italiano, neerlandés, ucraniano y ruso, sea cual sea el idioma de la app. En otro idioma (chino, hindi, árabe, polaco, turco…) la app lo detecta por el texto, avisa y te deja confirmar el idioma; con la IA activada, lee el ticket en cualquier idioma. Una foto sin IA no se lee como texto: solo PDF o texto pegado.

**¿Cómo enseño palabras de otro idioma?**
Al leer un ticket, elige la categoría de una línea: la app guarda la palabra más característica de esa línea para el idioma del ticket y la reconoce la próxima vez. En Ajustes → Funciones Inteligentes → Tickets → «Palabras de los Tickets» ves, añades o quitas palabras por idioma. Tus palabras van por delante de las de origen y se comparten con el hogar.

**¿En qué idiomas está la app y cómo lo cambio?**
Português (Portugal), English (US), Español (España), Français, Deutsch, Italiano, Українська, Русский y Nederlands. En el primer arranque la app usa el idioma del teléfono; si no es uno de estos, usa inglés. Para cambiarlo: Apariencia → Idioma. La app se recarga y tus datos se mantienen. Los nombres que ya guardaste (categorías, listas, artículos) no se traducen: son tuyos.

**¿Qué pasa con mis datos y planes si cambio de idioma?**
No se pierde nada: solo cambia el idioma de la pantalla. Lo que escribiste (nombres de listas, productos, planes, cuentas, notas) queda exactamente como lo escribiste. Los nombres que trae la app (categorías, recetas, ingredientes, horarios de comidas) y los textos que genera, como “Plan: Vacaciones” en las transferencias automáticas o el nombre por defecto de un plan de comidas o de dieta, pasan a verse en el nuevo idioma. Los movimientos ya registrados son historial y no se reescriben. Importes, fechas y moneda no cambian, solo cómo se muestran. En casa, cada persona puede usar su idioma en su móvil: nadie cambia ni traduce los datos de otra.

**¿Cómo cambio el país que se usa en las recetas y la IA?**
En Ajustes → Apariencia → País. Por defecto sigue el idioma (inglés → Estados Unidos, portugués → Portugal, etc.). Elige el país donde vives: la app se recarga y tus datos no se tocan. También puedes volver a «Automático».

**¿Cómo cambio la moneda (€, $, £, ¥, ₴, ₽, R$, Kz, CA$, A$, CHF, MX$, AR$, ₲)?**
En Apariencia → Moneda (o en el asistente inicial). Solo cambia el símbolo y el formato; los valores no se convierten. La elección es de este móvil.

**¿La apariencia es igual para todos en casa?**
La apariencia es de este dispositivo: cada persona del hogar elige la suya. Se aplica a toda la pantalla. Se guarda solo en este dispositivo. Los colores con significado se mantienen en todos los temas: verde ingresos, rojo gastos, azul y amarillo para huchas.

## Estado del Proyecto

**🐞 Dos Rotaciones de Clave a la Vez**
Si dos administradores rotan la clave de la familia exactamente a la vez, la lista de miembros puede diferir entre móviles. Es raro; rota de uno en uno y revisa la lista de miembros después.

**🐞 Aprobar Invitaciones Solo en el Móvil de Origen**
Si ese móvil está apagado o perdido, otro administrador aún no puede aprobar la solicitud. Crea una nueva invitación desde el móvil de otro administrador.

**🛠 Recordatorios de la Familia para Quien Solo Tiene Listas**
Planeado: quien solo usa las Listas verá en Inicio los recordatorios de la familia, aunque no tenga la agenda.

**🛠 Canal de Actualizaciones Beta (Opcional)**
Planeado, después de la versión 1: recibir versiones de prueba solo si quieres.

**🛠 Revisión de las Traducciones por Hablantes Nativos**
Planeado: hablantes nativos revisarán los 9 idiomas antes de la versión 1. Si encuentras un error de traducción, avísanos.
