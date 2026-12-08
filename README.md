# Academy Hub

A central web application for Academy learners and admins to manage training activities and access Academy information. The longer-term product includes a Dashboard, Training Tracker, Vacation Planner, and Learner Hub.

## Table of Contents

- [Project Overview](#project-overview)
- [Technology Stack](#technology-stack)
- [Repository Structure](#repository-structure)
- [Local Setup](#local-setup)
  - [Prerequisites](#prerequisites)
  - [Clone the Repository](#clone-the-repository)
  - [Environment Configuration](#environment-configuration)
  - [Start the Database](#start-the-database)
  - [Start the Backend](#start-the-backend)
  - [Start the Frontend](#start-the-frontend)
  - [Verify the Setup](#verify-the-setup)
  - [Local Demo Accounts](#local-demo-accounts)
  - [Provision a Local Account](#provision-a-local-account)
- [API Documentation](#api-documentation)
- [Running Tests](#running-tests)
- [Data Model](#data-model)
- [Development Workflow](#development-workflow)
- [Project Resources](#project-resources)
- [Troubleshooting](#troubleshooting)

## Project Overview

Academy Hub brings learner training information and administration into one application. The backend supports session-based authentication, learner-specific training assignments, training management and assignment comments. The frontend foundation provides the shared application layout and navigation.

Features under development include training descriptions, approval requests, and learner-managed learning statuses and dates. Availability depends on the branch and merged changes. Use Swagger UI for the endpoints supported by your running backend; mockups may show planned functionality.

## Technology Stack

| Area | Technology |
| --- | --- |
| Language | Java 21, configured in `pom.xml` |
| Backend | Spring Boot 4.1.1, Spring Web MVC |
| Persistence | Spring Data JPA / Hibernate |
| Database | PostgreSQL 17; Podman Compose for local development |
| Migrations | Flyway |
| Security | Spring Security, sessions, BCrypt, CSRF protection |
| Build | Maven Wrapper |
| API documentation | Springdoc OpenAPI 3.2.0 / Swagger UI |
| Backend tests | JUnit, Mockito, Spring Boot Test, MockMvc |
| Frontend | React, TypeScript, Vite |

## Repository Structure

```text
Academy-Hub/
├── README.md
├── compose.yaml
├── .env.example
├── docs/
│   └── data-model/
│       ├── academy-hub-data-model.drawio
│       └── academy-hub-data-model.png
├── academy-hub-frontend/
│   ├── README.md
│   ├── package.json
│   ├── package-lock.json
│   └── src/
└── academy-hub-backend/
    ├── pom.xml
    ├── mvnw
    ├── mvnw.cmd
    └── src/
        ├── main/
        │   ├── java/ch/accenture/academyhub/
        │   └── resources/
        │       ├── application.yaml
        │       └── db/migration/
        └── test/java/ch/accenture/academyhub/
```

## Local Setup

### Prerequisites

- Repository access and Git.
- JDK 21; check `java -version`.
- Podman and a working Compose provider; check `podman --version` and `podman compose version`.
- Node.js and npm matching the frontend requirements in [the frontend README](academy-hub-frontend/README.md).
- Internet access for Maven and npm dependency downloads.
- An IDE such as IntelliJ IDEA, or a terminal.

Maven is supplied through the committed wrapper; no separate installation is needed.

On Windows/macOS, start the Podman machine through Podman Desktop. Alternatively, check `podman machine list` and start a stopped machine with `podman machine start`. Only if none exists, run `podman machine init` first. Native Linux normally needs no Podman machine.

### Clone the Repository

```bash
git clone https://github.com/tseLha00/Academy-Hub.git
cd Academy-Hub
```

### Environment Configuration

From the repository root, copy `.env.example` to `.env`.

macOS / Linux:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Edit the local values:

```dotenv
POSTGRES_DB=academy_hub
POSTGRES_USER=academy_hub
POSTGRES_PASSWORD=replace-with-your-local-password

DB_URL=jdbc:postgresql://localhost:5432/academy_hub
DB_USERNAME=academy_hub
DB_PASSWORD=replace-with-your-local-password

API_DOCS_ENABLED=true
```

Keep both database passwords consistent. Database name and username must also match. `.env` is ignored by Git; do not commit database credentials or real account passwords. The explicitly documented local demo credentials below are only for development.

The backend imports `../.env` relative to its working directory. Start it from `academy-hub-backend/`, or use that directory as the IDE run configuration's working directory.

### Start the Database

From the repository root:

```bash
podman compose up -d postgres
podman ps
podman exec academy-hub-postgres pg_isready -h localhost -p 5432
```

Wait for `accepting connections`. Check failures with:

```bash
podman logs academy-hub-postgres
```

PostgreSQL is exposed on `localhost:5432`. Its named volume preserves data between restarts. Changing `.env` does not change credentials in an already-initialised database.

### Start the Backend

From the repository root:

```bash
cd academy-hub-backend
```

macOS / Linux:

```bash
./mvnw spring-boot:run
```

If permission is denied, run `chmod +x mvnw` once and retry.

Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

The backend listens at `http://localhost:8080`. Flyway applies pending migrations and Hibernate validates the schema. Wait for the application's `Started ...` log message.

In IntelliJ, import the backend `pom.xml` as a Maven project, select Java 21 for the project SDK and Maven runner, and run `AcademyHubBackendApplication` with the backend directory as its working directory.

Stop the application with `Ctrl+C`. From the root, `podman compose stop postgres` stops the database while retaining data; `podman compose up -d postgres` starts it again.

### Start the Frontend

From the repository root, install the dependencies locked in the frontend lockfile:

```bash
cd academy-hub-frontend
npm ci
npm run
```

`npm run` lists the scripts available in your checkout. Use the startup, test and build commands defined in `package.json` and documented in the [frontend README](academy-hub-frontend/README.md). Open the local address printed by the development server.

Frontend requests must use the configured backend address, retain session cookies and supply CSRF tokens for state-changing operations. Check the frontend proxy/API configuration when connecting the login page to the backend.

### Verify the Setup

1. Confirm PostgreSQL accepts connections.
2. Confirm the backend starts without migration/schema errors.
3. Open [Swagger UI](http://localhost:8080/swagger-ui.html).
4. Execute `GET /api/auth/csrf`; expect a token and header name.
5. Follow the [Swagger login walkthrough](#sign-in-through-swagger-ui).
6. Check `GET /api/auth/me` returns your signed-in account.

Use the [local demo accounts](#local-demo-accounts) below if they exist in your local database.

### Local Demo Accounts

These accounts are available in the existing demo database. They are for local development and manual API testing only.

| Username | Password | Role |
| --- | --- | --- |
| `test.learner` | `AcademyDemo2026!` | LEARNER |
| `test.learner2` | `AcademyDemo2026!` | LEARNER |
| `demo.admin` | `AcademyDemo2026!` | ADMIN |


The supplied Flyway migrations do not seed these users. A fresh database may therefore have none of these accounts. Starting the backend against an existing database preserves its users; it does not prove they were created automatically. If the accounts are missing, follow [local account provisioning](#provision-a-local-account) or ask the backend owner to provision them. There is no demo seed command included yet.

To check available accounts, run this in DBeaver connected to your local Academy Hub database:

```sql
SELECT id, username, first_name, last_name, role
FROM users
ORDER BY id;
```

Use the credentials through the [Swagger login flow](#sign-in-through-swagger-ui). Do not use these demo passwords for real accounts or deployed environments.

### Provision a Local Account

A user needs both a username and a BCrypt password hash to log in. Existing rows may have neither. There is currently no account-registration or demo-seeding command.

Generate a hash locally with Spring Security's `BCryptPasswordEncoder` using strength 12. From `academy-hub-backend/`:

macOS / Linux:

```bash
./mvnw -q dependency:build-classpath -Dmdep.outputFile=target/local-classpath.txt
jshell --class-path "$(cat target/local-classpath.txt)"
```

Windows PowerShell:

```powershell
.\mvnw.cmd -q dependency:build-classpath -Dmdep.outputFile=target/local-classpath.txt
jshell --class-path (Get-Content target/local-classpath.txt -Raw).Trim()
```

At the JShell prompt, use your chosen local development password:

```java
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
new BCryptPasswordEncoder(12).encode("replace-with-your-local-password");
/exit
```

Copy the resulting hash. In DBeaver, first identify the intended existing user with the account query above, then replace the placeholders below and update that row:

```sql
UPDATE users
SET username = '<lowercase-username>',
    password_hash = '<generated-BCrypt-hash>'
WHERE id = <intended-user-id>;
```

Usernames must be unique and should be stored in lowercase, matching login normalisation. Do not store a plain-text password in `password_hash`. If the database has no users, ask the backend owner to create a development learner/admin appropriate to the current schema before provisioning credentials.

## API Documentation

| Resource | Local address |
| --- | --- |
| Swagger UI | http://localhost:8080/swagger-ui.html |
| OpenAPI JSON | http://localhost:8080/v3/api-docs |
| OpenAPI YAML | http://localhost:8080/v3/api-docs.yaml |

Swagger generates the endpoint and request/response reference from the backend. Each teammate uses their locally running instance; a shared Postman workspace is not required. Use the same hostname throughout rather than mixing `localhost` and `127.0.0.1`.

Documentation is readable without login. Business endpoints retain authentication, role and ownership restrictions. Authentication uses a server-side session; passwords are stored as BCrypt hashes. Login and other state-changing requests require CSRF protection.

### Sign in through Swagger UI

1. Execute **Authentication > Get a CSRF token** (`GET /api/auth/csrf`).
2. Copy `token` from the JSON response. The browser retains the matching cookie.
3. Click **Authorize**, paste the token into **csrfToken**, authorise it and close the dialog.
4. Leave **sessionCookie** empty. The browser manages `JSESSIONID` after login.
5. Execute **Log in** with a local username and password.
6. Execute `GET /api/auth/me` to verify your signed-in identity and role.

Use the response-body token, not the raw `XSRF-TOKEN` cookie. The configured Spring Security handler returns a masked token; Swagger's automatic raw-cookie injection is disabled for this reason.

### Test through Postman

1. Send `GET /api/auth/csrf` and retain its cookies.
2. Add the response's `token` as a request header using the returned `headerName` (normally `X-XSRF-TOKEN`).
3. Send `POST /api/auth/login` with that header and a JSON body containing `username` and `password`.
4. Retain the `JSESSIONID` cookie and send `GET /api/auth/me`.
5. Include the CSRF header and matching cookies on subsequent state-changing requests.

### Training requests and account switching

- Learners retrieve their assignments using `GET /api/trainings`; an empty array is valid when none exist.
- Use `trainingId` for operations whose route takes a training ID. Use `assignmentId` for assignment comments. These IDs are different.
- Check Swagger for the routes and permissions available on your branch. The earlier `/api/dev` routes and `X-Dev-Actor-Id` header are no longer the authentication mechanism.
- Admin assignment updates take the complete desired learner set. Removing a learner removes the assignment and its comments; retained assignments keep their learning information.
- To switch accounts, execute `POST /api/auth/logout` with the authorised CSRF token. Obtain and authorise a fresh token before the next login.
- On `403`, check both the CSRF token and the user's permissions. A CSRF token does not grant access rights.

Use a local development database: interactive API requests can modify stored records.

### Maintain or disable API documentation

Update controller annotations and DTO validation when endpoint behaviour changes, and run `OpenApiDocumentationTest`. `OpenApiConfig` describes the session and CSRF security schemes; Spring Security enforces access.

Set `API_DOCS_ENABLED=false` in the process environment or root `.env` and restart the backend to disable Swagger UI and the generated specifications.

## Running Tests

Start PostgreSQL first. The backend need not run separately: Spring tests start the contexts they need.

From `academy-hub-backend/`, macOS / Linux:

```bash
./mvnw test
```

Windows PowerShell:

```powershell
.\mvnw.cmd test
```

For documentation/security tests only:

```bash
./mvnw test -Dtest=OpenApiDocumentationTest
```

Integration tests use the configured datasource. Use a local development database. Reports are in `academy-hub-backend/target/surefire-reports/`; successful runs end in `BUILD SUCCESS` without failures/errors.

For frontend tests, run `npm run` from `academy-hub-frontend/` and use the test script defined in its `package.json`. See the [frontend README](academy-hub-frontend/README.md) for its test and build commands.

## Data Model

![Academy Hub data model](docs/data-model/academy-hub-data-model.png)

[Editable draw.io model](docs/data-model/academy-hub-data-model.drawio).

The diagram is the target design: navy shows existing entities and unchanged fields; purple shows planned entities or field changes. It includes the user-profile extension and the agreed upcoming training description, learning-status, and date changes. The committed Flyway migrations define the actual schema of your checkout; a planned field in the diagram does not mean its API or database change is already implemented.

Training stores shared information. TrainingAssignment connects a learner to a training and holds their individual learning information. TrainingComment belongs to one assignment and references its author. Vacation, News, and Event are proposed models.

To edit the diagram, open `docs/data-model/academy-hub-data-model.drawio` in draw.io, save to the same file, and export a PNG to `docs/data-model/academy-hub-data-model.png`. Commit both files with the related task. Editing the diagram does not change Java entities or the database.

## Development Workflow

Begin a new task with a clean working tree and updated `main`:

```bash
git status
git switch main
git pull --ff-only origin main
git switch -c feature/ISSUE_NUMBER-short-description
```

Replace the branch suffix with the actual issue number and a short task name. Work on one branch per ticket and open a pull request to `main`. If local changes exist, commit or deliberately set them aside before switching.

Before review:

- Run relevant tests and `git diff --check`.
- Explain the changed behaviour and validation in the PR.
- Link the issue; use `Closes #NUMBER` when the PR completes it.
- Update API descriptions and the data model when affected.
- Coordinate new Flyway version numbers with teammates.

Use the IDE formatter and existing project conventions. Do not commit credentials or generated build output. Add new migrations rather than changing already-applied migrations.

## Project Resources

- [Issues](https://github.com/tseLha00/Academy-Hub/issues)
- [Repository projects](https://github.com/tseLha00/Academy-Hub/projects): navigate to the team's board.
- [Frontend setup and scripts](academy-hub-frontend/README.md)
- [Editable data model](docs/data-model/academy-hub-data-model.drawio)
- [Swagger UI](http://localhost:8080/swagger-ui.html)

Add the approved Figma link and direct project-board URL when available. Keep project setup and API usage instructions in this README; use Swagger for endpoint details and GitHub issues/PRs for task history.

## Troubleshooting

| Problem | Check / solution |
| --- | --- |
| Podman cannot connect | On Windows/macOS, check Podman Desktop or `podman machine list`; start the existing machine. |
| Compose provider missing | Check `podman compose version`; install/configure the team's provider. |
| OCI/cgroup container error | Restart the Podman machine and retry. If persistent, share error and Podman version before resetting anything. |
| Port 5432 occupied | Check other PostgreSQL instances/containers. If changing Compose's host port, update `DB_URL` too. |
| Database connection refused | Check running container, readiness, and logs. |
| Database password rejected | Match the database's initialised credentials; editing `.env` does not reset its password. |
| `DB_URL` unresolved | Check root `.env` and backend working directory. |
| Maven dependency download fails | Check network/VPN/proxy access to Maven Central and company Maven settings. |
| Java release error | Align terminal Java, IDE SDK, and Maven runner with Java 21. |
| Wrapper permission denied | On macOS/Linux, `chmod +x mvnw` or `bash mvnw ...`; on Windows use `mvnw.cmd`. |
| Flyway checksum mismatch | Review branch/migration history with the team; do not edit applied migrations to bypass it. |
| Swagger 404 | Check updated backend is running and `API_DOCS_ENABLED` is not false. |
| Swagger 401 | Check documentation paths are permitted in updated `SecurityConfig` and restart. |
| Business API 401 | Sign in and retain the session cookie using the same hostname. |
| Business API 403 | Check role/ownership and authorise a fresh response-body CSRF token. |
| Frontend cannot reach API | Check actual API URL, proxy/CORS, cookies, and CSRF in the frontend configuration. |

Do not delete the PostgreSQL volume as a routine troubleshooting step: it contains the local database.
