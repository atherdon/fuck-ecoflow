---
title: Spécification seule (22 mai)
sidebar_label: Spécification seule
sidebar_position: 3.5
slug: /charging-station/specification-only
description: La spécification du 22 mai pour la mallette de recharge de terrain — une seule mallette qui réunit l’alimentation, les tablettes et les câbles, pour ouvrir le couvercle et commencer à travailler.
---

import styles from '@site/src/components/SpecShowcase/styles.module.css';

# Spécification seule (22 mai)

<div className={styles.page}>

<div className={styles.hero}>
<div>

<p className={styles.eyebrow}>Mallette de recharge de terrain · Spécification · 22 mai</p>

<p className={styles.tagline}>Ouvrez le couvercle de la mallette — et vous êtes prêt à travailler.</p>

<p className={styles.lead}>Une seule mallette contient l’alimentation (batteries, chargeurs) et les appareils, entièrement intégrés. Plus besoin de transporter tablettes, câbles et batteries externes dans des sacs à dos et des mallettes séparés, ni de chaîne de recharge allant de la tablette à la batterie externe, puis à l’EcoFlow ou au générateur.</p>

<div className={styles.actions}>

[Voir la spécification complète](#technical-specifications)

[Mallettes terminées](/docs/charging-station/Y-completed-cases)

[Vue d’ensemble](./overview/readme.md)

</div>

</div>
<figure className={styles.media}>

![Mallette de recharge terminée, ouverte en extérieur, avec une tablette fixée dans le couvercle, à côté d’un ordinateur portable et d’une radiocommande de drone](/img/y-completed-cases/02-number-two/02-number-two-img19.jpg)

<figcaption className={styles.caption}>Une mallette de recharge terminée, ouverte et prête à l’emploi. Plus de photos : [Mallettes terminées](/docs/charging-station/Y-completed-cases).</figcaption>

</figure>
</div>

<div className={styles.tiles}>
<div className={styles.tile}>
<span className={styles.tileValue}>60 Ah</span>
<span className={styles.tileLabel}>Batterie Li-Ion, 12 V (BMC), 12,6 V</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>3 tablettes</span>
<span className={styles.tileLabel}>1 fixée sur le couvercle, 2 transportées dans le compartiment principal</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>10 pouces</span>
<span className={styles.tileLabel}>Supports de tablette universels</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>220 V</span>
<span className={styles.tileLabel}>Câble amovible vers un générateur ou une EcoFlow</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>1 mallette = 1 structure</span>
<span className={styles.tileLabel}>Une conception uniforme pour toutes les futures mallettes</span>
</div>
<div className={styles.tile}>
<span className={styles.tileValue}>Type-C</span>
<span className={styles.tileLabel}>Sortie avec capuchon étanche en caoutchouc</span>
</div>
</div>

## Situation {#situation}

Nous avons beaucoup d’appareils. Replier la position prend beaucoup de temps. Actuellement, les tablettes, les câbles et les batteries externes sont transportés séparément (dans différents sacs à dos, mallettes, etc.).

Une tablette se décharge complètement en une journée, puis se recharge sur une batterie externe, elle-même rechargée via une EcoFlow ou un générateur. Cela consomme beaucoup d’énergie (ou d’efforts ?).

## Problèmes que nous voulons résoudre {#problems-we-aim-to-solve}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚡</span>Déploiement rapide</p>

Déploiement et redéploiement rapides.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🛡️</span>Protection du matériel</p>

Protection du matériel de valeur.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Un seul câble 220 V</p>

Utilisation d’un câble 220 V amovible pour raccorder toute la mallette à un générateur ou à une EcoFlow.

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⏱️</span>Temps d’arrêt minimal</p>

Temps d’arrêt minimal.

</div>
</div>

## Concept général {#overall-concept}

:::tip[Idée centrale]
L’idée centrale : ouvrez le couvercle de la mallette — et vous êtes prêt à travailler.

Toute l’alimentation (batteries, chargeurs) et les appareils sont entièrement intégrés.
:::

Toutes les futures mallettes doivent suivre une conception uniforme, ce qui facilite la planification des composants internes (batterie externe, batteries, etc.).

**Une mallette = une structure.**

Cela réduit aussi les coûts, car nous commanderons toutes les pièces en gros.

## Composants essentiels de la mallette {#essential-components-for-the-case}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔋</span>BMS</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🧵</span>Câblage</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🧱</span>Compartiment batteries</p>
</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚙️</span>Circuits de batterie externe</p>

Circuits de fonctionnement de la batterie externe

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Unité de recharge</p>
</div>
</div>

## Schéma de la mallette de recharge par Vitaliy {#vitaliy-scheme}

Schéma de la mallette de recharge dessiné à la main par Vitaliy, déplacé ici depuis ses notes ([notes de Vitaliy](/docs/charging-station/notes/vit-main#віталій-25052025)) : les entrées 220 V, 12 V et solaire alimentent un MPPT Victron 15/75, puis un BMS (actif/passif) et la batterie LiFePO4, avec en sortie du 220 V Baseus, de l’USB Type-C/A et une prise allume-cigare.

<figure className={styles.scheme}>

![Schéma dessiné à la main par Vitaliy : entrées 220v, 12v et Solar vers un MPPT Victron 15/75, puis BMS (активна/пасивна), puis АКБ LiFePO4 50A, avec en sortie 220v Baseus, USB type C/A et авто розетка](../../../../../docs/charging-station/vitaliy-scheme-1000069925.jpg)

<figcaption>Schéma de la mallette de recharge dessiné à la main par Vitaliy. Source : [notes de Vitaliy, 25/05/2025](/docs/charging-station/notes/vit-main#віталій-25052025).</figcaption>

</figure>

## Le matériel, tel qu’il a été construit {#the-hardware-as-built}

Photos des mallettes terminées qui suivent cette idée. Voir [Mallettes terminées](/docs/charging-station/Y-completed-cases) pour toutes les photos.

<div className={styles.gallery}>
<figure className={styles.photo}>

![Mallette de recharge ouverte avec une tablette fixée à l’intérieur du couvercle et des ports sur le côté](/img/y-completed-cases/02-number-two/02-number-two-img12.jpg)

<figcaption>Tablette fixée dans le couvercle, ports sur le panneau latéral — on ouvre le couvercle et on travaille.</figcaption>

</figure>
<figure className={styles.photo}>

![Faux couvercle recouvrant la couche inférieure de la mallette, avec interrupteurs et ports sur le côté](/img/y-completed-cases/02-number-two/02-number-two-img7.jpg)

<figcaption>Le faux couvercle recouvre la couche inférieure et organise les ports.</figcaption>

</figure>
<figure className={styles.photo}>

![Tablettes rangées dans des protections en mousse à l’intérieur du compartiment principal de la mallette](/img/y-completed-cases/02-number-two/02-number-two-img14.jpg)

<figcaption>Tablettes transportées dans le compartiment principal, protégées par des protections en mousse.</figcaption>

</figure>
</div>

## Choix de la mallette {#case-selection}

Le choix de la mallette doit tenir compte de :

- La disponibilité en quantité
- La place pour les batteries, les cartes, le refroidissement et les câbles
- La place pour fixer la tablette et les autres appareils

:::info
Au départ, une mallette de Mavic a été envisagée.
:::

## Faux couvercle {#false-lid}

Un faux couvercle est nécessaire pour recouvrir la couche inférieure (cartes et batteries) et organiser les ports USB.

Un modèle 3D uniforme de faux couvercle est prévu pour chaque mallette.

Il faut aussi :

- Des supports universels pour une tablette de 10 pouces. (Je ne veux pas acheter de supports standard. Il y a plusieurs raisons. Par exemple, nous ne trouverons probablement pas l’option idéale, et nous finirons par acheter quelque chose et l’adapter à nos besoins.)
- Des supports de câbles (pochette, clip ou autre)

## Plan d’action {#action-plan}

<ol className={styles.steps}>
<li>Acheter la mallette. (Déjà fait)</li>
<li>Préparer les cartes et déterminer la méthode de fixation.</li>
<li>Planifier la disposition des batteries et du chargeur.</li>
<li>

Créer des modèles 3D (ou utiliser ceux qui existent) pour :

- Les supports de batteries
- Les supports de tablettes
- Le faux couvercle

</li>
</ol>

## Spécifications techniques {#technical-specifications}

<div className={styles.tableWrap}>

| Élément               | Spécification                                                                                                                     |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Batterie              | 12 V BMC, 12,6 V, Li-Ion, 60 Ah                                                                                                   |
| Format de batterie    | cellules                                                                                                                          |
| Produit d’étanchéité  | silicone ; il faut réfléchir au passage du câblage et des connexions (pas critique pour l’instant puisque nous avons la mallette) |
| Supports de batteries | textolite fin ou impression 3D                                                                                                    |

</div>

:::note
Les supports seront très probablement imprimés sur mesure au Luxembourg.
:::

## Recharge {#charging}

<div className={styles.tableWrap}>

| Élément              | Spécification                                                              |
| -------------------- | -------------------------------------------------------------------------- |
| Chargeur             | pour batterie 12,6 V                                                       |
| Prise d’alimentation | Sortie d’alimentation (semblable à celle d’une alimentation de PC)         |
| Sortie               | Nous utiliserons une sortie Type-C avec un capuchon étanche en caoutchouc. |

</div>

:::info
Pour l’instant, nous utilisons une carte standard bon marché. Oui, ce sera plus contraignant, mais nous en sommes conscients !
:::

## Refroidissement (de quoi ?) {#cooling-of-what}

Le refroidissement est une question complexe :

- Une sortie d’air directe depuis la mallette n’est pas souhaitable en raison des conditions de transport.
- Solution proposée : concevoir un faux couvercle avec des canaux d’air, des découpes USB et des ouvertures d’entrée et de sortie d’air.
- Des ventilateurs sont nécessaires (de préférence silencieux).
- Un contrôle de température ou un bouton physique sur le faux couvercle peut être utilisé.

:::caution[Problème ouvert]
Problème : le bouton risque de ne pas être utilisé si l’automatisation n’est pas mise en place.
:::

:::note
Note : « Physik » pourrait opter pour un refroidissement passif (dissipateurs thermiques en aluminium).
:::

## Ports de sortie {#output-ports}

<div className={styles.cards}>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🚗</span>Prise allume-cigare</p>

Au moins une prise allume-cigare

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔶</span>XT-90 (en option)</p>

En option, un connecteur XT-90

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>🔌</span>Ouverture pour câble d’alimentation</p>

Ouverture pour un câble d’alimentation (semblable à la prise d’une alimentation de PC)

\[link\]

</div>
<div className={styles.card}>
<p className={styles.cardTitle}><span className={styles.icon}>⚡</span>Type-C</p>

Port Type-C avec capuchon en caoutchouc

</div>
</div>

## Tablettes et rangement {#tablets--storage}

:::info
Note : tout cela est encore en discussion. Ce n’est que la première révision. Tout doit être simple et peu coûteux.
:::

- Support pour une seule tablette (sur le couvercle) — fixe, non orientable, mais amovible
- Les deux autres tablettes seront transportées dans le compartiment principal, sans support dédié (des protections peuvent être utilisées)
- De l’espace supplémentaire doit être réservé pour d’autres besoins

## Potentiel {#potential}

Le commentaire sur le potentiel commercial se trouve désormais sur la page [Vue d’ensemble](/docs/charging-station/overview).

---

## Texte original (archive) {#original-text-archive}

La page ci-dessus reprend toutes les notes de la spécification du 22 mai, regroupées et mises en page pour faciliter la lecture. La formulation originale est conservée ici sans modification.

<details>
<summary>Afficher le texte original de la spécification du 22 mai</summary>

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
