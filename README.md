# Users API (Microservices + OpenAPI)

A minimal **Users API** with three endpoints, each implemented as a separate microservice module with its own OpenAPI spec.

## Endpoints

| Method | Path           | Description     | OpenAPI spec              |
|--------|----------------|-----------------|---------------------------|
| POST   | `/users`       | Create a user   | `src/services/create-user/openapi.yaml` |
| GET    | `/users`       | List all users  | `src/services/list-users/openapi.yaml`  |
| POST   | `/users/delete`| Delete a user   | `src/services/delete-user/openapi.yaml` |

## OpenAPI specs

- **Per-endpoint specs** (one per microservice):
  - `src/services/create-user/openapi.yaml`
  - `src/services/list-users/openapi.yaml`
  - `src/services/delete-user/openapi.yaml`
- **Combined spec**: `src/openapi.yaml` (or via `GET /specs/users-api` when the server is running).

Served at runtime:

- `GET /specs/create-user` → Create User OpenAPI YAML
- `GET /specs/list-users` → List Users OpenAPI YAML
- `GET /specs/delete-user` → Delete User OpenAPI YAML
- `GET /specs/users-api` → Combined OpenAPI YAML

## Run

```bash
npm install
npm start
```

Dev (with file watch):

```bash
npm run dev
```

## Example requests

**Create user**
```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com"}'
```

**List users**
```bash
curl http://localhost:3000/users
```

**Delete user**
```bash
curl -X POST http://localhost:3000/users/delete \
  -H "Content-Type: application/json" \
  -d '{"id":"user_1234567890_abc123"}'
```

Data is stored in memory (no database); suitable for demos and testing.
