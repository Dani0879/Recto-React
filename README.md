# Reto React

Este proyecto es una aplicación React creada con Vite que consume una API de productos y permite filtrar por disponibilidad.

## Instalación

1. Clona el repositorio:
   ```bash
   git clone <url-del-repositorio>
   cd reto-react
   ```

2. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecución

Para ejecutar el proyecto en modo desarrollo:
```bash
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

## Construcción

Para construir el proyecto para producción:
```bash
npm run build
```

## Características

- Componentes funcionales con props
- Renderizado condicional y listas con keys
- Gestión de efectos con useEffect y estados con useState
- Lifting State Up para filtros
- Skeleton Loading mientras carga la API
- Empty State cuando no hay productos
- Diseño responsive con Tailwind CSS