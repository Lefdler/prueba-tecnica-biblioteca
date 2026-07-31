# Sistema de Gestión de Biblioteca
Prueba para la gestión de usuarios, catálogo de libros, ejemplares y préstamos de biblioteca. Desarrollado con Spring Boot y React.

---

## Requisitos Previos

* **Docker Desktop** instalado y en ejecución.
* **Git** para clonar el repositorio.

---

## Despliegue con Docker

Ejecutar los siguientes comandos en la terminal para clonar, construir y levantar el proyecto completo (Base de datos PostgreSQL, Backend y Frontend):

bash
# 1. Clonar el repositorio
git clone [https://github.com/Lefdler/prueba-tecnica-biblioteca.git](https://github.com/Lefdler/prueba-tecnica-biblioteca.git)

# 2. Ingresar al directorio del proyecto
cd prueba-tecnica-biblioteca

# 3. Levantar la base de datos PostgreSQL
docker-compose up -d postgres-db

# 4. Construir las imágenes Docker del Backend y Frontend
docker-compose build

# 5. Iniciar la aplicación completa en segundo plano
docker-compose up -d

# 6. Verificar que todos los servicios estén corriendo
docker ps



## Recomendaciones

Para que los 6 comandos del `README.md` funcionen sin requerir Java o Node instalados en el local, hay que asegurarse de que el archivo `docker-compose.yml` contenga los siguientes parametros:

yaml
version: '3.8'

services:
  postgres-db:
    image: postgres:15-alpine
    container_name: biblioteca-postgres
    environment:
      POSTGRES_DB: biblioteca_db
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secretpassword
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: biblioteca-backend
    ports:
      - "8080:8080"
    environment:
      DB_URI: jdbc:postgresql://postgres-db:5432/biblioteca_db
      DB_USER: admin
      DB_PASSWORD: secretpassword
    depends_on:
      - postgres-db

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    container_name: biblioteca-frontend
    ports:
      - "5173:5173"
    depends_on:
      - backend

volumes:
  postgres_data:
