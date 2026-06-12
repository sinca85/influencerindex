# Influencer Index

Base MVP para una plataforma/directorio de creadores e influencers por ubicación, rubro, red social y cantidad de seguidores.

## Stack

- Next.js 15 / App Router
- React
- Ant Design
- MongoDB Atlas preparado
- Deploy pensado para Vercel

## Instalación local

```bash
npm install
npm run dev
```

Abrir: http://localhost:3000

## Variables de entorno

Copiar `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Variables:

```env
MONGODB_URI=mongodb+srv://USER:PASSWORD@cluster.mongodb.net/influencer-index?retryWrites=true&w=majority
MONGODB_DB=influencer-index
NEXT_PUBLIC_SITE_NAME=Influencer Index
```

Si no configurás Mongo, la app usa datos mock para poder trabajar visualmente.

## Deploy en Vercel

1. Crear repo en GitHub.
2. Subir este proyecto.
3. Importar repo desde Vercel.
4. Agregar variables de entorno en Project Settings → Environment Variables.
5. Deploy.

## Endpoints

- `GET /api/creators` lista creadores con filtros.
- `POST /api/creators` crea un creador manual/mock.
- `GET /api/stats` devuelve métricas generales.

## Próximos pasos técnicos

- Conectar OAuth real: YouTube, TikTok, Instagram/Meta.
- Crear login para creadores y marcas.
- Guardar perfiles conectados en Mongo.
- Agregar panel privado para completar ciudad, nicho, idiomas y portfolio.
- Agregar ranking por ciudad/categoría.
- Agregar modo premium para marcas.
