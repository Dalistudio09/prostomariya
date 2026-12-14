# Просто Мария

Одностраничный сайт Марии Лим: курс «Инстаграм с 0» и мобильные фотосессии. Караганда.

## Локально

Нужен Node.js 22.

```bash
npm install
npm run dev
```

Сайт откроется на http://localhost:8080

Сборка:

```bash
npm run build
```

## GitHub

1. Создайте пустой репозиторий.
2. В папке проекта:

```bash
git init
git add .
git commit -m "Сайт Просто Мария"
git branch -M main
git remote add origin https://github.com/ВАШ-АККАУНТ/prosto-mariya.git
git push -u origin main
```

## Vercel

1. New Project → Import Git Repository.
2. Framework Preset: Other.
3. Build Command: `npm run build`.
4. Node.js: 22.x.
5. Deploy.

Переменные окружения не нужны. После деплоя сайт отдаёт главную, картинки из `public/` и `manifest.webmanifest`.
