# Arquitectura inicial de Elfuturo

## Objetivo
Aplicación web mobile-first, preparada para instalarse como PWA y evolucionar hacia una plataforma de inteligencia económica y tecnológica.

## Stack
- Next.js App Router + React
- TypeScript
- CSS responsive con sistema visual propio
- GitHub para control de versiones
- GitHub Actions para validación continua

## Módulos funcionales previstos
1. Economía global: inflación, tasas, divisas y actividad.
2. Mercados e inversiones: activos, sectores y oportunidades.
3. IA y tecnología: modelos, semiconductores, robótica y computación.
4. Energía e infraestructura: generación, almacenamiento y redes.
5. Empresas y sectores emergentes.
6. Radar de noticias y tendencias.
7. Análisis: impacto, escenarios, riesgos y oportunidades.

## Flujo editorial y de análisis
1. Recopilación con fuente, URL y fecha.
2. Análisis de contexto e impacto.
3. Verificación independiente y clasificación de confianza.
4. Registro y distribución de resultados.
5. Supervisión de Roberto (operaciones) y Julito (dirección).

Los ciclos de 30 minutos son un objetivo de automatización futuro; no están activos en esta versión.

## Modelo mínimo de un dato
- title: título
- source_name: nombre de la fuente
- source_url: enlace original
- published_at: fecha de publicación
- collected_at: fecha de recopilación
- category: categoría
- summary: síntesis
- classification: hecho, estimación u opinión
- confidence: nivel de confianza y justificación

## Seguridad
- Nunca guardar tokens, claves API ni credenciales en el repositorio.
- Las integraciones futuras deben usar variables de entorno y secretos de GitHub.
- Los datos deben conservar procedencia y marcas temporales.

## Hoja de ruta
- [x] Repositorio y documentación inicial.
- [x] Panel responsive de presentación y navegación por secciones.
- [x] Manifiesto PWA inicial.
- [ ] Integrar fuentes de noticias y datos económicos.
- [ ] Persistencia y trazabilidad de información.
- [ ] Autenticación y roles de equipo.
- [ ] Alertas y reportes automatizados.
- [ ] Ciclos de análisis cada 30 minutos.
- [ ] Oficina virtual 3D interactiva.
- [ ] Pruebas automatizadas y despliegue continuo.
