# IssuePortal 🐞

Ett fullstack-system för att hantera projekt, issues och kommentarer, med inloggning och rollbaserad behörighet. Byggt för att lära mig hela kedjan: backend, frontend, databas, Docker och DevOps.

<!-- Lägg till en skärmbild här:
![IssuePortal](Documentation/screenshots/project.png)
-->

## 🛠️ Teknik

- **Backend:** C#, ASP.NET Core Web API (.NET 10), Entity Framework Core
- **Databas:** PostgreSQL
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **Säkerhet:** JWT och roller (User / Developer / Admin)

## ✨ Funktioner

- Registrering, inloggning och automatisk utloggning när token går ut
- Projekt med medlemmar – man ser bara projekt man är medlem i
- Issues med status, prioritet och tilldelning, samt "Mina issues"
- Kommentarer på issues
- Adminsida för roller och projektmedlemmar

## 🚀 Kom igång

**Krav:** .NET 10 SDK, PostgreSQL, Node.js och `dotnet-ef`

**Backend** (`http://localhost:5126`):

```bash
cd Backend/IssuePortal.Api
dotnet user-secrets set "Jwt:Key" "<minst 32 tecken>"
dotnet user-secrets set "ConnectionStrings:DefaultConnection" "Host=localhost;Database=IssuePortalDb;Username=postgres;Password=<lösenord>"
dotnet ef database update
dotnet run
```

**Frontend** (`http://localhost:5173`), i en ny terminal:

```bash
cd Frontend
npm install
npm run dev
```

> Den första admin-användaren sätts i databasen: `UPDATE "Users" SET "Role" = 'Admin' WHERE "Email" = 'din@email.com';` – logga sedan in igen.

## 🗺️ Status

- [x] Backend-API, databas och säkerhet
- [x] Frontend med modern design
- [ ] Docker
- [ ] Automatiska tester
- [ ] CI/CD

## 📚 Dokumentation

[Krav](Documentation/Requirements.md) · [Systemdesign](Documentation/SystemDesign.md) · [Databas](Documentation/DatabaseDesign.md) · [API](Documentation/ApiDesign.md)