# HR Panel

Веб-приложение для работы с кандидатами, вакансиями, HR-документами и рекомендациями по дальнейшему этапу подбора персонала.

Система использует документно-ориентированную базу данных MongoDB для хранения кадровых данных и серверную логику для расчёта показателя соответствия кандидата требованиям вакансии.

## Состав

- `backend` — серверная часть на Node.js + Express + MongoDB
- `frontend` — клиентская часть на React + Vite
- `import_samples` — примеры JSON-файлов для импорта данных

## Основные возможности

- просмотр списка кандидатов;
- просмотр вакансий и HR-документов;
- импорт данных из JSON-файла;
- расчёт рекомендации по кандидату;
- отображение аналитики по кадровым данным.

## Запуск

1. Запустите MongoDB локально.
2. Откройте проект в VS Code.

### Backend

```bash
cd backend
npm install

Создайте `.env` из примера:

PowerShell:

```powershell
Copy-Item .env.example .env
```

cmd:

```cmd
copy .env.example .env
```

Заполните базу демонстрационными данными:

```bash
npm run seed
```

Запустите сервер:

```bash
npm run dev
```

Проверка API:

```text
http://localhost:5000/api/health
```

### Frontend

Во втором терминале:

```bash
cd frontend
npm install
npm run dev
```

Откройте:

```text
http://localhost:5173
```

## Импорт данных

На странице `Импорт JSON` можно загрузить файл:

```text
import_samples/hr_import_sample_large.json
```

## Сброс базы

В Mongo Shell:

```javascript
use hr_dss_db
db.dropDatabase()
```

После этого снова выполните:

```bash
cd backend
npm run seed
npm run dev
```
