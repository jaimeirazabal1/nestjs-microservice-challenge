## nestjs-microservice-challenge

Monorepo minimal listo para producción con 2 apps NestJS:

- Gateway HTTP (puerto 3000)
- Users microservicio TCP (puerto 4001)

### Arranque

```bash
npm install
npm run dev:all
```

### Pruebas manuales

```bash
# Listar (Gateway -> Users)
curl -s http://localhost:3000/api/users | jq

# Crear
curl -s -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada"}' | jq

# Obtener 1
curl -s http://localhost:3000/api/users/1 | jq
```

### Notas

- CORS habilitado en Gateway.
- Validación con class-validator en Gateway y revalidación en Users.
- Si `findOne` no existe, Gateway responde 404.
