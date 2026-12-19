# 🔒 Guía de Seguridad UIXOM

## Panel administrativo y Cloudflare Access

**No desplegar hasta configurar y probar Cloudflare Access y revisar las dependencias de
producción.** La protección requiere configuración externa: el código por sí solo no activa
Cloudflare ni un segundo factor. En producción el backend se niega a arrancar sin ella.

### 1. Comprobar Hetzner sin cambiar nada

Conéctate por SSH al VPS y comprueba, desde el directorio real del proyecto:

```bash
docker ps --format 'table {{.Names}}\t{{.Image}}\t{{.Ports}}'
docker compose ps
sudo ss -lntp
sudo ufw status verbose
```

Si no utilizas Docker, revisa también `systemctl --type=service --state=running` y
`sudo nginx -T` (esta última salida puede contener datos privados). No compartas archivos de
entorno, cadenas de conexión, tokens ni la salida completa de configuraciones.
Confirma qué servicio atiende la web, el proxy y el backend, si existe un Mongo Express antiguo
en el puerto 8081 y qué base de datos se utiliza. Los contenedores antiguos no se eliminan por
quitar un servicio de Compose. No detengas ni elimines nada sin identificarlo y disponer de una
copia de seguridad comprobada.

### 2. Configurar Cloudflare

1. Confirma que el dominio utilizado está en Cloudflare y que sus DNS pasan por el proxy.
2. En **Zero Trust → Access controls → Applications**, crea una aplicación **self-hosted**.
   Añade todos los destinos siguientes a **la misma aplicación**, con el dominio real como
   prefijo. Para cada ruta raíz indicada con `/*`, añade tanto la raíz como la variante con
   `/*`: Cloudflare no considera que la segunda incluya la raíz.
   - `/login` y `/login/*`
   - `/dashboard` y `/dashboard/*`
   - `/requests` y `/requests/*`
   - `/users` y `/users/*`
   - `/profile` y `/profile/*`
   - `/api/auth` y `/api/auth/*`
   - `/api/users` y `/api/users/*`
   - `/api/requests` y `/api/requests/*`
   - `/api-docs` y `/api-docs/*`
3. La política debe permitir solo las identidades autorizadas y exigir MFA mediante el
   proveedor de identidad o MFA independiente de Access. El correo de cada identidad debe
   coincidir con el de su cuenta UIXOM. No utilices políticas `Bypass` o acceso para todos.
   Si se usa One-time PIN por correo, habilita MFA independiente con una aplicación
   autenticadora y exige ese método en la aplicación. Para registrar el autenticador,
   habilita App Launcher con una política limitada a las identidades autorizadas.
4. Repite los destinos para cualquier otro hostname activo, como `www`, o configura y comprueba
   una redirección al hostname protegido. Revisa también cualquier hostname separado de la API,
   como `api`, y evita aplicaciones solapadas con distintos AUD.
5. Copia el **Application Audience (AUD) Tag** y anota el dominio del equipo
   `https://<equipo>.cloudflareaccess.com`. No publiques tokens ni secretos.

El formulario público utiliza `/api/public/requests` y **no** debe estar cubierto por Access.
El endpoint anterior `/api/requests` sigue aceptando envíos a nivel de API para compatibilidad,
pero la política de Access debe proteger esa ruta en Cloudflare. El backend verifica la firma,
emisor, audiencia, caducidad y correo del token de Access para las rutas administrativas.
No protejas la ruta anterior mientras el formulario publicado aún la utilice: coordina
el cambio de frontend y política para no interrumpir el envío de solicitudes.

### 3. Variables y proxy

Configura en el entorno privado del backend:

```env
NODE_ENV=production
CF_ACCESS_ENABLED=true
CF_ACCESS_TEAM_DOMAIN=https://<equipo>.cloudflareaccess.com
CF_ACCESS_AUDIENCE=<aud-de-la-aplicacion>
MONGODB_URI=<uri-del-cluster-y-base-de-datos-confirmados>
JWT_SECRET=<secreto-aleatorio-unico>
```

No escribas valores reales en el repositorio ni los pegues en chats. Con Docker Compose las
variables se leen del entorno o del `.env` del directorio de Compose; `server/.env` local no
configura automáticamente el contenedor. Compose exige `MONGODB_URI` explícita y ya no
selecciona la base local por defecto. Confirma que la URI apunta a la base existente antes de
crear cuentas o desplegar. La base local es opcional, con perfil `local-db`; su volumen no se
debe borrar.

El frontend de producción usa la misma dirección de origen para `/api`. El Nginx de
`client/nginx.conf` reenvía `/api/` y `/api-docs` al backend interno; si Hetzner utiliza otro
proxy, hay que configurar y comprobar allí ese reenvío, preservando el encabezado
`Cf-Access-Jwt-Assertion`. No configures un `VITE_API_URL` que apunte al localhost del
navegador ni a un backend expuesto. Limita el origen a Cloudflare mediante Tunnel o reglas de
red verificadas; conserva un acceso SSH seguro antes de modificar el firewall. `TRUST_PROXY`
solo debe activarse tras comprobar los proxies y que el origen no puede recibir encabezados
falsificados directamente.

El Compose preparado publica el frontend solo en `127.0.0.1:8080` para evitar el conflicto
con el Nginx del servidor, que ocupa los puertos 80 y 443. Antes de desplegar, confirma que
el proxy real del VPS reenvía el sitio a esa dirección y que las llamadas a `/api` llegan
al backend actualizado; no supongas que su configuración coincide con este repositorio.
Compose pasa `TRUST_PROXY` al backend y lo deja desactivado por defecto. Mientras esté
desactivado, las peticiones que atraviesan el mismo proxy comparten un límite por IP.
No lo actives sin verificar y asegurar toda la cadena de proxies.

### 4. Crear el primer superadministrador

Tras confirmar la base de datos y tener una copia de seguridad, ejecuta en una terminal
interactiva del backend:

```bash
npm run seed:admin
```

En un contenedor Compose en ejecución: `docker compose exec backend npm run seed:admin`.
Introduce nombre, el mismo correo autorizado en Access y una contraseña de al menos 12
caracteres (máximo 72 bytes UTF-8); la entrada se oculta. No pases la contraseña como
argumento ni variable de entorno. El script no modifica cuentas existentes y se detiene si ya
hay un superadministrador. Los siguientes usuarios los crea un superadministrador desde el
panel; los clientes no pueden iniciar sesión en él.

#### Recuperar un superadministrador existente

Antes de recuperar una cuenta, confirma una copia de seguridad restaurable de Atlas, la
identidad autorizada en Access y que `MONGODB_URI` apunta al clúster y base correctos.
El script siguiente modifica una cuenta real; no lo ejecutes hasta verificar estos pasos:

```bash
npm run recover:admin
```

En Compose: `docker compose exec backend npm run recover:admin`. El script muestra el host
y la base conectados, pide confirmar el nombre de la base y busca exactamente un
superadministrador por su correo actual. Después solicita el nuevo correo, la contraseña
oculta y una confirmación explícita. Conserva el identificador, rol y estado de activación
de la cuenta; no crea usuarios. El nuevo correo debe coincidir con Access.

Cambiar la contraseña no invalida JWT ya emitidos. Antes de reabrir el panel, rota
`JWT_SECRET` en el entorno privado del backend y reinicia el servicio con el nuevo secreto;
esto cierra las sesiones de todos los usuarios. No compartas la URI, contraseñas ni secretos.

### 5. Verificación previa a publicar

- En una ventana privada, la página pública y el envío del formulario deben funcionar sin Access.
- Sin Access, `/login` y todas las rutas administrativas deben exigir identificación. Prueba
  también las raíces y subrutas enumeradas, incluidos hostnames alternativos.
- Una identidad no autorizada debe ser rechazada; la autorizada debe superar MFA y después
  iniciar sesión con su propia cuenta UIXOM.
- Sin un token válido de Access, la API administrativa debe responder `403`, incluso al
  intentar llegar al origen; prueba también un token caducado o de otra aplicación.
- Verifica que los puertos de backend, MongoDB y Mongo Express no sean accesibles desde
  Internet. El Compose actualizado enlaza backend y MongoDB local a loopback y no incluye
  Mongo Express; revisa por separado los servicios que ya estuvieran ejecutándose.
- Ejecuta las pruebas, `npm audit --omit=dev` en `server` y una revisión de seguridad. El
  limitador local es por IP y memoria de proceso: no sustituye a Access, MFA ni controles de
  red. Los JWT de la aplicación se almacenan actualmente en `localStorage`, por lo que también
  es necesario gestionar el riesgo XSS.

Referencias: [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/self-hosted-public-app/),
[rutas de aplicación](https://developers.cloudflare.com/cloudflare-one/access-controls/policies/app-paths/) y
[validación de JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/).

---

## ⚠️ ANTES DE HACER PUSH A GITHUB

### ✅ Checklist de Seguridad

Ejecuta este checklist **CADA VEZ** antes de hacer `git push`:

```powershell
# 1. Verificar seguridad automáticamente
.\scripts\verify-security.ps1

# 2. Verificar estado de Git
git status

# 3. Verificar que .env NO aparezca en el output
# Si aparece, DETENTE y ejecuta:
git rm --cached .env
```

---

## 🚨 PROBLEMAS CRÍTICOS Y SOLUCIONES

### Problema 1: `.env` Apareció en `git status`

**❌ NUNCA hagas esto:**
```bash
git add .env
git commit -m "Added env"  # ❌ PELIGRO
```

**✅ Solución:**
```powershell
# Remover del staging
git rm --cached .env

# Verificar que está en .gitignore
Get-Content .gitignore | Select-String "\.env"

# Si NO está, agrégalo:
Add-Content .gitignore "`n.env"
```

---

### Problema 2: Ya Hice Push con Credenciales

**🚨 ACCIÓN INMEDIATA:**

1. **Cambiar TODAS las credenciales expuestas:**
   - Contraseñas de MongoDB
   - JWT Secret
   - Contraseñas de email (App Passwords de Gmail)
   - API Keys

2. **Limpiar historial de Git:**
   ```powershell
   # Opción A: Reescribir historial (DESTRUCTIVO)
   git filter-branch --force --index-filter `
     "git rm --cached --ignore-unmatch .env" `
     --prune-empty --tag-name-filter cat -- --all
   
   # Opción B: BFG Repo Cleaner (MÁS SEGURO)
   # Descargar: https://rtyley.github.io/bfg-repo-cleaner/
   java -jar bfg.jar --delete-files .env
   git reflog expire --expire=now --all
   git gc --prune=now --aggressive
   
   # Forzar push
   git push origin --force --all
   ```

3. **Rotar secretos en producción:**
   - Regenerar JWT_SECRET: `openssl rand -base64 64`
   - Cambiar contraseñas de base de datos
   - Revocar y crear nuevas App Passwords de Gmail

---

## 📋 Variables de Entorno Seguras

### ✅ Archivo `.env.example` (PUEDE subirse a Git)

```env
# Valores de EJEMPLO - NO reales
MONGO_PASSWORD=your_password_here
JWT_SECRET=your_secret_here
SMTP_PASS=your_app_password_here
```

### ❌ Archivo `.env` (NUNCA subir a Git)

```env
# Valores REALES - NUNCA en Git
MONGO_PASSWORD=XkT9mP2vL8nQ4wR7
JWT_SECRET=a8c9e3f1b2d4...
SMTP_PASS=abcd efgh ijkl mnop
```

**Regla de oro:** Si tiene credenciales REALES → `.gitignore`

---

## 🔐 Generar Secretos Seguros

### JWT Secret (64 caracteres base64)

```powershell
# PowerShell
[Convert]::ToBase64String((1..64 | ForEach-Object { Get-Random -Maximum 256 }))

# Linux/Mac
openssl rand -base64 64

# Node.js
node -e "console.log(require('crypto').randomBytes(64).toString('base64'))"
```

### Contraseñas MongoDB (32 caracteres)

```powershell
# PowerShell
-join ((48..57) + (65..90) + (97..122) | Get-Random -Count 32 | ForEach-Object {[char]$_})

# Linux/Mac
openssl rand -base64 32
```

### Gmail App Password

1. Ir a: https://myaccount.google.com/apppasswords
2. Seleccionar "Mail" y "Other (Custom name)"
3. Nombre: "UIXOM Production"
4. Click "Generate"
5. Copiar el password de 16 caracteres

**⚠️ IMPORTANTE:** Si expusiste un App Password, **revócalo inmediatamente** y genera uno nuevo.

---

## 🛡️ Protección de Archivos

### `.gitignore` Esencial

```gitignore
# Variables de entorno
.env
.env.local
.env.*.local
.env.production
.env.development

# Mantener ejemplos
!.env.example
!.env.production.example

# Credenciales
credentials/
secrets/
*.pem
*.key
*.crt

# Backups con datos sensibles
backups/
*.dump
*.sql
*.tar.gz
```

### `.dockerignore` Esencial

```dockerignore
# Variables de entorno
.env
.env.*
!.env.example

# Credenciales
credentials/
secrets/
*.pem
*.key

# Git (no necesario en imagen)
.git
.github
```

---

## 📊 Verificación Pre-Push

### Script Automático

```powershell
# Ejecutar ANTES de cada push
.\scripts\verify-security.ps1
```

**El script verifica:**
- ✅ `.env` NO está en Git
- ✅ `.gitignore` contiene `.env`
- ✅ No hay credenciales en código
- ✅ Archivos `.example` existen
- ✅ `.dockerignore` está configurado

---

## 🚀 Workflow Seguro

### Desarrollo Local

```powershell
# 1. Crear .env desde ejemplo
Copy-Item .env.example .env

# 2. Editar con credenciales LOCALES
notepad .env

# 3. Verificar que NO esté en Git
git status  # .env NO debe aparecer

# 4. Trabajar normalmente
git add .
git commit -m "New feature"

# 5. Verificar seguridad
.\scripts\verify-security.ps1

# 6. Push seguro
git push
```

### Despliegue a Producción

```bash
# 1. En servidor VPS, crear .env.production
cp .env.production.example .env.production

# 2. Generar secretos ÚNICOS
openssl rand -base64 64  # JWT_SECRET
openssl rand -base64 32  # MONGO_PASSWORD

# 3. Editar .env.production con valores seguros
nano .env.production

# 4. El archivo .env.production SOLO existe en el servidor
# NUNCA se sube a Git
```

---

## 🔍 Auditoría de Seguridad

### Verificar Historial de Git

```powershell
# Buscar .env en historial
git log --all --full-history -- .env

# Buscar credenciales en commits
git log -p -S "SMTP_PASS" --all

# Ver archivos en último commit
git ls-tree -r HEAD --name-only
```

### Verificar Archivos Trackeados

```powershell
# Listar todos los archivos en Git
git ls-files

# Buscar archivos sensibles
git ls-files | Select-String "\.env$"
git ls-files | Select-String "credentials"
git ls-files | Select-String "\.pem$"
```

---

## 📞 Recursos Adicionales

### Si Expusiste Credenciales

1. **Cambiar credenciales inmediatamente**
2. **GitHub Secret Scanning:** https://docs.github.com/en/code-security/secret-scanning
3. **GitGuardian:** https://www.gitguardian.com/ (detecta secretos)
4. **TruffleHog:** https://github.com/trufflesecurity/trufflehog (auditoría local)

### Herramientas de Seguridad

```powershell
# Instalar git-secrets (previene commits con secretos)
# https://github.com/awslabs/git-secrets

git secrets --install
git secrets --register-aws
```

---

## ✅ Resumen de Buenas Prácticas

1. ✅ **NUNCA** subir `.env` a Git
2. ✅ **SIEMPRE** usar `.env.example` con valores de ejemplo
3. ✅ **VERIFICAR** con `git status` antes de commit
4. ✅ **EJECUTAR** `verify-security.ps1` antes de push
5. ✅ **ROTAR** secretos si se exponen
6. ✅ **USAR** secretos DIFERENTES en dev y producción
7. ✅ **GENERAR** secretos con herramientas criptográficas
8. ✅ **DOCUMENTAR** pero sin incluir valores reales

---

**🔒 La seguridad es responsabilidad de todos. ¡No comprometas las credenciales!**
