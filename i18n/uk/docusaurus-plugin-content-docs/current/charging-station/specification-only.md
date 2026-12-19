---
title: Лише специфікація (22 травня)
sidebar_label: Лише специфікація
sidebar_position: 3.5
slug: /charging-station/specification-only
description: Специфікація польового зарядного кейса від 22 травня — один кейс, у якому зібрані живлення, планшети й кабелі, тож достатньо відкрити кришку і працювати.
---

import styles from '@site/src/components/SpecShowcase/styles.module.css';

# Лише специфікація (22 травня)

<div className={styles.page}>

<div className={styles.hero}>
<div>

<p className={styles.eyebrow}>Польовий зарядний кейс · Специфікація · 22 травня</p>

<p className={styles.tagline}>Відкриваєш кришку кейса — і вже готовий працювати.</p>

<p className={styles.lead}>Один кейс, у якому повністю інтегровані живлення (акумулятори, зарядні пристрої) та пристрої. Більше не треба возити планшети, кабелі й павербанки в окремих рюкзаках і кейсах і заряджати по ланцюжку: планшет — від павербанка, павербанк — від EcoFlow або генератора.</p>

<div className={styles.actions}>

[Повна специфікація](#technical-specifications)

[Завершені кейси](/docs/charging-station/Y-completed-cases)

[Огляд](./overview/readme.md)

</div>

</div>
<figure className={styles.media}>

![Відкритий завершений зарядний кейс просто неба з планшетом, закріпленим у кришці, поруч ноутбук і пульт дрона](/img/y-completed-cases/02-number-two/02-number-two-img19.jpg)

<figcaption className={styles.caption}>Завершений зарядний кейс, відкритий і готовий до роботи. Більше фото: [Завершені кейси](/docs/charging-station/Y-completed-cases).</figcaption>

</figure>
</div>

<div className={styles.tiles}>
<div className={styles.tile}>
<span className={styles.tileValue}>60Ah</span>
<span className={styles.tileLabel}>Li-Ion акумулятор, 12V (BMC), 12.6V</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>3 планшети</span>
<span className={styles.tileLabel}>1 закріплений на кришці, 2 перевозяться в основному відсіку</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>10 дюймів</span>
<span className={styles.tileLabel}>Універсальні кріплення для планшета</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>220V</span>
<span className={styles.tileLabel}>Знімний кабель до генератора або EcoFlow</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>1 кейс = 1 конструкція</span>
<span className={styles.tileLabel}>Єдиний дизайн для всіх майбутніх кейсів</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>Type-C</span>
<span className={styles.tileLabel}>Вихід із герметичною гумовою заглушкою</span>
</div>
</div>

## Ситуація {#situation}

У нас багато пристроїв. Згортання позиції забирає багато часу. Зараз планшети, кабелі й павербанки перевозять окремо (у різних рюкзаках, кейсах тощо).

Планшет повністю розряджається за день, потім його заряджають від павербанка, а павербанк — через EcoFlow або генератор. Це забирає багато енергії (можливо, зусиль?).

## Проблеми, які ми хочемо вирішити {#problems-we-aim-to-solve}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚡</span>Швидке розгортання</p>

Швидке розгортання/передислокація.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🛡️</span>Захист обладнання</p>

Захист цінного обладнання.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Один кабель 220V</p>

Використання знімного кабелю 220V для підключення всього кейса до генератора або EcoFlow.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⏱️</span>Мінімум простою</p>

Мінімальний простій.

</div>
</div>

## Загальна концепція {#overall-concept}

:::tip[Ключова ідея]
Ключова ідея: відкриваєш кришку кейса — і вже готовий працювати.

Усе живлення (акумулятори, зарядні пристрої) та пристрої повністю інтегровані.
:::

Усі майбутні кейси мають дотримуватися єдиного дизайну, що спрощує планування внутрішніх компонентів (павербанк, акумулятори тощо).

**Один кейс = одна конструкція.**

Це також знижує витрати, адже всі деталі замовлятимемо оптом.

## Необхідні компоненти кейса {#essential-components-for-the-case}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔋</span>BMS</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🧵</span>Проводка</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🧱</span>Акумуляторний відсік</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚙️</span>Плати для роботи павербанка</p>

Схеми для роботи павербанка

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Зарядний блок</p>
</div>
</div>

## Схема зарядного кейса від Віталія {#vitaliy-scheme}

Намальована від руки схема зарядного кейса від Віталія, перенесена сюди з його нотаток ([Нотатки Віталія](/docs/charging-station/notes/vit-main#віталій-25052025)): входи 220V, 12V і Solar йдуть на MPPT Victron 15/75, далі BMS (активна/пасивна) та АКБ LiFePO4, а на виході — 220V Baseus, USB Type-C/A та автомобільна розетка.

<figure className={styles.scheme}>

![Намальована від руки схема Віталія: входи 220v, 12v і Solar на MPPT Victron 15/75, далі BMS (активна/пасивна), потім АКБ LiFePO4 50A, виходи 220v Baseus, USB type C/A та авто розетка](../../../../../docs/charging-station/vitaliy-scheme-1000069925.jpg)

<figcaption>Намальована від руки схема зарядного кейса від Віталія. Джерело: [Нотатки Віталія, 25/05/2025](/docs/charging-station/notes/vit-main#віталій-25052025).</figcaption>

</figure>

## Обладнання, як його зібрали {#the-hardware-as-built}

Фото завершених кейсів, зібраних за цією ідеєю. Усі фото — на сторінці [Завершені кейси](/docs/charging-station/Y-completed-cases).

<div className={styles.gallery}>
<figure className={styles.photo}>

![Відкритий зарядний кейс із планшетом, закріпленим усередині кришки, і портами збоку](/img/y-completed-cases/02-number-two/02-number-two-img12.jpg)

<figcaption>Планшет закріплений у кришці, порти — на бічній панелі: відкриваєш кришку і працюєш.</figcaption>

</figure>
<figure className={styles.photo}>

![Фальш-кришка, що закриває нижній шар кейса, з перемикачами та портами збоку](/img/y-completed-cases/02-number-two/02-number-two-img7.jpg)

<figcaption>Фальш-кришка закриває нижній шар і впорядковує порти.</figcaption>

</figure>
<figure className={styles.photo}>

![Планшети, запаковані в поролонові прокладки в основному відсіку кейса](/img/y-completed-cases/02-number-two/02-number-two-img14.jpg)

<figcaption>Планшети перевозяться в основному відсіку, захищені прокладками.</figcaption>

</figure>
</div>

## Вибір кейса {#case-selection}

Під час вибору кейса треба врахувати:

- Наявність у достатній кількості
- Місце для акумуляторів, плат, охолодження та кабелів
- Місце для кріплення планшета та інших пристроїв

:::info
Спочатку розглядався кейс від Mavic.
:::

## Фальш-кришка {#false-lid}

Фальш-кришка потрібна, щоб закрити нижній шар (з платами й акумуляторами) та впорядкувати USB-порти.

Планується єдина 3D-модель фальш-кришки для кейса.

Також потрібні:

- Універсальні кріплення для 10-дюймового планшета. (Я не хочу купувати стандартні кріплення. Причин кілька. Наприклад, ідеального варіанта ми, найімовірніше, не знайдемо, тож зрештою купимо щось і доопрацюємо під свої потреби.)
- Кріплення для кабелів (кишеня, кліпса чи інше)

## План дій {#action-plan}

<ol className={styles.steps}>
<li>Придбати кейс. (Уже зроблено)</li>
<li>Підготувати плати та визначити спосіб кріплення.</li>
<li>Продумати розміщення акумуляторів і зарядного пристрою.</li>
<li>

Створити 3D-моделі (або взяти готові) для:

- Тримачів акумуляторів
- Кріплень для планшета
- Фальш-кришки

</li>
</ol>

## Технічні характеристики {#technical-specifications}

<div className={styles.tableWrap}>

| Параметр             | Значення                                                                                              |
| -------------------- | ----------------------------------------------------------------------------------------------------- |
| Акумулятор           | 12V BMC, 12.6V, Li-Ion, 60Ah                                                                          |
| Формат акумулятора   | елементи (банки)                                                                                      |
| Герметик             | силіконовий; треба продумати, як прокладати проводку та з’єднання (поки не критично, бо кейс у нас є) |
| Тримачі акумуляторів | тонкий текстоліт або 3D-друк                                                                          |

</div>

:::note
Тримачі, найімовірніше, друкуватимуть на замовлення в Люксембурзі.
:::

## Заряджання {#charging}

<div className={styles.tableWrap}>

| Параметр          | Значення                                                       |
| ----------------- | -------------------------------------------------------------- |
| Зарядний пристрій | для акумулятора 12.6V                                          |
| Роз’єм живлення   | Вихід живлення (схожий на роз’єм комп’ютерного блока живлення) |
| Вихід             | Використаємо вихід Type-C із герметичною гумовою заглушкою.    |

</div>

:::info
Поки що використовуємо дешеву стандартну плату. Так, із нею буде більше мороки, але ми це усвідомлюємо!
:::

## Охолодження (чого?) {#cooling-of-what}

Охолодження — складне питання:

- Прямий вихід повітря з кейса небажаний через умови транспортування.
- Запропоноване рішення: спроєктувати фальш-кришку з повітряними каналами, вирізами під USB і вентиляційними отворами для притоку та відтоку повітря.
- Потрібні вентилятори (бажано тихі).
- Можна використати контроль температури або фізичну кнопку на фальш-кришці.

:::caution[Відкрита проблема]
Проблема: кнопкою можуть не користуватися, якщо не зробити автоматизацію.
:::

:::note
Примітка: «Фізик», можливо, обере пасивне охолодження (алюмінієві радіатори).
:::

## Вихідні порти {#output-ports}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🚗</span>Автомобільна розетка</p>

Щонайменше одна автомобільна розетка (прикурювач)

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔶</span>XT-90 (опційно)</p>

За бажанням — роз’єм XT-90

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Отвір для кабелю живлення</p>

Отвір для кабелю живлення (схожий на роз’єм комп’ютерного блока живлення)

\[link\]

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚡</span>Type-C</p>

Порт Type-C із гумовою заглушкою

</div>
</div>

## Планшети та зберігання {#tablets--storage}

:::info
Примітка: усе це ще обговорюється. Це лише перша версія. Усе має бути просто й недорого.
:::

- Кріплення для одного планшета (на кришці) — стаціонарне, без поворотних елементів, але знімне
- Два інші планшети перевозитимуться в основному відсіку без окремих кріплень (можна використати прокладки)
- Треба залишити додаткове місце для інших потреб

## Потенціал {#potential}

Коментар про комерційний потенціал тепер міститься на сторінці [Огляд](./overview/readme.md).

---

## Оригінальний текст (архів) {#original-text-archive}

Сторінка вище зберігає всі нотатки специфікації від 22 травня, перегруповані та оформлені для зручнішого читання. Оригінальний текст (англійською) збережено тут без змін.

<details>
<summary>Показати оригінальний текст специфікації від 22 травня</summary>

## **Situation**

We have many devices. Packing up the position takes a lot of time. Currently, tablets, cables, and power banks are transported separately (in different backpacks, cases, etc.).

A tablet discharges completely within a day, then recharges from a power bank, which is then charged via an EcoFlow or generator. This consumes a lot of energy(maybe effort?).

---

#### **Problems We Aim to Solve**

- Rapid deployment/redeployment.
- Valuable equipment protection.
- Use of a detachable 220V cable to connect the entire case to a generator or EcoFlow.
- Minimal downtime.

---

## **Overall Concept**

All future cases should follow a uniform design, which makes it easier to plan internal components (power bank, batteries, etc.).

One case = one structure.

This also reduces costs, as we will be ordering all parts in bulk.

The core idea: open the case lid — and you’re ready to work.

All power(batteries, chargers) and devices are fully integrated

---

## **Essential Components for the Case**

- BMS
- Wiring
- Battery section
- Circuits to operate the power bank
- Charging unit

---

## **Case Selection**

Choosing the case must account for:

- Availability in numbers
- Space for batteries, boards, cooling, and cables
- Space to mount the tablet and other devices

    <aside>
    💡

  Initially, a case from Mavic was considered.

    </aside>

---

## **False Lid**

A false lid is needed to cover the lower layer (with boards and batteries) and to organize USB ports.

A uniform 3D model of false lid per the case is planned.

Also required:

- Universal mounts for a 10-inch tablet. (I don’t want to buy standard mounts. There are various reasons. For example, we likely won’t find the ideal option, so we’ll end up buying something and modifying it for our needs.)
- Cable mounts (pocket, clip, or other)

---

**Action Plan**

1. Purchase the case. (Already done)
2. Prepare the boards and determine the mounting method.
3. Plan out the layout of the batteries and the charger.
4. Create 3D models (or use existing ones) for:
   - Battery holders
   - Tablet mounts
   - False lid

---

**Technical Specifications**

Battery: 12V BMC, 12.6V, Li-Ion, 60Ah

Battery format: cells

Sealant: silicone; it's necessary to consider how wiring and connections will be routed (not critical for now since we have the case)

Battery holders: thin textolite or 3D-printed

Note: Holders will most likely be custom printed in Luxembourg

---

**Charging**

Charger: for 12.6V battery

Power output (similar to a computer PSU)

We’ll use a Type-C output with a rubber-sealed cap.

For now, we’re using a cheap standard board. Yes, it’ll be more of a hassle, but we’re aware of that!

---

**Cooling (of what?)**

Cooling is a complex issue:

A direct air outlet from the case is undesirable due to transport conditions.

Proposed solution: design a false lid with air channels, USB cutouts, and intake/exhaust vents.

Fans are needed (preferably quiet ones).

Temperature control or a physical button on the false lid may be used.

Problem: the button might not be used unless automation is implemented.

Note: “Physik” may opt for passive cooling (aluminum heat sinks).

---

**Output Ports**

- At least one car charger socket
- Optionally, an XT-90 connector
- Opening for a power cable (similar to a PC power supply socket)

  \[link\]

- Type-C port with a rubber cap

---

**Tablets & Storage**

Note: all of this is still under discussion. This is just the first revision. Everything should be simple and inexpensive.

Mount for a single tablet (on the lid) — fixed, non-rotating, but removable

Two other tablets will be transported in the main compartment, without dedicated mounts (padding can be used)

Additional space should be reserved for extra needs

**Potential**

The comment on commercial potential now lives on the [Overview](/docs/charging-station/overview) page.

</details>

</div>
