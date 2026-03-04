# Changelog

## [Security Fix] - 2026-03-04

### Fixed

- Se corrigió la configuración de CORS para evitar permitir orígenes arbitrarios (`*`).  
  Ahora se valida el origen contra la lista definida en la variable de entorno `ALLOWED_ORIGINS`, mitigando la vulnerabilidad de **CORS misconfiguration** reportada por Fluid Attacks.

- Se endureció la configuración de seguridad del contenedor en Kubernetes Deployment:
  - Se ejecuta el contenedor como usuario no root (`runAsNonRoot`).
  - Se deshabilitó `allowPrivilegeEscalation`.
  - Se habilitó `readOnlyRootFilesystem`.
  - Se eliminaron capacidades Linux innecesarias (`capabilities.drop: ALL`).
  - Se habilitó `seccompProfile: RuntimeDefault`.

  Estos cambios mitigan el riesgo de **excesive container privileges** reportado por el escáner de seguridad.

- Se mitigó la vulnerabilidad **211 - Asymmetric Denial of Service (ReDoS)** actualizando dependencias vulnerables y ajustando el árbol de dependencias para utilizar versiones seguras.

### Impact

- No afecta la comunicación interna del servicio (Pub/Sub, microservicios o llamadas sin header `Origin`).
- Mejora la postura de seguridad del microservicio cumpliendo lineamientos de DevSecOps.
- Reduce el riesgo de explotación por **Regular Expression Denial of Service (ReDoS)**.