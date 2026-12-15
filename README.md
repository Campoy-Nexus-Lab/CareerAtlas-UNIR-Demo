# Career Atlas · Equipo 3058 A

[Consultar la guía pública](https://campoy-nexus-lab.github.io/CareerAtlas-UNIR-Demo/#estado) · [Materiales](https://campoy-nexus-lab.github.io/CareerAtlas-UNIR-Demo/#materiales) · [Calendario](https://campoy-nexus-lab.github.io/CareerAtlas-UNIR-Demo/#fechas)

JobFit nació para ayudar a un familiar a encontrar vacantes y evolucionó hacia un prototipo de búsqueda y priorización. Career Atlas estudia si el respaldo documental revisado mejora la relevancia y la explicación de las recomendaciones frente al mismo método semántico sin ajuste.

## Piloto académico

- A calcula coincidencias de competencias con Jaccard.
- B compara textos por similitud semántica con SBERT.
- C parte de B y añade respaldo revisado. La falta de respaldo no reduce la puntuación base.

El corpus sintético congelado contiene tres perfiles y diez vacantes. A y B se ejecutaron y se comprobó que C reproduce B sin ajuste. Faltan dos revisiones independientes de las mismas 30 parejas, el dictamen de seis evidencias y la comparación mediante nDCG@5, Precision@5 y fidelidad. No hay una mejora demostrada.

## Colaboración

Las funciones son propuestas. Víctor revisaría R01 y Leandro R02. Juan Antonio coordinaría entregas, integración experimental e infraestructura. Cada persona solicita su paquete por canal privado. Tras cerrar su revisión puede solicitar [un módulo delimitado](https://campoy-nexus-lab.github.io/CareerAtlas-UNIR-Demo/#colaborar) y devolver una propuesta con motivo y prueba.

Son públicos el HTML, los estilos, el JavaScript y el ejemplo de práctica. El corpus, las claves, los paquetes reales, los juicios, el código experimental y los resultados permanecen privados. El checklist guarda marcas personales en el navegador.

Coordinación puede sustituir el mensaje de acceso de cada paquete en index.html por un enlace HTTPS estable del almacenamiento autorizado. Antes de publicar el enlace, comprobar que solo la cuenta asignada y coordinación pueden abrirlo. Probar la denegación con sesión cerrada y con otra cuenta. No usar enlaces abiertos, firmados con tokens o que revelen datos personales. Si no se verifica la restricción, conservar el mensaje de solicitud.

## Ejecución y alojamiento

Abrir index.html en un navegador moderno desde la carpeta que contiene atlas.css, atlas.js y ejemplo-publico.zip. No requiere instalación. Si el navegador limita el almacenamiento local o el portapapeles, utilizar la guía en Pages.

El 11 de diciembre de 2026 se reportó la validación de infraestructura Linux, Docker, PostgreSQL y aplicaciones de Nexus. Su disponibilidad actual requiere verificación. Career Atlas no está desplegado en ese servidor. El [plan futuro](https://campoy-nexus-lab.github.io/CareerAtlas-UNIR-Demo/#servidor) incluye aislamiento, base exclusiva, pruebas privadas, recuperación, dominio y HTTPS. El piloto de enero es independiente de ese plan.
