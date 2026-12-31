# ![Awakener's Orb](https://web.poecdn.com/image/Art/2DItems/Currency/TransferOrb.png) Awakened PoE Trade + Regex Panel

A fork of [Vlad-Linnik/awakened-poe-trade-loot-filter](https://github.com/Vlad-Linnik/awakened-poe-trade-loot-filter) (itself based on [Awakened PoE Trade](https://github.com/SnosMe/awakened-poe-trade)) that adds a **stash regex panel**: save your stash search regexes and run them with one click.

➡ **[Download (Windows)](https://github.com/kotofei52/awakened-poe-trade-loot-filter/releases/latest)** — install `Awakened PoE Trade Setup <version>.exe`, it updates itself.

[Русская версия ниже](#русский)

## What this fork adds

**Regex panel** — a panel with your saved stash search regexes: click an entry to search the stash for that regex. It is hidden in the game by default; the hotkey (default **Alt + W**, configured in *Settings → Hotkeys*) toggles the panel over the game independently of the overlay key. Opening the overlay (**Shift + Space**) always shows the panel while the widget exists — even if it was hidden over the game with the hotkey.

- add, remove and reorder entries, give them friendly names and set the panel title in *Settings → Regex panel* or from the main menu (**Shift + Space** → *Regex panel*); the widget controls (hide / edit / move / delete) are shown only when the overlay is open, not when the panel is toggled over the game with the hotkey;
- the last clicked entry is marked with a small dot while the panel stays open (the mark resets when the panel is hidden or closed); it can be turned off with *Mark last clicked button* in the regex panel editor;
- entries longer than 250 characters (the stash search limit) are highlighted red.

## Updates

A GitHub Actions workflow in this repository runs daily:
1. merges new commits of the parent fork [Vlad-Linnik/awakened-poe-trade-loot-filter](https://github.com/Vlad-Linnik/awakened-poe-trade-loot-filter);
2. merges new commits of the original app [SnosMe/awakened-poe-trade](https://github.com/SnosMe/awakened-poe-trade);
3. builds Windows releases (version = original version + 3-digit build number, e.g. `3.30.102003`);
4. publishes them here — the installed app downloads updates from this repository only.

If new changes conflict, the workflow opens an issue instead of publishing a broken build.

The portable exe does not update itself.

## Development

Same as the original app — see [DEVELOPING.md](./DEVELOPING.md). The regex panel lives in `renderer/src/web/regex-panel/` and `main/src/windowing/PinnedAreas.ts`; everything else comes from the original app and the parent fork.

---

## Русский

Форк [Vlad-Linnik/awakened-poe-trade-loot-filter](https://github.com/Vlad-Linnik/awakened-poe-trade-loot-filter) (основанного на [Awakened PoE Trade](https://github.com/SnosMe/awakened-poe-trade)), в который добавлена **панель regex**: сохраняйте регулярные выражения для поиска по сундуку и запускайте их в один клик.

➡ **[Скачать (Windows)](https://github.com/kotofei52/awakened-poe-trade-loot-filter/releases/latest)** — установите `Awakened PoE Trade Setup <версия>.exe`, программа обновляется сама.

### Что добавлено

**Панель regex** — панель с сохранёнными регулярными выражениями для поиска по сундуку: нажмите на запись, чтобы искать по этому выражению в сундуке. В игре по умолчанию скрыта; хоткей (по умолчанию **Alt + W**, настраивается в *Настройки → Hotkeys*) переключает панель поверх игры независимо от клавиши оверлея. При открытии оверлея (**Shift + Space**) панель показывается всегда, пока виджет не удалён — даже если она была выключена в игре хоткеем.

- добавлять, удалять и менять порядок записей, задавать им понятные названия и заголовок панели можно в *Настройки → Regex panel* или в основном меню (**Shift + Space** → *Regex panel*); кнопки управления виджетом (скрыть / изменить / двигать / удалить) показываются только в открытом оверлее, а не при показе панели по хоткею поверх игры;
- последняя нажатая запись помечается маленькой точкой, пока панель открыта (метка сбрасывается при скрытии или закрытии панели); это можно выключить галочкой *Помечать последнюю нажатую кнопку* в редакторе панели регексов;
- слишком длинные для поля поиска записи (больше 250 символов) подсвечиваются красным.

### Обновления

GitHub Actions в этом репозитории каждый день вливает новые версии родительского форка [Vlad-Linnik/awakened-poe-trade-loot-filter](https://github.com/Vlad-Linnik/awakened-poe-trade-loot-filter) и [оригинала](https://github.com/SnosMe/awakened-poe-trade), собирает релиз и публикует его здесь — установленная программа обновляется только отсюда. Если новые изменения конфликтуют, вместо сломанной сборки создаётся issue. Portable-версия сама не обновляется.

---

Original app by [SnosMe](https://github.com/SnosMe) and contributors. MIT license.

---

<!-- AI-NOTE:BEGIN -->
**Made with AI.** This repository (the regex panel, its documentation and the related tooling) was written by an AI coding agent, with a human directing the work and testing the result.
<!-- AI-NOTE:END -->

**Сделано с помощью ИИ.** Этот репозиторий (панель regex, документация и сопутствующие инструменты) написан ИИ-агентом; человек руководил работой и проверял результат.
