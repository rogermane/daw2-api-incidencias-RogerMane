# Boilerplate NodeJS 🚀

Este repositorio es el punto de partida ideal para proyectos de Node.js que deseen seguir buenas prácticas de desarrollo. Incluye un ejemplo práctico de un CRUD implementado utilizando el patrón de repositorio y una arquitectura de controlador–servicio, lo que facilita la escalabilidad y el mantenimiento del código.

## 🌟 Características

- **Express ⚡:** Framework minimalista y flexible para construir APIs y aplicaciones web.
- **Joi 📏:** Validador de datos robusto que asegura que las entradas cumplan con la estructura y tipos requeridos.
- **TypeScript ⚛:** Tipado estático que mejora la calidad y escalabilidad del código.
- **Mongoose 🗄️:** ODM para gestionar bases de datos MongoDB de forma sencilla y estructurada.
- **Pino 🚀:** Logger de alto rendimiento que genera logs estructurados para facilitar la depuración y el monitoreo.
- **JWT & Bcrypt 🔐:** Autenticación segura mediante JSON Web Tokens y hashing de contraseñas.
- **CRUD de ejemplo:** Un ejemplo práctico de CRUD implementado usando el patrón de repositorio y una arquitectura de controlador–servicio, demostrando un código limpio y modular.

## 🔧 Tecnologías utilizadas

- **Node.js:** Plataforma para ejecutar JavaScript en el servidor.
- **Express:** Framework para construir APIs REST.
- **TypeScript:** Superconjunto de JavaScript que añade tipado estático.
- **Prisma & Mongoose:** Herramientas para el manejo de la base de datos.
- **Pino:** Logger estructurado de alto rendimiento.
- **Joi:** Validación de datos.
- **JSON Web Tokens (JWT):** Autenticación basada en tokens.
- **Bcrypt:** Hashing de contraseñas.

## 🚀 Configuración inicial

### 1. Clonar o usar la plantilla

En vez de clonar este repositorio directamente, haz clic en el botón **"Use this template"** en GitHub para crear un nuevo repositorio basado en esta plantilla.

### 2. Configurar las variables de entorno

Copia el archivo `.env.example` a `.env` y actualiza los valores según tu entorno:

```bash
cp .env.example .env
```

Ejemplo parcial de archivo `.env`:

```dotenv
# Port on which the server will run.
PORT=3000  # Change if needed.

# Logging level for the application.
# Options: debug, info, warn, error. For production, consider setting this to "info" or "warn".
LOG_LEVEL=debug

# Secret key used for signing tokens and other cryptographic operations.
SECRET_KEY=<your-secret-key>

# Database connection URL.
# For MongoDB Atlas:
DATABASE_URL=mongodb+srv://<username>:<password>@<cluster-url>/<dbname>?retryWrites=true&w=majority&appName=<cluster-name>
# For local MongoDB instance, uncomment the following:
# DATABASE_URL=mongodb://127.0.0.1:27017/<dbname>
# For PostgreSQL, uncomment the following:
# DATABASE_URL=postgresql://<username>:<password>@<host>:5432/<dbname>?sslmode=require
```

Para ver la configuración completa, revisa el archivo `.env.sample` en la raíz del proyecto.

### 3. Instalar dependencias

Instala las dependencias del proyecto con **pnpm**:

```bash
pnpm install
```

## 📜 Comandos npm

- **pnpm dev :** Inicia el servidor en modo desarrollo utilizando _tsx_ para ejecutar TypeScript sin necesidad de compilación previa.

```bash
tsx watch --env-file=.env ./src/server.ts
```

- **pnpm lint :** Ejecuta ESLint en el directorio `src` para detectar problemas de estilo y errores de código.

```bash
eslint src
```

- **pnpm lint:fix :** Ejecuta ESLint y corrige automáticamente los problemas que se puedan solucionar.

```bash
eslint src --fix
```

- **pnpm format :** Formatea el código en el directorio `src` usando Prettier para mantener un estilo consistente.

```bash
prettier --write src
```

## 🔧 Herramientas adicionales

### EditorConfig

El proyecto incluye un archivo `.editorconfig` para asegurar un estilo de codificación consistente.

Instala la extensión EditorConfig en VS Code para que se apliquen automáticamente las reglas definidas en el archivo.

### Prettier

Configura Prettier como formateador por defecto en VS Code y habilita el formateo al guardar.

### ESLint

Detecta problemas de estilo y errores de código.

### Conventional Commits

Instala la extensión Conventional Commits para ayudar a escribir mensajes de commit siguiendo las convenciones establecidas.

## 📢 Extensiones recomendadas para VS Code

Este proyecto incluye un archivo de configuración en la ubicación `.vscode/extensions.json` que define extensiones recomendadas para mantener un entorno de desarrollo consistente.

## ⚙️ Configuraciones del Editor (VS Code)

Este proyecto incluye un archivo de configuración en la ubicación `.vscode/settings.json` que define ajustes recomendados para mejorar la experiencia de desarrollo.

## 🚀 Arquitectura del Proyecto

El código de ejemplo implementa un CRUD utilizando una arquitectura en tres capas:

- **Controlador:**
  Maneja las solicitudes HTTP y delega la lógica de negocio a los servicios.

- **Servicio:**
  Contiene la lógica de negocio, validaciones y transformaciones. Utiliza el patrón de repositorio para interactuar con la base de datos.

- **Repositorio:**
  Implementa el acceso directo a la base de datos utilizando patrones genéricos y específicos (por ejemplo, Mongoose o Prisma).

Esta estructura permite un código modular, escalable y de fácil mantenimiento.

## 🔄 Flujo de Git

Para mantener un flujo de trabajo limpio:

1. No hagas push directamente a la rama main.
2. La rama main debe estar protegida para evitar cambios directos.
3. Crea una rama para cada nueva funcionalidad o corrección.
4. Asegúrate de que el nombre de la rama sea descriptivo y siga las convenciones establecidas.
5. Realiza Pull Requests (PRs) para integrar tus cambios después de que hayan sido revisados.

## Enlace al template original

[Template original](https://github.com/rogermane/template-node-ts-api-mongo)

## Comandos de instalacion y ejecucion

Instala las dependencias:

```pnpm install```

Arranca en modo desarrollo:

```pnpm dev```

Compila TypeScript a JavaScript en la carpeta dist:

```pnpm build```

Ejecuta la version compilada:

```pnpm start:local```

El servidor escucha en el puerto de la variable PORT (por defecto 3000).

## Funcion de las cinco carpetas

- src/routes: define las rutas de la API, asociando cada metodo y URL con el controlador que la atiende. Aqui se monta el router de incidencias bajo /api/v1/incidents.
- src/controllers: entrada HTTP. Recibe Request y Response de Express, valida los parametros y el cuerpo de la peticion, llama al servicio y construye la respuesta (200, 201, 400, 404, 409). Nunca accede directamente al array de datos.
- src/services: reglas de negocio. Valida titulos duplicados (sin distinguir mayusculas ni espacios de extremos), genera el id, fija resolved = false en cada alta, ignora campos adicionales del body y decide que significa que el repositorio devuelva null (error 404).
- src/repositories: unica capa que lee y modifica el array tipado de incidencias en memoria. Ofrece findAll, findById, findByTitle y create. Los datos se restablecen al reiniciar el proceso.
- src/interfaces: tipos TypeScript del dominio. Define IIncident, Priority = 'low' | 'high' y CreateIncidentDto (solo title y priority, mediante Pick).

## Resultados de las pruebas

Todas las peticiones se realizaron contra `localhost:3000` (o el puerto configurado en PORT).

Prueba | Endpoint | Estado | Respuesta JSON ejemplo
-------|----------|--------|------------------------
Arranque | GET /health | 200 | { "status": "ok" }
Listado | GET /api/v1/incidents | 200 | { "data": [...] }
Consulta por ID existente | GET /api/v1/incidents/1 | 200 | { "data": { "id": 1, "title": "Proyector sin señal", "priority": "high", "resolved": false } }
ID no existente | GET /api/v1/incidents/9999 | 404 | { "error": "Incidencia no encontrada." }
ID incorrecto | GET /api/v1/incidents/abc | 400 | { "error": "El ID debe ser un entero positivo." }
Alta valida | POST /api/v1/incidents | 201 | { "data": { "id": 3, "title": "Teclado del puesto 7", "priority": "high", "resolved": false } }
Titulo duplicado | POST /api/v1/incidents ("  TECLADO DEL PUESTO 7  ") | 409 | { "error": "Ya existe una incidencia con ese titulo." }
Titulo vacio | POST /api/v1/incidents ("   ") | 400 | { "error": "El titulo no puede estar vacio." }
Prioridad invalida | POST /api/v1/incidents (priority: "urgent") | 400 | { "error": "La prioridad debe ser \"low\" o \"high\"." }

Comprobaciones adicionales verificadas:

- id es numerico y nuevo en cada alta.
- El titulo se guarda sin espacios en los extremos.
- resolved empieza en false en cada alta.
- Las altas rechazadas no aumentan el numero de incidencias del listado.

## Recorrido de una peticion POST

El cliente envia POST /api/v1/incidents con { "title": "Teclado del puesto 7", "priority": "high" }.

1. Ruta: Express hace coincidir la URL y el metodo con src/routes/incident.routes.ts, que llama al controlador.
2. Controlador (src/controllers/incident.controller.ts): valida que title sea string y priority sea "low" o "high" (400 si no). Construye la entrada con solo esos dos campos e ignora cualquier campo adicional del body. Llama al servicio.
3. Servicio (src/services/incident.service.ts): recorta espacios del titulo, comprueba que no este vacio (400), busca por titulo normalizado en el repositorio y lanza 409 si ya existe sin tocar el array. Si todo es valido, genera el id, fija resolved = false, guarda la incidencia y la devuelve.
4. Repositorio (src/repositories/incident.repository.ts): unica capa que modifica el array en memoria (incidents.push).
5. El controlador responde HTTP 201 con { "data": { ... } } conteniendo los cuatro campos de la incidencia creada.

## Cambio del array en memoria por MongoDB

La capa que cambiaria es src/repositories. El repositorio es la unica que accede directamente al array de incidencias, por lo que al sustituirlo por MongoDB solo habria que reimplementar sus metodos (findAll, findById, findByTitle, create) usando Mongoose o el controlador nativo de MongoDB. Los controladores y servicios seguiran igual, pues trabajan con los tipos de dominio (IIncident) y no saben de donde vienen los datos.
