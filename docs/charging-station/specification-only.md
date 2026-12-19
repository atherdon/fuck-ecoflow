---
title: Specification only (May 22th)
sidebar_label: Specification only
sidebar_position: 3.5
slug: /charging-station/specification-only
description: The May 22 specification for the field charging case — one case that holds power, tablets and cables, so you open the lid and start working.
---

import styles from '@site/src/components/SpecShowcase/styles.module.css';

# Specification only (May 22th)

<div className={styles.page}>

<div className={styles.hero}>
<div>

<p className={styles.eyebrow}>Field charging case · Specification · May 22</p>

<p className={styles.tagline}>Open the case lid — and you’re ready to work.</p>

<p className={styles.lead}>One case holds the power (batteries, chargers) and the devices, fully integrated. No more carrying tablets, cables and power banks in separate backpacks and cases, and no more charging chain from tablet to power bank to EcoFlow or generator.</p>

<div className={styles.actions}>

[See the full specification](#technical-specifications)

[Completed cases](./Y-completed-cases/readme.md)

[Overview](./overview/readme.md)

</div>

</div>
<figure className={styles.media}>

![Completed charging case opened outdoors, with a tablet mounted in the lid, next to a laptop and a drone controller](/img/y-completed-cases/02-number-two/02-number-two-img19.jpg)

<figcaption className={styles.caption}>A completed charging case, opened and ready to work. More photos: [Completed cases](./Y-completed-cases/readme.md).</figcaption>

</figure>
</div>

<div className={styles.tiles}>
<div className={styles.tile}>
<span className={styles.tileValue}>60Ah</span>
<span className={styles.tileLabel}>Li-Ion battery, 12V (BMC), 12.6V</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>3 tablets</span>
<span className={styles.tileLabel}>1 mounted on the lid, 2 carried in the main compartment</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>10-inch</span>
<span className={styles.tileLabel}>Universal tablet mounts</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>220V</span>
<span className={styles.tileLabel}>Detachable cable to a generator or EcoFlow</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>1 case = 1 structure</span>
<span className={styles.tileLabel}>One uniform design for all future cases</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>Type-C</span>
<span className={styles.tileLabel}>Output with a rubber-sealed cap</span>
</div>
</div>

## Situation {#situation}

We have many devices. Packing up the position takes a lot of time. Currently, tablets, cables, and power banks are transported separately (in different backpacks, cases, etc.).

A tablet discharges completely within a day, then recharges from a power bank, which is then charged via an EcoFlow or generator. This consumes a lot of energy(maybe effort?).

## Problems We Aim to Solve {#problems-we-aim-to-solve}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚡</span>Rapid deployment</p>

Rapid deployment/redeployment.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🛡️</span>Equipment protection</p>

Valuable equipment protection.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>One 220V cable</p>

Use of a detachable 220V cable to connect the entire case to a generator or EcoFlow.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⏱️</span>Minimal downtime</p>

Minimal downtime.

</div>
</div>

## Overall Concept {#overall-concept}

:::tip[Core idea]
The core idea: open the case lid — and you’re ready to work.

All power(batteries, chargers) and devices are fully integrated
:::

All future cases should follow a uniform design, which makes it easier to plan internal components (power bank, batteries, etc.).

**One case = one structure.**

This also reduces costs, as we will be ordering all parts in bulk.

## Essential Components for the Case {#essential-components-for-the-case}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔋</span>BMS</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🧵</span>Wiring</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🧱</span>Battery section</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚙️</span>Power bank circuits</p>

Circuits to operate the power bank

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Charging unit</p>
</div>
</div>

## Vitaliy’s scheme of the charging case {#vitaliy-scheme}

Vitaliy’s hand-drawn scheme of the charging case, moved here from his notes ([Vitaliy notes](./notes/vit-main/readme.md#віталій-25052025)): 220V, 12V and solar inputs feed an MPPT Victron 15/75, then a BMS (active/passive) and the LiFePO4 battery, with 220V Baseus, USB Type-C/A and car-socket outputs.

<figure className={styles.scheme}>

![Vitaliy's hand-drawn scheme: 220v, 12v and Solar inputs to an MPPT Victron 15/75, then BMS (активна/пасивна), then АКБ LiFePO4 50A, with outputs 220v Baseus, USB type C/A and авто розетка](./vitaliy-scheme-1000069925.jpg)

<figcaption>Vitaliy’s hand-drawn scheme of the charging case. Source: [Vitaliy notes, 25/05/2025](./notes/vit-main/readme.md#віталій-25052025).</figcaption>

</figure>

## The hardware, as built {#the-hardware-as-built}

Photos from the completed cases that follow this idea. See [Completed cases](./Y-completed-cases/readme.md) for every photo.

<div className={styles.gallery}>
<figure className={styles.photo}>

![Open charging case with a tablet mounted inside the lid and ports along the side](/img/y-completed-cases/02-number-two/02-number-two-img12.jpg)

<figcaption>Tablet mounted in the lid, ports on the side panel — open the lid and work.</figcaption>

</figure>
<figure className={styles.photo}>

![False lid covering the lower layer of the case, with switches and ports on the side](/img/y-completed-cases/02-number-two/02-number-two-img7.jpg)

<figcaption>The false lid covers the lower layer and organizes the ports.</figcaption>

</figure>
<figure className={styles.photo}>

![Tablets packed in foam padding inside the main compartment of the case](/img/y-completed-cases/02-number-two/02-number-two-img14.jpg)

<figcaption>Tablets carried in the main compartment, protected with padding.</figcaption>

</figure>
</div>

## Case Selection {#case-selection}

Choosing the case must account for:

- Availability in numbers
- Space for batteries, boards, cooling, and cables
- Space to mount the tablet and other devices

:::info
Initially, a case from Mavic was considered.
:::

## False Lid {#false-lid}

A false lid is needed to cover the lower layer (with boards and batteries) and to organize USB ports.

A uniform 3D model of false lid per the case is planned.

Also required:

- Universal mounts for a 10-inch tablet. (I don’t want to buy standard mounts. There are various reasons. For example, we likely won’t find the ideal option, so we’ll end up buying something and modifying it for our needs.)
- Cable mounts (pocket, clip, or other)

## Action Plan {#action-plan}

<ol className={styles.steps}>
<li>Purchase the case. (Already done)</li>
<li>Prepare the boards and determine the mounting method.</li>
<li>Plan out the layout of the batteries and the charger.</li>
<li>

Create 3D models (or use existing ones) for:

- Battery holders
- Tablet mounts
- False lid

</li>
</ol>

## Technical Specifications {#technical-specifications}

<div className={styles.tableWrap}>

| Item            | Specification                                                                                                                |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Battery         | 12V BMC, 12.6V, Li-Ion, 60Ah                                                                                                 |
| Battery format  | cells                                                                                                                        |
| Sealant         | silicone; it's necessary to consider how wiring and connections will be routed (not critical for now since we have the case) |
| Battery holders | thin textolite or 3D-printed                                                                                                 |

</div>

:::note
Holders will most likely be custom printed in Luxembourg
:::

## Charging {#charging}

<div className={styles.tableWrap}>

| Item         | Specification                                       |
| ------------ | --------------------------------------------------- |
| Charger      | for 12.6V battery                                   |
| Power socket | Power output (similar to a computer PSU)            |
| Output       | We’ll use a Type-C output with a rubber-sealed cap. |

</div>

:::info
For now, we’re using a cheap standard board. Yes, it’ll be more of a hassle, but we’re aware of that!
:::

## Cooling (of what?) {#cooling-of-what}

Cooling is a complex issue:

- A direct air outlet from the case is undesirable due to transport conditions.
- Proposed solution: design a false lid with air channels, USB cutouts, and intake/exhaust vents.
- Fans are needed (preferably quiet ones).
- Temperature control or a physical button on the false lid may be used.

:::caution[Open problem]
Problem: the button might not be used unless automation is implemented.
:::

:::note
Note: “Physik” may opt for passive cooling (aluminum heat sinks).
:::

## Output Ports {#output-ports}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🚗</span>Car charger socket</p>

At least one car charger socket

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔶</span>XT-90 (optional)</p>

Optionally, an XT-90 connector

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Power cable opening</p>

Opening for a power cable (similar to a PC power supply socket)

\[link\]

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚡</span>Type-C</p>

Type-C port with a rubber cap

</div>
</div>

## Tablets & Storage {#tablets--storage}

:::info
Note: all of this is still under discussion. This is just the first revision. Everything should be simple and inexpensive.
:::

- Mount for a single tablet (on the lid) — fixed, non-rotating, but removable
- Two other tablets will be transported in the main compartment, without dedicated mounts (padding can be used)
- Additional space should be reserved for extra needs

## Potential {#potential}

The comment on commercial potential now lives on the [Overview](/docs/charging-station/overview) page.

---

## Original text (archive) {#original-text-archive}

The page above keeps every note from the May 22 specification, regrouped and laid out for easier reading. The original wording is kept here unchanged.

<details>
<summary>Show the original May 22 specification text</summary>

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
