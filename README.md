# Angular CRUD API

Proyecto API REST básico en Node + TypeScript (compilado en `build/`).

Contenido
- `src/` - código TypeScript fuente
- `build/` - JS compilado (lista para ejecutar con `node`)
- `database/database.sql` - dump SQL con estructura y datos de ejemplo

Requisitos
- Node.js (>=12)
- MySQL / MariaDB o Docker

Arrancar localmente (opciones)

1) Usando MySQL local

  - Asegúrate de que MySQL está corriendo y existe la base de datos `database`.
  - Importa el SQL si hace falta:

    ```powershell
    cd C:\Users\NAME\Desktop\angular-crud-api
    mysql -u root -p < .\database\database.sql
    ```

  - Ajusta la conexión si tu contraseña no está vacía: edita `src/keys.ts` y cambia `password`.

2) Usando Docker (rápido y aislado)

  ```powershell
  docker run --name mysql-angular-crud -e MYSQL_ROOT_PASSWORD=root -e MYSQL_DATABASE=database -v "C:\Users\NAME\Desktop\angular-crud-api\database":/docker-entrypoint-initdb.d -p 3306:3306 -d mysql:5.7
  docker logs -f mysql-angular-crud
  ```

  Si usas la contraseña `root`, actualiza `src/keys.ts` para usar `password: 'root'`.

Ejecutar la API

  1. Instala dependencias (si no lo has hecho):

     ```powershell
     cd C:\Users\Name\Desktop\angular-crud-api
     npm install
     ```

  2. Ejecuta el servidor (compilado):

     ```powershell
     node build/index.js
     ```

  3. Opcional (desarrollo): compilar en watch y usar nodemon

     ```powershell
     npx tsc -w
     npm run dev
     ```

Endpoints de ejemplo
- `GET /` → lista rutas disponibles
- `GET /api/v1/users` → lista usuarios (datos de ejemplo incluidos)
- `GET /api/v1/orders` → órdenes
- `GET /api/v1/ordersproducts` → productos de órdenes


