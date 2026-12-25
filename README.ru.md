# Концентрические скругления

[English](README.md) · **Русский** · [Română](README.ro.md)

**Скилл для агентов, которые собирают и проверяют интерфейсы.**

Career Lab / Project.one / [dodon.one](https://dodon.one/)

**[Открыть демо](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html)** · [Читать скилл на английском](skills/concentric-border-radius/SKILL.md) · [Посмотреть схему](skills/concentric-border-radius/assets/corner-geometry.svg)

![Три вложенных скруглённых слоя, 64, 48 и 35 px; коралловые дуги на углах с общим центром](assets/cover.png)

У рамки радиус 48 px, внутренний отступ 14 px и граница 2 px. Вычитаем весь зазор в 16 px и получаем 32 px для внутреннего угла. Так у дуг остаётся общий центр.

```text
R_inner = max(0, R_outer − padding − border)
48 − 14 − 2 = 32 px
```

Если дизайн задаёт внутренний радиус, начни с него и прибавь отступ и толщину границы. Повтори расчёт для каждого уровня вложенности.

![У одинаковых радиусов центры разнесены, у вычисленного внутреннего радиуса центр общий](skills/concentric-border-radius/assets/corner-geometry.svg)

## Текст внутри рамки

Выровняй заголовок, описание и действие по одной линии. Отступ текста от внутренней поверхности задай отдельно от зазора между слоями. Проверь длинные строки, RTL и увеличенный текст. [Правила для текста](skills/concentric-border-radius/SKILL.md#place-text-inside-the-rounded-surface)

В демо можно менять размеры рамки, радиус, отступ и границу. Включи **Show text layout**, введи свой заголовок, описание и подпись действия. Обе карточки обновятся сразу. Отступ текста меняется через **Text padding**. Под каждым образцом видно, хватает ли отступа, чтобы текстовый блок не заходил в скругление. Для работы офлайн открой `demo.html` из скачанной папки.

## Проверка компонента

Запусти [браузерную проверку](skills/concentric-border-radius/assets/corner-checks.md#browser-audit) или возьми [тестовые задачи](assets/evals.md): четыре, где скилл нужен, и три, где нет. У самой проверки есть [браузерные тесты](tests/index.html): запусти локальный сервер в корне репозитория и открой `tests/`. [Пример логических углов](skills/concentric-border-radius/assets/corner-checks.md#logical-corners) показывает, как скругления зеркалятся в RTL.

## Установка

```sh
npx skills add kirilldodon2-ux/concentric-border-radius
```

Нужен Node 22. Команда спросит, каким агентам поставить скилл: Claude Code, Codex, Cursor, Antigravity, Copilot, Gemini CLI или другим.

Плагин для Claude Code:

```
/plugin marketplace add kirilldodon2-ux/concentric-border-radius
/plugin install concentric-border-radius@concentric-border-radius
```

Можно и вручную: скопируй папку [skills/concentric-border-radius](skills/concentric-border-radius) в `.claude/skills/` для Claude Code или в `.agents/skills/` для Codex, Cursor, Antigravity, GitHub Copilot, Gemini CLI, OpenCode и Windsurf. Локальной модели просто дай прочитать `SKILL.md`.

## Лицензия

[MIT](LICENSE) для скилла, скриптов, демо и документации. Условия для обложек — в [assets/README.md](assets/README.md).

[Геометрия CSS](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) · [Tailwind](https://tailwindcss.com/docs/border-radius) · [Концентрические углы в SwiftUI](https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric)
