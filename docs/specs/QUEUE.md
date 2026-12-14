# Черга SPEC

Веде лише планувальник (`docs/prompts/plan.md`). Виконавці цей файл не змінюють.

Статуси:
- **чернетка** — ще пишеться або є відкриті питання;
- **готово до роботи** — можна запускати;
- **в роботі** — сесія працює;
- **на рев'ю** — PR відкрито;
- **злито**;
- **чекає рішення № N**;
- **не потрібно**.

## 1. Черга

| SPEC | Суть | Пріор. | Залежить | Зона | Ресурс | Статус | Сесія / PR |
|---|---|---|---|---|---|---|---|
| [000](SPEC-000-green-lint.md) | Зелений гейт: 5 помилок lint `react-hooks` без зміни поведінки | P0 | — | `useArsenalSlider.ts`, `AudioPlayer.tsx` | — | злито | [PR #3](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/3) |
| [001](SPEC-001-vercel-spa-rewrite.md) | Пряме посилання й оновлення сторінки на Vercel (SPA-rewrite) | P0 | — | `vercel.json` | — | злито | [PR #1](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/1) |
| [002](SPEC-002-arsenal-data.md) | Дані арсеналу: тип `WeaponId`, довідка Ф-1, текст і ТТХ саме АКМ (числа звіряє команда в PR) | P0 | — | `features/arsenal/model/*`, `arsenal.service.ts` | — | злито | [PR #2](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/2) |
| [003](SPEC-003-feedback-form.md) | Форма фідбеку надсилає через Web3Forms; соцмережі-заглушки прибрано | P1 | ключ у Vercel (власник, паралельно) | `features/feedback/**`, `ContactSection/*` | — | злито | [PR #6](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/6) |
| [004](SPEC-004-akm-field-strip-clip.md) | Кліп `field_strip`: 7 кроків по 1 с, запікає скрипт у `models-src/akm.glb` | P1 | — | `scripts/bake-field-strip.mjs`, `scripts/prepare-models.mjs`, `models-src/akm.glb`, `public/models/akm*.ktx2.glb` | — | злито | [PR #7](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/7) |
| [005](SPEC-005-field-strip-mode.md) | Покроковий режим на ScenePage: 8 кроків, Далі/Назад, пояснення | P1 | 004 | `pages/ScenePage/**` (крім drawer), `features/arsenal/model/*` | — | злито | [PR #9](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/9) |
| 006 | Фікси за результатами тесту команди на телефонах | P1 | звіт команди | визначиться | — | чернетка | |
| [007](SPEC-007-info-drawer-styles.md) | Панель «?» видно й зручно читати | P0 | — | `WeaponInfoDrawer.module.css`, `.drawer` у `ScenePage.module.css` | — | злито | [PR #5](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/5) |
| [008](SPEC-008-not-found-page.md) | Сторінка «не знайдено» для хибних адрес | P2 | — | `App.tsx`, `pages/NotFoundPage/**` | — | злито | [PR #8](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/8) |
| [009](SPEC-009-og-meta.md) | OG-картинка й мета для прев'ю посилань | P2 | — | `index.html` `<head>`, `public/og.jpg` | — | злито | [PR #4](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/4) |
| [010](SPEC-010-mobile-polish.md) | Телефон: без соцмереж-заглушок у бургері, кнопки сцени ≥44 px | P1 | — | `MobileMenu.tsx`, `MobileMenu.module.css`, `SceneToolbar.module.css` | — | злито | [PR #10](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/10) |
| [011](SPEC-011-og-image.md) | OG-картинка: розібраний АКМ + слоган Hero + назва | P1 | 009 | `public/og.jpg`, `og:image:alt` в `index.html` | — | злито | [PR #11](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/11) — модель ~50% ширини: у SPEC «60–70%» суперечило квадрату 630×630, пріоритет квадрата |
| [012](SPEC-012-scene-polish.md) | Сцена: без зайвого скролу, `lvh`, горизонталь телефона, «Почати спочатку» з нуля, `aria-live` | P1 | 005, 010 | `pages/ScenePage/**` (крім drawer) | — | злито | [PR #12](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/12) |
| [013](SPEC-013-home-buttons-hero.md) | Головна: «розпочати» → /lab, «гід» → /lab, «дізнатись більше» → /lab/akm; заголовок Hero світліший | P0 | — | `shared/CTAButton/**`, `HeroSection.*`, `AboutSection.*`, `CTASection.tsx` | — | злито | [PR #14](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/14) |
| [014](SPEC-014-slider-active-state.md) | Слайдер зброї: вибрану картку й стрілки добре видно | P1 | — | `ArsenalSection/WeaponSlider/**` | — | злито | [PR #13](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/13) |
| [015](SPEC-015-guide-3d.md) | 3D-гід (`soldier.glb` з TactiForge): `Idle`/`Talking` за озвучкою; дрони — «Озвучка готується» | P2 | — | `GuideSection/**`, `models-src/soldier.glb`, `prepare-models.mjs`, `public/models/soldier.ktx2.glb` | — | злито | [PR #15](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/15) |
| [016](SPEC-016-tune-materials-idempotent.md) | `tuneMaterials` ідемпотентний: рельєф АКМ не тане від повторних заходів | P1 | — | `shared/Scene3D/tuneMaterials.ts`, `useTunedMaterials.ts` | — | злито | [PR #16](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/16) |
| [017](SPEC-017-guide-poster.md) | Заглушка гіда = перший кадр 3D (світло, масштаб, `Idle` t=0), підміни не видно | P1 | 015 | `assets/images/guide.webp`, `GuideSection/GuideFigure/**` | — | злито | [PR #17](https://github.com/TimohaVysochynskyi/DigitalArmsLab/pull/17) — IoU 0.984 (1440) / 0.996 (390); докази в гілці `evidence/spec-017` (не мерджити, видалити після рев'ю) |
| [018](SPEC-018-scene-refit-on-remount.md) | Сцена: на повторному вході зброя того самого розміру й по центру | P1 | — | `WeaponViewer/WeaponModel.tsx`, `viewer.math.ts` | — | в роботі | сесія `spec-018-refit` |

Чернетки — з аудиту 12.12.2026 (`CLAUDE.md`, «Відомі дефекти»; `docs/research.md`). Перед запуском кожну деталізує планувальник разом із власником.

## 2. Рішення власника

| № | Питання | Варіанти / рекомендація | Відповідь |
|---|---|---|---|
| 1 | Куди йдуть відправлені форми фідбеку | безкоштовний сервіс форм (Web3Forms / Formspree) · Google Form · mailto | Web3Forms, ключ у `VITE_WEB3FORMS_KEY` (13.12) |
| 2 | Як назвати новий кліп і чи лишати старий `diassemble` | Рекомендація: новий кліп `field_strip`, а `diassemble`/`assemble` лишити — на них тримається хореографія HomePage (скраб у CTA). Треба доповнити принцип у CLAUDE.md списком кліпів | `field_strip`, старі лишаються (13.12). Запікає скрипт, не Blender-реекспорт |
| 3 | Хто верстає панель «?» | агент за SPEC · власник | Агент за SPEC-007 (13.12) |
| 4 | Куди ведуть кнопки головної | — | «розпочати» → `/lab`, «спробуй голосового гіда» → `/lab`, «дізнатись більше» → `/lab/akm` (14.12) |
| 5 | Як зробити стрілки слайдера помітними | — | Логіку не міняти, лише яскравіше виділення й стрілки (14.12) |
| 6 | Як освітлити заголовок Hero | — | На крок світліше: білий + #a9a9a9 (14.12) |
| 7 | Озвучка дронів | — | Відкладено після 15.12; до того — «Озвучка готується» (14.12) |

## 3. Знахідки
Сюди планувальник переносить «Нові знахідки» з PR. Формат: файл:рядок — сценарій — важливість — з якого PR.

- ~~`src/pages/ScenePage/ui/WeaponInfoDrawer` — відкрита панель «?» стоїть за лівим краєм екрана~~ — вирішено SPEC-007 (PR #5): CSS — заготовка (так і на `main`). Довідку на сайті не видно взагалі. **Важливо до 15.12.** Верстка — зона власника. — PR #2
- Рік у картках означає різне (ПМ 1949 — розробка, Beretta 1975 — виробництво, АКМ 1959 — прийняття на озброєння). Потрібне одне правило — команда (контент). — PR #2
- `src/features/arsenal/index.ts` не експортує `WeaponId` — низька — PR #2
- `useArsenalSlider.ts:167` — якщо список зброї заміниться коротшим, захист від дрейфу може зсунути стартовий індекс у тому самому рендері. З mock недосяжно — низька — PR #3
- ~~`src/App.tsx` — немає маршруту `*`~~ — вирішено SPEC-008 (PR #8)
- Після SPA-rewrite відсутній файл повертає `index.html` з кодом 200: завантажувач моделі падає з помилкою розбору замість «не знайдено». — незначно — PR #1
- `og.jpg` (PR #4): кадр Hero майже чорний — прев'ю в месенджерах без назви й зброї. Варіант: рендер АКМ або напис поверх кадру — рішення власника. — PR #4 → SPEC-011
- `MobileMenu.tsx`: у бургер-меню досі соцмережі з `href="#"` — середня (видно з телефона) — PR #6 → SPEC-010
- Панель «?» на 601–768 і в горизонтальній орієнтації телефона вузька (240–337 px) — можливо, потрібен планшетний брейкпоінт — PR #5
- `feedback`: схема yup вантажиться ліниво (`loadFeedbackValidationSchema()`), щоб не роздувати перший чанк HomePage (29 → 69 КБ) — відхилення від конвенції, погоджує власник — PR #6
- На сторінці «не знайдено» футер лишається нижче екрана — зайвий вертикальний скрол; правка в Layout — низька — PR #8
- ~~Крок 5 (зворотний механізм) з дефолтного ракурсу майже не видно~~ — вирішено в PR #9 (`18fa71f`): у кроку є свій ракурс камери (поле `view`, SPEC-005 п. 7). Інші кроки команда оцінює на preview
- Кнопки тулбара на ≤600 — 36 px замість 44 (тач-ціль) — верстка — PR #9 → SPEC-010
- «Почати спочатку» ставить позу кроку 1, але не програє зняття магазина ще раз — дрібниця — PR #9 → SPEC-012
- Ландшафт телефона (844×390): панель кроку налазить на посилання «назад» — дрібниця — PR #9 → SPEC-012
- `aria-live` монтується разом із панеллю: «Крок 1 з 8» при вході скрінрідер може не озвучити — дрібниця — PR #9 → SPEC-012
- ScenePage прокручується (документ 1260 при в'юпорті 900): `.page` має `height: 100vh` + падінги; було й до PR — дрібниця — PR #9. Там же (`ScenePage.module.css:4`) `100vh` замість `lvh` всупереч правилу одиниць висоти — PR #10 → SPEC-012
- Зона SPEC-005 не включала `features/arsenal/hooks` і `services`, але п. 1 їх вимагав — виконавець додав за патерном фічі; у наступних SPEC зону фічі писати цілком
- `FieldStripPanel.module.css` (landscape) — у колонці 280 px «Почати спочатку» переноситься на 2 рядки, тексту кроку видно ~90 px, решта прокручується — косметика — PR #12
- `useFieldStripPlayback.ts:50` — перезапуск ефекту посеред повтору пропустить фазу «зібрати»; на практиці малоймовірно — низька — PR #12
- Landscape-медіазапит сцени спрацьовує й на низькому широкому вікні десктопа (1440×480) — прийнятно — низька — PR #12
- `WeaponSlider.module.css` `.slide { outline: none }` — фокус клавіатури на активній картці не видно — низька — PR #13
- Трек слайдера їде 0.45 с і при `prefers-reduced-motion` (rebase безкінечності чекає `transitionend`) — низька — PR #13
- `AboutSection.module.css` — Safari < 17.6 не знає `safe`: текст кнопки гіда на ~1 px вище — косметика — PR #14
- **`shared/Scene3D/tuneMaterials.ts:56` — `normalScale`/`roughness` множаться на місці на закешованій сцені: кожне повторне монтування (Лаб → `/lab/akm` → назад → знову) послаблює рельєф АКМ (0.9 → 0.81 → …) — середня** (зберігати оригінали в `userData`) — PR #15 → SPEC-016
- Поява 3D-гіда — довга задача 0.3–0.6 с при CPU×4; спробувати прогрів `initTexture`, як `SceneWarmup` — низька–середня — PR #15
- `GuideScene.tsx` копіює `FrameloopGate` і `useSceneActivity` — винести в `shared` — низька — PR #15
- `LaboratoryPage.tsx:15` — коментар «Немає важкого 3D» тепер неточний — низька — PR #15
- `GuideSection.tsx` — поки `weapon === null`, під описом ні плеєра, ні напису — низька — PR #15
- Ліцензія моделі солдата невідома (анімації Mixamo — безкоштовні) — з'ясувати до монетизації разом з іншими — PR #15
- Заглушка гіда `guide.webp` — старий рендер з іншим світлом/масштабом/позою, підміна на 3D помітна (власник, 14.12) → SPEC-017
- **`WeaponModel.tsx:69` — на повторних входах на `/lab/akm` модель менша й правіше: `Box3.setFromObject(scene)` рахує габарит закешованої сцени разом із масштабом від попереднього монтування (≈0.094). Видно на демо — важлива** — PR #16 → SPEC-018
- До SPEC-016 dev (StrictMode) подвоював множники матеріалів: якщо `MATERIALS` підбирали в dev, вони підібрані під подвоєні значення — низька — PR #16
- Спільні матеріали (АКМ: 12 мешів на 6 матеріалів) старий код множив стільки разів, скільки мешів їх ділять (до 3); SPEC-016 цю кратність зберіг, щоб вигляд не змінився. Прибирати — рішення власника після демо — низька — PR #16
- `guide.config.ts` — коментар «tuneMaterials множить на місці» стане неправдою після SPEC-016 — низька — PR #16
