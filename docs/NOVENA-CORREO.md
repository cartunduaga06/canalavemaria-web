# Novena gratuita por correo

El titular autorizó el 25-dic-2026 pedir el correo para enviar la novena. Estos textos son borradores: los revisa un abogado antes de publicarlos.

## Cómo funciona

1. La persona escribe su correo en `/novena/` y marca la casilla obligatoria.
2. El formulario se envía a Brevo sin JavaScript. Hay un formulario y una lista por idioma.
3. Brevo pide confirmar el correo (doble confirmación).
4. Al confirmar, llega el correo final con el PDF.

Los PDF no se publican en la web. El correo final los enlaza desde un archivo compartido fuera del sitio (por ejemplo, Google Drive con enlace), porque la ayuda de Brevo no confirma que ese correo admita adjuntos. Quien reciba el enlace podrá compartirlo.

## Conectar Brevo

En cada formulario (portugués y español):

1. Crear dos atributos booleanos: `ACEPTA_NOVENA` y `ACEPTA_NOVEDADES`.
2. Crear el formulario con correo y dos casillas, elegir su lista y activar la doble confirmación y el correo final.
3. Redirigir tras el envío a `/novena/revisa-tu-correo/` y tras confirmar a `/novena/correo-confirmado/`.
4. En «Compartir», elegir «HTML simple» y copiar solo la dirección de `action` a `_data/novena.yml`.
5. Comparar los nombres de los campos con los de `_includes/novena-formulario.html` y ajustarlos si Brevo usa otros.
6. Hacer una inscripción de prueba en cada idioma y comprobar que llega el PDF, que se guardan las dos respuestas con su fecha y que funciona la baja.

El correo semanal se envía solo a contactos con `ACEPTA_NOVEDADES` = sí.

## Antes de publicar

- [ ] Responsable de los datos confirmado en `_data/novena.yml`.
- [ ] Un abogado revisa la política, las casillas y si se puede exigir el correo (Colombia y Brasil).
- [ ] Sección `id="lista-de-correo"` en `privacidad/index.html`, con el texto definitivo del titular.
- [ ] Un sacerdote revisa la novena y un católico brasileño revisa el portugués.
- [ ] Prueba completa en los dos idiomas.

El validador falla si se rellena `accion` sin responsable o sin esa sección.

## Borrador de la política (español)

**Lista de correo de la novena**

- **Responsable:** [nombre completo], [domicilio y dirección], [correo], [teléfono].
- **Datos:** correo electrónico, idioma, respuestas a las casillas y fecha de la autorización. No pedimos intenciones de oración, datos de salud ni edad exacta.
- **Dato sensible:** pedir una novena puede revelar convicciones religiosas. Nadie está obligado a autorizar su uso.
- **Finalidad:** enviar la novena. Solo si se marca la segunda casilla, enviar también una oración semanal y novedades de Ave María, incluidos productos y membresías.
- **Encargado:** Brevo guarda la lista y envía los correos. No vendemos los datos.
- **Derechos:** conocer, actualizar, corregir y suprimir los datos, pedir prueba de la autorización y revocarla. Se ejercen escribiendo a [correo] o con el enlace de baja de cada mensaje.
- **Consultas y reclamos:** [plazos y procedimiento, por definir con el abogado]. También se puede acudir a la Superintendencia de Industria y Comercio en Colombia o a la ANPD en Brasil.
- **Conservación:** hasta que la persona se dé de baja o pida la supresión. [Plazo para quien solo pidió la novena, por definir.]
- **Edad:** solo para mayores de 18 años.
- **Vigencia:** desde [fecha].

## Rascunho da política (português)

**Lista de e-mails da novena**

- **Responsável:** [nome completo], [endereço], [e-mail], [telefone].
- **Dados:** e-mail, idioma, respostas às caixas de seleção e data da autorização. Não pedimos intenções de oração, dados de saúde nem idade exata.
- **Dado sensível:** pedir uma novena pode revelar convicções religiosas. Ninguém é obrigado a autorizar o uso.
- **Finalidade:** enviar a novena. Somente se a segunda caixa for marcada, enviar também uma oração por semana e novidades do Ave María, incluindo produtos e assinaturas.
- **Operador:** a Brevo guarda a lista e envia os e-mails. Não vendemos os dados.
- **Direitos:** confirmar o tratamento, acessar, corrigir e eliminar os dados e revogar o consentimento, escrevendo para [e-mail] ou pelo link de cancelamento de cada mensagem.
- **Reclamações:** também é possível procurar a ANPD.
- **Conservação:** até o cancelamento ou o pedido de eliminação. [Prazo para quem só pediu a novena, a definir.]
- **Idade:** somente para maiores de 18 anos.
- **Vigência:** a partir de [data].

## Correos

### 1. Confirmación

**ES · Confirma tu correo para recibir la novena**

> Hola. Pediste la Novena a la Virgen María del canal Ave María. Pulsa el botón para confirmar tu correo y te la enviamos.
>
> [Confirmar mi correo]
>
> Si no la pediste, ignora este mensaje.

**PT · Confirme seu e-mail para receber a novena**

> Olá. Você pediu a Novena a Nossa Senhora do canal Ave María. Toque no botão para confirmar seu e-mail e nós a enviaremos.
>
> [Confirmar meu e-mail]
>
> Se você não pediu, ignore esta mensagem.

### 2. Entrega

**ES · Tu novena a la Virgen María**

> Aquí tienes tu novena. Son nueve días, con letra grande, para leer en el celular o imprimir.
>
> [Abrir la novena]
>
> Empieza hoy, en un momento tranquilo. Si un día no puedes rezar, no te angusties: sigue donde quedaste.
>
> Canal Ave María

**PT · Sua novena a Nossa Senhora**

> Aqui está a sua novena. São nove dias, com letra grande, para ler no celular ou imprimir.
>
> [Abrir a novena]
>
> Comece hoje, em um momento tranquilo. Se um dia não conseguir rezar, não se aflija: continue de onde parou.
>
> Canal Ave María

### 3. Día 3 (solo con la segunda casilla)

**ES · ¿Qué preocupación le estás entregando a María?**

> No hace falta que nos la cuentes. Díselo a ella, con tus palabras.
>
> «Madre, tú conoces lo que llevo en el corazón. Preséntaselo a Jesús y enséñame a confiar. Amén.»
>
> [Rezar con el video de hoy]

**PT · Que preocupação você está entregando a Maria?**

> Não é preciso nos contar. Diga a ela, com as suas palavras.
>
> «Mãe, tu conheces o que levo no coração. Apresenta-o a Jesus e ensina-me a confiar. Amém.»
>
> [Rezar com o vídeo de hoje]

### 4. Día 9 (solo con la segunda casilla)

**ES · Terminaste la novena**

> Gracias por rezar con nosotros. Tal vez tu problema sigue ahí, pero no lo llevas solo.
>
> Si quieres seguir, cada día rezamos el Rosario en el canal.
>
> [Rezar el Rosario]

**PT · Você terminou a novena**

> Obrigado por rezar conosco. Talvez o seu problema continue aí, mas você não o carrega sozinho.
>
> Se quiser continuar, rezamos o Terço todos os dias no canal.
>
> [Rezar o Terço]

Todos llevan al final el nombre y la dirección del responsable y el enlace de baja.
