# Project Manager API

Node.js, Express, Prisma, PostgreSQL.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env` and put your PostgreSQL password
3. `npx prisma migrate dev --name init`
4. `npm start`

Tests: open `tests.http` with the VS Code "REST Client" extension. Run them in order on an empty database.

## Who owns what
| Resource | Owner | Endpoints |
|---|---|---|
| users | Member A | GET, POST /users and GET, PATCH, DELETE /users/:id |
| projects | Member A | GET, POST /projects and GET, PATCH, DELETE /projects/:id |
| tasks | Member A | GET, POST /tasks and GET, PATCH, DELETE /tasks/:id |
| comments | Member B | GET, POST /comments and GET, PATCH, DELETE /comments/:id |
| tags | Member B | GET, POST /tags and GET, PATCH, DELETE /tags/:id |
| attachments | Member B | GET, POST /attachments and GET, PATCH, DELETE /attachments/:id |

Also: POST and DELETE /tasks/:id/tags/:tagId, and GET /tasks?done=true&sort=title&page=1
# api-project
