# Концентрические скругления

[English](README.md) · **Русский** · [Română](README.ro.md)

**Скилл для агентов, которые собирают и проверяют интерфейсы.**

Career Lab / Project.one / [dodon.one](https://dodon.one/)

**[Открыть демо](https://kirilldodon2-ux.github.io/concentric-border-radius/demo.html)** · [Читать скилл на английском](SKILL.md) · [Посмотреть схему](assets/corner-geometry.svg)

![Три вложенных скруглённых слоя, 64, 48 и 35 px; коралловые дуги на углах с общим центром](assets/cover.png)

У рамки радиус 48 px, внутренний отступ 14 px и граница 2 px. Вычитаем весь зазор в 16 px и получаем 32 px для внутреннего угла. Так у дуг остаётся общий центр.

```text
R_inner = max(0, R_outer − padding − border)
48 − 14 − 2 = 32 px
```

Если дизайн задаёт внутренний радиус, начни с него и прибавь отступ и толщину границы. Повтори расчёт для каждого уровня вложенности.

![У одинаковых радиусов центры разнесены, у вычисленного внутреннего радиуса центр общий](assets/corner-geometry.svg)

## Текст внутри рамки

Выровняй заголовок, описание и действие по одной линии. Отступ текста от внутренней поверхности задай отдельно от зазора между слоями. Проверь длинные строки, RTL и увеличенный текст. [Правила для текста](SKILL.md#place-text-inside-the-rounded-surface)

В демо можно менять размеры рамки, радиус, отступ и границу. Включи **Show text layout**, введи свой заголовок, описание и подпись действия. Обе карточки обновятся сразу. Отступ текста меняется через **Text padding**. Под каждым образцом видно, хватает ли отступа, чтобы текстовый блок не заходил в скругление. Для работы офлайн открой `demo.html` из скачанной папки.

## Проверка компонента

Запусти [браузерную проверку](assets/corner-checks.md#browser-audit) или возьми [тестовые задачи](assets/evals.md): четыре, где скилл нужен, и три, где нет. У самой проверки есть [браузерные тесты](tests/index.html): запусти локальный сервер в корне репозитория и открой `tests/`. [Пример логических углов](assets/corner-checks.md#logical-corners) показывает, как скругления зеркалятся в RTL.

## Установка

Установи закреплённый релиз в папку скиллов проекта из корня репозитория:

```sh
mkdir -p .agents/skills
git clone --branch v1.2.0 --depth 1 \
  https://github.com/kirilldodon2-ux/concentric-border-radius.git \
  .agents/skills/concentric-border-radius
```

Или скопируй папку `concentric-border-radius` в каталог скиллов своего агента. Путь зависит от клиента и нужной области установки. [Формат Agent Skills](https://agentskills.io/specification)

Если репозиторий хранит скиллы в `.agents/skills/`, а Claude Code читает `.claude/skills/`, создай ссылку из корня репозитория.

```sh
mkdir -p .claude/skills
ln -s ../../.agents/skills/concentric-border-radius .claude/skills/concentric-border-radius
```

## Лицензия

[MIT](LICENSE) для скилла, скриптов, демо и документации. Условия для обложек — в [assets/README.md](assets/README.md).

[Геометрия CSS](https://www.w3.org/TR/css-backgrounds-3/#corner-shaping) · [Tailwind](https://tailwindcss.com/docs/border-radius) · [Концентрические углы в SwiftUI](https://developer.apple.com/documentation/swiftui/edge/corner/style/concentric)
