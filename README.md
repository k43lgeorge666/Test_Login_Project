# Test Login Project

Proyecto de automatización de pruebas **End-to-End (E2E)** con [Playwright](https://playwright.dev/) y **TypeScript** sobre el sitio de práctica [Practice Test Automation](https://practicetestautomation.com/).

Cubre tres páginas del sitio:

| Página | Qué se prueba |
|---|---|
| [Test Login Page](https://practicetestautomation.com/practice-test-login/) | Inicio de sesión correcto y escenarios negativos |
| [Test Exceptions](https://practicetestautomation.com/practice-test-exceptions/) | Añadir, editar y eliminar elementos de una lista |
| [Test Table](https://practicetestautomation.com/practice-test-table/) | Filtros (lenguaje y nivel) y ordenación de una tabla de cursos |

El proyecto está organizado con el patrón **Page Object Model (POM)**, que separa la lógica de interacción con la página (localizadores y acciones) de la definición de los casos de prueba.

---

## Tabla de contenido

- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Ejecución de las pruebas](#ejecución-de-las-pruebas)
- [Casos de prueba](#casos-de-prueba)
- [Page Objects](#page-objects)
- [Configuración de Playwright](#configuración-de-playwright)
- [Reportes y evidencias](#reportes-y-evidencias)
- [Integración continua (GitHub Actions)](#integración-continua-github-actions)
- [Notas y buenas prácticas](#notas-y-buenas-prácticas)

---

## Tecnologías

| Herramienta | Versión | Uso |
|---|---|---|
| [@playwright/test](https://playwright.dev/) | ^1.65.0 | Framework de pruebas E2E y runner |
| TypeScript | (incluido en Playwright) | Lenguaje de las pruebas |
| [@types/node](https://www.npmjs.com/package/@types/node) | ^26.6.6 | Tipos de Node.js |
| [@faker-js/faker](https://fakerjs.dev/) | ^10.6.0 | Generación de datos de prueba (instalado, aún sin uso) |
| GitHub Actions | — | Ejecución automática de las pruebas (CI) |

---

## Estructura del proyecto

```
test_login_project/
├── .github/
│   └── workflows/
│       └── playwright.yml                 # Pipeline de CI en GitHub Actions
├── PageObjects/
│   ├── Login/
│   │   └── LoginPage.ts                   # Página "Test Login Page"
│   ├── Test_Exceptions/
│   │   └── List_items_Page.ts             # Página "Test Exceptions" (lista de elementos)
│   ├── Test_Table/
│   │   └── List_Automation_Courses.ts     # Página "Test Table" (tabla de cursos)
│   └── URL_Page.ts                        # Navegación a la página de inicio del sitio
├── tests/
│   ├── LoginUser/
│   │   └── UserLogin.spec.ts              # 6 pruebas de login
│   ├── List_Items/
│   │   └── Add_Items.spec.ts              # 3 pruebas de la lista de elementos
│   └── Test_Table/
│       ├── List_Courses.spec.ts           # 8 pruebas: cursos de cualquier lenguaje
│       ├── List_Java_Courses.spec.ts      # 8 pruebas: cursos de Java
│       └── List_Python_Courses.spec.ts    # 8 pruebas: cursos de Python
├── playwright.config.ts                   # Configuración de Playwright
├── package.json                           # Dependencias del proyecto
└── .gitignore
```

Carpetas generadas automáticamente al ejecutar las pruebas (ignoradas por git):

- `test-results/` → capturas de pantalla, videos y trazas de cada prueba.
- `playwright-report/` → reporte HTML de la última ejecución.

---

## Requisitos previos

- [Node.js](https://nodejs.org/) en versión LTS (18 o superior).
- npm (incluido con Node.js).
- Conexión a internet (las pruebas se ejecutan contra un sitio público).

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/k43lgeorge666/Test_Login_Project.git
cd Test_Login_Project

# 2. Instalar dependencias
npm install

# 3. Instalar el navegador Chromium que usa Playwright
npx playwright install chromium
```

---

## Ejecución de las pruebas

```bash
# Ejecutar todas las pruebas
npx playwright test

# Ejecutar las pruebas de una carpeta o archivo
npx playwright test tests/LoginUser
npx playwright test tests/Test_Table/List_Java_Courses.spec.ts

# Ejecutar una prueba concreta por su nombre
npx playwright test -g "Verify Login User Successful"

# Listar todas las pruebas sin ejecutarlas
npx playwright test --list

# Ejecutar en modo UI interactivo (útil para depurar)
npx playwright test --ui

# Ejecutar en modo debug paso a paso
npx playwright test --debug

# Abrir el reporte HTML de la última ejecución
npx playwright show-report
```

> En local las pruebas se ejecutan **con el navegador visible y maximizado**. Para simular el comportamiento de CI (sin ventana) se puede definir la variable `CI`:
>
> ```powershell
> # PowerShell
> $env:CI = "1"; npx playwright test
> ```
>
> ```bash
> # Bash
> CI=1 npx playwright test
> ```

---

## Casos de prueba

El proyecto tiene **33 casos de prueba** en 5 archivos. Todas las pruebas empiezan en la página de inicio (`URL_Page.GetURL()`) y llegan a la página que prueban mediante el menú **Practice**.

| Archivo | Página | Pruebas |
|---|---|---|
| `tests/LoginUser/UserLogin.spec.ts` | Test Login Page | 6 |
| `tests/List_Items/Add_Items.spec.ts` | Test Exceptions | 3 |
| `tests/Test_Table/List_Courses.spec.ts` | Test Table | 8 |
| `tests/Test_Table/List_Java_Courses.spec.ts` | Test Table | 8 |
| `tests/Test_Table/List_Python_Courses.spec.ts` | Test Table | 8 |
| **Total** | | **33** |

### Login — [`tests/LoginUser/UserLogin.spec.ts`](tests/LoginUser/UserLogin.spec.ts)

Credenciales válidas: `student` / `Password123`. Credenciales inválidas: `admin1` (usuario) y `pass` (contraseña).

| # | Prueba | Datos | Resultado esperado |
|---|---|---|---|
| 1 | Verify Login User Successful | `student` / `Password123` | URL `.../logged-in-successfully/` y mensaje *"Congratulations student. You successfully logged in!"* |
| 2 | Verify login user fails with an incorrect username | `admin1` / `Password123` | Error *"Your username is invalid!"* |
| 3 | Verify login user fails with an incorrect password | `student` / `pass` | Error *"Your password is invalid!"* |
| 4 | Verify login user fails with username in blank | *(vacío)* / `pass` | Error *"Your username is invalid!"* |
| 5 | Verify login user fails with password in blank | `student` / *(vacío)* | Error *"Your password is invalid!"* |
| 6 | Verify login user fails with credentials in blank | *(vacío)* / *(vacío)* | Error *"Your username is invalid!"* |

> En la prueba 1 la URL se valida dos veces con fines de ejemplo: una con la URL exacta en el test y otra con una expresión regular dentro de `LoginPage`.

### Lista de elementos — [`tests/List_Items/Add_Items.spec.ts`](tests/List_Items/Add_Items.spec.ts)

| # | Prueba | Pasos | Resultado esperado |
|---|---|---|---|
| 7 | Verify a new item is added to the list | Añadir la fila 2 con "Hamburguer" y guardar | Mensaje *"Row 2 was saved"* |
| 8 | Verify an existed item is edited | Añadir "Hamburguer", editarlo a "Roast Beef" y guardar | Mensaje *"Row 2 was saved"* |
| 9 | Verify an item is removed from the list | Añadir la fila 2 y eliminarla | Mensaje *"Row 2 was removed"* |

### Tabla de cursos: cualquier lenguaje — [`tests/Test_Table/List_Courses.spec.ts`](tests/Test_Table/List_Courses.spec.ts)

| # | Prueba | Filtros / orden | Resultado esperado |
|---|---|---|---|
| 10 | Verify any automation course with any language sorted by ID is listed | Todos, orden por ID | Aparece el ID `1517620` |
| 11 | Verify any automation course with any language sorted by Course name is listed | Todos, orden por nombre | Aparece "Advanced Selenium" |
| 12 | Verify any automation course with any language sorted by language is listed | Todos, orden por lenguaje | Aparece el lenguaje "Any" |
| 13 | Verify any automation course with any language sorted by level is listed | Todos, orden por nivel | Nivel de la primera fila: "Advanced" |
| 14 | Verify any automation course with any language sorted by enrollment is listed | Todos, orden por inscripciones | Aparece `1365` |
| 15 | Verify all courses are sorted by ID for any language with beginner level | Any + Beginner, orden por ID | Nivel de la primera fila: "Beginner" |
| 16 | Verify all courses are sorted by ID for any language with intermediate level | Any + Intermediate, orden por ID | Nivel de la primera fila: "Intermediate" |
| 17 | Verify all courses are sorted by ID for any language with advanced level | Any + Advanced, orden por ID | Nivel de la primera fila: "Advanced" |

### Tabla de cursos: Java — [`tests/Test_Table/List_Java_Courses.spec.ts`](tests/Test_Table/List_Java_Courses.spec.ts)

| # | Prueba | Filtros / orden | Resultado esperado |
|---|---|---|---|
| 18 | Verify all Java courses in all levels sorted by ID are listed | Java, orden por ID | Aparece el ID `1517620` |
| 19 | Verify all Java courses in all levels sorted by Course name are listed | Java, orden por nombre | Aparecen "Advanced Selenium" y "Java for Testers" |
| 20 | Verify all Java courses in all levels sorted by language are listed | Java, orden por lenguaje | Lenguaje de las 2 primeras filas: "Java" |
| 21 | Verify all Java courses in all levels sorted by Level are listed | Java, orden por nivel | Nivel de la primera fila: "Advanced" |
| 22 | Verify all Java courses in all levels sorted by Enrollments are listed | Java, orden por inscripciones | Aparecen `2207` y `2667` |
| 23 | Verify all Java courses sorted by Id with beginner level are displayed | Java + Beginner, orden por ID | Nivel de la primera fila: "Beginner" |
| 24 | Verify all Java courses sorted by Id with Intermediate level are displayed | Java + Intermediate, orden por ID | Nivel de la primera fila: "Intermediate" |
| 25 | Verify all Java courses sorted by Id with Advanced level are displayed | Java + Advanced, orden por ID | Nivel de la primera fila: "Advanced" |

### Tabla de cursos: Python — [`tests/Test_Table/List_Python_Courses.spec.ts`](tests/Test_Table/List_Python_Courses.spec.ts)

| # | Prueba | Filtros / orden | Resultado esperado |
|---|---|---|---|
| 26 | Verify all Python courses in all levels sorted by ID are listed | Python, orden por ID | Aparecen los IDs `4824578` y `5393658` |
| 27 | Verify all Python courses in all levels sorted by Course name are listed | Python, orden por nombre | Aparecen "Python for Testers" y "Selenium with Python" |
| 28 | Verify all Python courses in all levels sorted by language are listed | Python, orden por lenguaje | Lenguaje de las 2 primeras filas: "Python" |
| 29 | Verify all Python courses in all levels sorted by Level are listed | Python, orden por nivel | Nivel de la primera fila: "Beginner" |
| 30 | Verify all Python courses in all levels sorted by Enrollments are listed | Python, orden por inscripciones | Aparecen `1365` y `10705` |
| 31 | Verify all Python courses sorted by Id with beginner level are displayed | Python + Beginner, orden por ID | Nivel de la primera fila: "Beginner" |
| 32 | Verify all Python courses sorted by Id with Intermediate level are displayed | Python + Intermediate, orden por ID | Mensaje *"No matching courses."* |
| 33 | Verify all Python courses sorted by Id with Advanced level are displayed | Python + Advanced, orden por ID | Mensaje *"No matching courses."* |

---

## Page Objects

### `URL_Page` — [`PageObjects/URL_Page.ts`](PageObjects/URL_Page.ts)

| Método | Descripción |
|---|---|
| `GetURL()` | Navega a la página de inicio `https://practicetestautomation.com/` |

### `LoginPage` — [`PageObjects/Login/LoginPage.ts`](PageObjects/Login/LoginPage.ts)

**Localizadores**

| Propiedad | Selector | Elemento |
|---|---|---|
| `Practice_menu` | `#menu-item-20` | Menú **Practice** |
| `Test_Login_Page_option` | `getByText("Test Login Page")` | Enlace a la página de login |
| `Username_field` | `#username` | Campo de usuario |
| `Password_field` | `#password` | Campo de contraseña |
| `Submit_button` | `#submit` | Botón de envío |
| `Success_Message` | `getByText("Congratulations student. You successfully logged in!")` | Mensaje de login exitoso |
| `Incorrect_user_message` | `#error` | Mensaje de error de usuario |
| `Incorrect_password_message` | `#error` | Mensaje de error de contraseña |

> Los mensajes de error usan `#error` en lugar de `getByText(...)` porque la página muestra el mismo texto también en sus instrucciones (dentro de una etiqueta `<b>`). Con `getByText` el localizador encontraría 2 elementos y Playwright fallaría por *strict mode violation*.

**Métodos**

| Método | Descripción |
|---|---|
| `Login_User_account(user, passwd)` | Abre **Practice → Test Login Page**, rellena usuario y contraseña y pulsa **Submit** |
| `Verify_user_success_login()` | Valida que la URL contenga `logged-in-successfully` y que el mensaje de éxito sea visible |
| `Verify_incorrect_username()` | Valida que el error sea visible con el texto *"Your username is invalid!"* |
| `Verify_incorrect_password()` | Valida que el error sea visible con el texto *"Your password is invalid!"* |

### `List_items_Page` — [`PageObjects/Test_Exceptions/List_items_Page.ts`](PageObjects/Test_Exceptions/List_items_Page.ts)

| Método | Descripción |
|---|---|
| `Add_an_input_field()` | Abre **Practice → Test Exceptions** y pulsa **Add** para crear la fila 2 |
| `Add_item_to_list(food)` | Escribe el texto en la fila 2 y pulsa **Save** |
| `Verify_item_added()` | Valida que se muestre *"Row 2 was saved"* |
| `Verify_item_edited(food)` | Pulsa **Edit** en la fila 2, cambia el texto y pulsa **Save** |
| `Remove_an_item()` | Pulsa **Remove** |
| `Verify_item_removed()` | Valida que se muestre *"Row 2 was removed"* |

### `List_Automation_Courses` — [`PageObjects/Test_Table/List_Automation_Courses.ts`](PageObjects/Test_Table/List_Automation_Courses.ts)

Todos los métodos `List_...` abren **Practice → Test Table**, aplican los filtros y eligen el orden en el desplegable `#sortBy`.

**Valores de ordenación** (parámetro `sort_value`)

| Valor | Ordena por |
|---|---|
| `col_id` | ID |
| `col_course` | Course Name |
| `col_lang` | Language |
| `col_level` | Level |
| `col_enroll` | Enrollments |

**Métodos de acción**

| Método | Filtros que aplica |
|---|---|
| `List_all_courses_all_levels(sort_value)` | Ninguno (todos los cursos) |
| `List_all_courses_sorted_by_ID_for_{beginner,intermediate,advanced}_course_level(sort_value)` | Lenguaje **Any** + un solo nivel |
| `List_java_courses_in_all_levels(sort_value)` | Lenguaje **Java** |
| `List_java_courses_sorted_by_ID_for_{beginner,intermediate,advanced}_course_level(sort_value)` | Lenguaje **Java** + un solo nivel |
| `List_python_courses_in_all_levels(sort_value)` | Lenguaje **Python** |
| `List_python_courses_sorted_by_ID_for_{beginner,intermediate,advanced}_course_level(sort_value)` | Lenguaje **Python** + un solo nivel |

**Métodos de verificación**

| Método | Qué valida |
|---|---|
| `Verify_the_courses_are_sorted_by_ID(id)` / `..._Course_name(name)` / `..._Language(lang)` / `..._Enrollment(n)` | Que se muestre la celda con el valor indicado |
| `Verify_the_courses_are_sorted_by_Level(level)` | El nivel de la primera fila de la tabla |
| `Verify_the_courses_are_sorted_by_Java_...` / `..._Python_...` (2 valores) | Que se muestren las dos celdas con los valores indicados |
| `Verify_the_courses_are_sorted_by_ID_for_intermediate_advanced_level_courses(text)` | El mensaje de `#noData` (por ejemplo *"No matching courses."*) |

---

## Configuración de Playwright

Archivo: [`playwright.config.ts`](playwright.config.ts)

| Opción | Valor | Descripción |
|---|---|---|
| `testDir` | `./tests` | Carpeta donde se buscan las pruebas |
| `fullyParallel` | `true` | Las pruebas se ejecutan en paralelo |
| `forbidOnly` | `true` en CI | Falla si se deja un `test.only` en el código |
| `retries` | `2` en CI, `0` en local | Reintentos de pruebas fallidas |
| `workers` | `1` en CI | Un solo worker en CI |
| `reporter` | `html` | Genera el reporte HTML |
| `headless` | `false` en local, `true` en CI | Navegador visible en local, sin ventana en CI |
| `viewport` | `null` en local, `1280x720` en CI | Ventana maximizada en local, tamaño fijo en CI |
| `trace` | `on-first-retry` | Guarda la traza al reintentar una prueba fallida |
| `screenshot` | `on` | Captura de pantalla de cada prueba |
| `video` | `on` | Video de cada prueba |
| `projects` | `chromium` | Solo se ejecuta en Chromium, con `--start-maximized` |

La detección del entorno se hace con la variable `process.env.CI`, que GitHub Actions define automáticamente.

---

## Reportes y evidencias

Después de cada ejecución:

- **Reporte HTML** en `playwright-report/`; se abre con `npx playwright show-report`.
- **Capturas de pantalla y videos** de cada prueba en `test-results/<nombre-de-la-prueba>/`.
- **Trazas** (solo en reintentos) que se pueden abrir con `npx playwright show-trace <archivo.zip>`.

---

## Integración continua (GitHub Actions)

Archivo: [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)

El pipeline se ejecuta en cada **push** o **pull request** a las ramas `main` o `master`:

1. Descarga el código (`actions/checkout`).
2. Instala Node.js LTS (`actions/setup-node`).
3. Instala las dependencias con `npm ci`.
4. Instala los navegadores con `npx playwright install --with-deps`.
5. Ejecuta todas las pruebas con `npx playwright test`.
6. Publica el reporte `playwright-report/` como artifact durante 30 días (aunque las pruebas fallen).

**Ejecución programada (desactivada):** el workflow incluye un `schedule` comentado para ejecutar las pruebas todos los días a las 17:35 hora de Bolivia (`cron: '35 21 * * *'`, en UTC). Para activarlo hay que quitar los comentarios en `main`: GitHub solo usa la programación de la rama por defecto, y las ejecuciones programadas pueden empezar con retraso.

---

## Notas y buenas prácticas

- **`await` obligatorio:** todas las llamadas a métodos asíncronos de los Page Objects deben llevar `await`. Si no, las validaciones no hacen fallar la prueba.
- **Esperas fijas:** las pruebas usan `page.waitForTimeout(...)` entre pasos (5 s en login y lista, 1 s en la tabla) para que la ejecución sea fácil de seguir visualmente. No son necesarias, porque Playwright espera automáticamente a que los elementos estén listos.
- **Validación del orden de la tabla:** varias verificaciones de la tabla buscan una celda con un valor concreto en cualquier posición, por lo que confirman que el curso se muestra, pero no que la tabla esté ordenada. Para validar el orden habría que comparar los valores de las filas visibles.
- **Validaciones en el Page Object:** la práctica recomendada es centralizar las validaciones en los Page Objects para reutilizarlas y mantenerlas en un solo lugar.
- **Credenciales:** las credenciales son públicas, pertenecen al sitio de práctica y no son datos sensibles.
