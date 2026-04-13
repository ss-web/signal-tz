# Signal Lab — Submission Checklist

Заполни этот файл перед сдачей. Он поможет интервьюеру быстро проверить решение.

---

## Репозиторий

- **URL**: `https://github.com/ss-web/signal-tz`
- **Ветка**: `main`
- **Время работы** (приблизительно): `6-8` часов

---

## Запуск

```bash
# Команда запуска:
docker compose up -d --build

# Команда проверки:
curl http://localhost:3001/metrics
# затем открыть UI/Grafana и запустить сценарий
# UI: http://localhost:3000
# Grafana: http://localhost:3002

# Команда остановки:
docker compose down -v

```

**Предусловия**: Docker Desktop (Compose v2), свободные порты 3000/3001/3002/9090/3100/5432

---

## Стек — подтверждение использования

| Технология           | Используется? | Где посмотреть                                                             |
| -------------------- | :-----------: | -------------------------------------------------------------------------- |
| Next.js (App Router) |       ☑       | `apps/web/src/app/*`                                                       |
| shadcn/ui            |       ☑       | `apps/web/src/components/ui/*`                                             |
| Tailwind CSS         |       ☑       | `apps/web/src/app/globals.css`, `apps/web/tailwind.config.*`               |
| TanStack Query       |       ☑       | `apps/web/src/app/providers.tsx`, `apps/web/src/widgets/run-history/*`     |
| React Hook Form      |       ☑       | `apps/web/src/widgets/run-scenario/*`                                      |
| NestJS               |       ☑       | `apps/api/src/main.ts`                                                     |
| PostgreSQL           |       ☑       | `docker-compose.yml` (`postgres` service)                                  |
| Prisma               |       ☑       | `apps/api/prisma/schema.prisma`, `apps/api/prisma/migrations/*`            |
| Sentry               |       ☑       | `apps/api/src/sentry.ts`, `SENTRY_DSN` env                                 |
| Prometheus           |       ☑       | `infra/prometheus/prometheus.yml`                                          |
| Grafana              |       ☑       | `infra/grafana/provisioning/*`, `infra/grafana/dashboards/signal-lab.json` |
| Loki                 |       ☑       | `infra/loki/local-config.yaml`, `infra/promtail/config.yml`                |

---

## Observability Verification

Опиши, как интервьюер может проверить каждый сигнал:

| Сигнал            | Как воспроизвести                                        | Где посмотреть результат                                           |
| ----------------- | -------------------------------------------------------- | ------------------------------------------------------------------ |
| Prometheus metric | UI → Run scenario (`log_spam`/`cpu_burn`/`system_error`) | `http://localhost:3001/metrics` → `signal_lab_scenario_runs_total` |
| Grafana dashboard | Выполнить 2-3 разных сценария                            | `http://localhost:3002` → dashboard **Signal Lab**                 |
| Loki log          | Run scenario `log_spam`                                  | Grafana → Explore → Loki → query `{job="signal-lab-api"}`          |
| Sentry exception  | (нужно задать `SENTRY_DSN`) → Run `system_error`         | В вашем Sentry проекте появится exception                          |

---

## Cursor AI Layer

### Custom Skills

| #   | Skill name                | Назначение                                                    |
| --- | ------------------------- | ------------------------------------------------------------- |
| 1   | `observability-playbook`  | Добавление/проверка сигналов (metrics/logs/dashboard/sentry)  |
| 2   | `fsd-slice-generator`     | Генерация FSD-слайсов на фронте с правильными границами       |
| 3   | `nestjs-prisma-endpoint`  | Добавление endpoint'ов NestJS + Prisma с validation + Swagger |
| 4   | `orchestrator-signal-lab` | Orchestrator с context economy + resume                       |

### Commands

| #   | Command               | Что делает                                     |
| --- | --------------------- | ---------------------------------------------- |
| 1   | `signal-lab-up`       | Поднимает весь стек через Docker Compose       |
| 2   | `signal-lab-down`     | Останавливает стек и чистит volumes            |
| 3   | `api-prisma-generate` | Генерирует Prisma Client после изменений схемы |

### Hooks

| #   | Hook                                                          | Какую проблему решает                                             |
| --- | ------------------------------------------------------------- | ----------------------------------------------------------------- |
| 1   | `beforeShellExecution` (`node .cursor/hooks/shell-safety.js`) | Просит подтверждение перед потенциально разрушительными командами |
| 2   | `beforeSubmitPrompt` (prompt hook)                            | Ловит попытки заменить обязательный стек / утечку секретов        |

### Rules

| #   | Rule file                                  | Что фиксирует                                    |
| --- | ------------------------------------------ | ------------------------------------------------ |
| 1   | `.cursor/rules/001-stack-guardrails.md`    | Guardrails по обязательному стеку                |
| 2   | `.cursor/rules/002-frontend-fsd.md`        | FSD-структура и import boundaries                |
| 3   | `.cursor/rules/003-backend-conventions.md` | Конвенции NestJS/Prisma + observability контракт |

### Marketplace Skills

| #   | Skill                    | Зачем подключён                                     |
| --- | ------------------------ | --------------------------------------------------- |
| 1   | `create-hook`            | Быстро и корректно создавать hooks.json + скрипты   |
| 2   | `create-rule`            | Системно оформлять rules и конвенции                |
| 3   | `update-cursor-settings` | Настраивать editor settings под проект              |
| 4   | `update-cli-config`      | Настраивать Cursor CLI конфиг под автоматизацию     |
| 5   | `canvas`                 | Делать визуальные демо/диаграммы при необходимости  |
| 6   | `babysit`                | Поддерживать PR merge-ready (комменты/CI/конфликты) |

**Что закрыли custom skills, чего нет в marketplace:**
Repo-специфичная observability-проверка (Grafana/Loki/Prometheus), FSD-границы и orchestrator с context.json.

---

## Orchestrator

- **Путь к skill**: `.cursor/skills/orchestrator-signal-lab.md`
- **Путь к context file** (пример): `.cursor/skills/orchestrator/context.json`
- **Сколько фаз**: `4` (Load context → Decompose → Execute → Verify/Handoff)
- **Какие задачи для fast model**: декомпозиция, механические правки, конфиги, простые UI/CRUD
- **Поддерживает resume**: да

---

## Скриншоты / видео

- ![UI with scenarios](https://ss-web.ru/assets/screenshots/ui-run-history.jpg) UI приложения
- ![Signal Lab Dashboard](https://ss-web.ru/assets/screenshots/grafana-full-dashboard.jpg) Grafana dashboard с данными
- ![Loki Logs](https://ss-web.ru/assets/screenshots/loki-logs.png) Loki logs
- ![Sentry error](https://ss-web.ru/assets/screenshots/sentry-error.png) Sentry error

(Приложи файлы или ссылки ниже)

---

## Что не успел и что сделал бы первым при +4 часах

Вроде всё успел. Какое-то время боролся с зависимостями и призмой. Локи не сразу заработал.
Заменил express на fastify для ускорения движка. Я не оплачивал курсор в этом месяце, так что пришлось уложиться в меньшее количество промптов. +Grok 3

---

## Вопросы для защиты (подготовься)

1. Почему именно такая декомпозиция skills?
2. Какие задачи подходят для малой модели и почему?
3. Какие marketplace skills подключил, а какие заменил custom — и почему?
4. Какие hooks реально снижают ошибки в повседневной работе?
5. Как orchestrator экономит контекст по сравнению с одним большим промптом?
