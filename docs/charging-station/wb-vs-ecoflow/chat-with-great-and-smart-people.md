---
title: Chat with great and smart people
slug: /charging-station/wb-vs-ecoflow/chat-with-great-and-smart-people
---

# Chat with great and smart people

A chat about building a cheap charging circuit for FPV batteries inside the charging-station cases, with Robherc (circuit design) and plasticisfantastic. This page is laid out for phone reading: every message is its own quote block, and the links in the chat are shown together with pictures of what they point to.

## Contents

1. [The idea: one DC-to-DC charging circuit](#the-idea-one-dc-to-dc-charging-circuit)
2. [Design process and the PCB](#design-process-and-the-pcb)
3. [Cost per board](#cost-per-board)
4. [Two types of cases and where the power comes from](#two-types-of-cases-and-where-the-power-comes-from)
5. [One board for many batteries, or several versions](#one-board-for-many-batteries-or-several-versions)
6. [CE certification](#ce-certification)
7. [Cooling and case material](#cooling-and-case-material)
8. [Ammo boxes and what the cases are for](#ammo-boxes-and-what-the-cases-are-for)
9. [Why FPV batteries, and LiFePO4](#why-fpv-batteries-and-lifepo4)
10. [Case lifetime, cost and keywords](#case-lifetime-cost-and-keywords)
11. [Links and pictures on this page](#links-and-pictures-on-this-page)

## Summary

- **Idea:** one DC-to-DC circuit that converts the voltage only once, instead of several conversions, to be cheaper and more efficient than a ~$100 RC charging toolkit, and to stay inside the waterproof case.
- **Process:** model the inductor coil from the power numbers, pick the other components around it, design and verify the PCB in 1–3 days, then send the files to a manufacturer.
- **Cost:** no components priced yet; the hope is below $20 per unit in batches of 100.
- **Power source:** a 220V gasoline inverter generator (earlier idea: a cheap Dell laptop charger).
- **Board size:** one board that can charge anything from 1 to 10 batteries is cheaper to produce than several board types. plasticisfantastic suggests 3 versions: Light, Medium, Heavy.
- **CE:** no full CE verification; Robherc intends the design to probably meet the standards without paying for independent lab testing.
- **Cooling and cases:** metal ammo boxes can work as a radiator; plastic cases need fans. Ammo boxes are hard to get.
- **Batteries:** the FPV batteries are damaged ones taken from FPV units. LiFePO4 is easier to repair, swap and build, and burns less.
- **Lifetime:** a case may not work more than 1–2 months; battery cycles matter only for positions outside the killzone.
- **Open inputs for the design:** series count, peak current per battery, max number of batteries, and the max available input power.

:::note How to read this page

Names are shown only where the copied chat had them. Messages without a name were unnamed in the original copy and are left unattributed rather than guessed. Times are as copied ("59m", "54m" and "53m" were relative times). Reactions are shown as _reaction_. The headings are added for navigation; the message text is unchanged.

Each message is a separate quote block. A block that starts with a **bold name** is from that person; a block without a name was unnamed in the copy. Pictures and short notes under them were added later to illustrate the links; they are not part of the chat.

:::

## The idea: one DC-to-DC charging circuit

> Can you elaborate more of your idea/process for building this charger for FPV batteries?
> I wanna record everything in github, to make it more managable and visible to donors?

> im also preparing some information about the text task that i want to give you to brainstorm

> In common terms, I would be making a DC to DC converter to achieve maximum efficiency in moving power from the internal battery packs to the fpv packs while monitoring for the correct charging parameters to maximize battery life.

> But the basic intent is to make one circuit do all of the work with only one time converting the voltage, rather than having to go through the energy losses of multiple conversions. This should make it cheaper to make and make it run more efficiently so the charge pack can last for charging more fpv batteries.

> so there is a fancy rc toolkit for charging batteries. costs about $100. you want to simplify it, make it stand alone an something? [AliExpress: RC charging toolkit](https://www.aliexpress.com/item/1005006294893307.html)

![ToolkitRC M6D V3 dual smart charger with its box and USB cable](./images/toolkitrc-m6d-dual-smart-charger.jpg)

_The ~$100 RC toolkit from the link: a ToolkitRC M6D V3 dual smart charger (AliExpress product photo)._

> Can you make it sound good that I'm making it hopefully cost 1/5 as much per unit, and be more reliable and rugged because it can stay inside your waterproof case instead of having the screen and everything exposed to take damage from dirt mud and rain?

> yeah - we dont need all fanciness. it just should work

> you wanna build a curcuit board from scratch? _(10:54 PM)_

> _reaction: 💯_

> **Robherc:** I prefer to make things so, it. Just. Works. _(10:54 PM)_

## Design process and the PCB

> elaborate the process, when you got all the details from Max Lighthouse. is this some sort of modeling in software and then you upload your schema into some device... _(10:55 PM)_

> **Robherc:** My process is once I know exactly what power numbers I have to work with, I do modeling on the inductor coil that will do it be doing most of the work, and select the most available and lowest cost coil that will be able to do everything we need; then I choose the other components to support it based on that coil. After that it usually takes me 1 to 3 days working in my electronics design software to make and verify all of the circuits for the PCB that I then send off the PCB files to a manufacturer to make in large quantities for us to solder the components on once they are finished _(10:57 PM)_

> PCB is? _(10:58 PM)_

> **Robherc:** Printed circuit board, it's the green board with copper on it inside most everything you own that is electronic _(10:58 PM)_

> so you can build an Iphone for me, right? _(10:59 PM)_

> **Robherc:** Sorry, that has too many components that are way too small for me to work on without more complex machinery LOL _(10:59 PM)_

> _reaction: ❤️_

## Cost per board

> But it costs the money, how much do you think will cost one board, imagining that we have costs for 100+ items.
> just a ballpark price will be fine. i want to have some sort of an estimate _(11:00 PM)_

> **Robherc:** I haven't priced out any components yet, because I don't have all the numbers. But I am hoping for below $20 per unit if we are making in groups of 100 _(11:00 PM)_

> I assume each battery should have a separated PCB, so for example, for a case with 8 batteries we will use 8 PCBs _(11:01 PM)_

## Two types of cases and where the power comes from

> **Robherc:** Are we charging the batteries inside the case, or is this for charging batteries for the pilots to use outside of the case?

> great question.
> there will be 2 type of cases in the future.
>
> - One for supporting reconaissance teams (charging batteries inside the case)
> - Second for supporting fpv teams (case is basically a charger for FPV batteries)
>
> but it's a long road so my focus right now is the first option _(11:03 PM)_

> **Robherc:** Okay, so where is the power coming from then
>
> I guess I misunderstood and thought we were working on something to charge fpv batteries from an internal battery pack _(11:04 PM)_

> before our idea was to have some sort of cheap dell laptop charger _(11:05 PM)_

> **Robherc:** So then the power is coming from 220v ac? _(11:06 PM)_

![AC/DC charger power brick on a notebook with handwritten notes](image.png)

_The charger photo shared in the chat at this point._

> yes, power will come from 220 gasoline inverter generator _(11:06 PM)_

> **Robherc:** Okay, then that will change my design a little bit, but I should be able to make one board that just take a regular 220v plug and converts that to charge as many batteries as you tell me to put connectors on it for

> have alot of these ! For freeee

> I mean, if that charger will charge all of your battery packs at once, while keeping your cells balanced and not overcharging any, then I guess go ahead and use it as and you don't need a separate charging circuit. However, if it won't handle directly charging the batteries without needing more circuits, I don't see much benefit to adding another thing that can break as well as another thing that uses up some of the power in the process.

> Yes, I pay more attention to driving than messages which is why I made the mistake LOL

## One board for many batteries, or several versions

> The good news there is, I should be able to make a circuit to charge eight batteries for maybe 2x to 3x as much cost as it would take to make a circuit to charge One battery. So it is definitely better to make a single circuit to charge all eight batteries instead of using eight single battery circuits for more money.

> the problem is to delivering the power from AC/DC into the fpv batteries.

> this is the job of rc toolkit

> i love this idea. but we still dont know how much batteries inside will be for each particular case.

> so i assume our plan can be:
>
> create a separate PCB for charging each battery separately for the first set of 5-10 cases.
>
> then break everything, hate each others, scream, etc. when we will calm down and think.
>
> after that we will make the design a concrete version. or maybe like having 3 versions:
>
> - quick, cheap, simple, lightweight. for example for 800kw
> - better version for 1200kw
> - titan version for 1900kw that might replace an ecoflow for $800

> I assume you meant kwh here and not kw. As 1900 KW is enough power to run most neighborhoods LOL

> And actually 1900 kwh would run the entire neighborhood for an hour

> But if we don't know how many batteries will fit in each case, can we pick a number that we are sure we won't go above, like maybe 10? And then I can make the board so it can charge anything from one to 10 batteries at the same time?

> sure we can, we have a lot of limitations. like price, like weight and a space inside of the case.

> im asking Mr.S for checking if we can buy cheap plastic cases with handles with a smaller size. with the latest case from max, where we put inside 3 batteries inside - there too much free room inside _(11:22 PM)_

> **Robherc:** Because I think if we make one charging board for ideally all of our different cases that we're going to make, it hurts nothing to plug in fewer batteries on a large board , but it can make production a lot more expensive and difficult to try to make three different boards instead of just making three times as many of one board. _(Edited 11:24 PM)_

> **plasticisfantastic:** You should make 3 versions.
> Light
> Medium
> Heavy _(11:26 PM)_

> _reaction: ❤️_

> **plasticisfantastic:** I've made 1 kWh under 10 kg
>
> And under 178€ _(11:27 PM)_

## CE certification

> **Robherc:** One question I must ask though, is it important that these be able to pass a CE inspection? Because if we have it use the 220v AC directly, then many European countries would say it cannot be used unless it goes through the full CE verification process. _(11:27 PM)_

> **plasticisfantastic:** Lol , fuck CE label _(11:27 PM)_

> _reaction: ❤️_

> **plasticisfantastic:** Means nothing _(11:27 PM)_

> **Robherc:** That's what I was assuming, but I wanted to make sure that it wasn't assumed that I was talking about making something that was fully compliant and it was not _(11:28 PM)_

> **plasticisfantastic:** As long the powerstation doesnt feed the grid, ya good 🤣 _(11:28 PM)_

## Cooling and case material

> btw, what about cooling and something. will it require having some radiators, fans inside too? _(11:29 PM)_

> **Robherc:** Yes, and I intend to make it so it's still probably meets all the standards.. just that we don't really want to spend the time and money having an independent lab do all of the required testing I don't think _(11:29 PM)_

> **plasticisfantastic:** [Google Doc: DIY Portable Powerstation](https://docs.google.com/document/d/1UMfly0OfGN5JFdITxgCq4EVsNlpK3LJ0mGq1wbi26cs/edit?usp=drivesdk) _(11:29 PM)_

![Black plastic AMMO 50-P case from the DIY Portable Powerstation document](./images/diy-powerstation-ammo-50p-case.jpg)

_The waterproof plastic case ("Koffer, Maat 50-P, 300x165x175 mm") from plasticisfantastic's "DIY Portable Powerstation" Google Doc. The doc lists requirements and two build options: with an inverter and 220V outlet (total 93.7€) or with a buck converter and USB outputs only (total €60.2)._

> _reaction: ❤️_

> **plasticisfantastic:** Don't know you guys can see this
>
> This was my list
>
> Yes, even if only for the batteries _(11:30 PM)_

> **plasticisfantastic:** Using ammo boxes or toolboxes _(11:32 PM)_

> **Robherc:** If we're using metal ammo boxes, we can get rid of a lot of heat through the box itself using it as a radiator. _(11:33 PM)_

> **plasticisfantastic:** I used a plastic. Cheap as fuck and very stronkkk
>
> But metal is also good _(11:33 PM)_

> **Robherc:** Plastic is fine too, just then we have to use fans for certain because plastic doesn't get rid of heat very well for us

> here are images for the 3rd case: [Case 03 — Number Three photos](../Y-completed-cases/03-number-three/number-three.md)
>
> i think there a lot of space inside, so maybe using a smaller toolboxes will be better [AliExpress: plastic tool box with foam insert](https://www.aliexpress.com/item/1005007922241712.html) _(11:34 PM)_

![Open case 03 with three blue battery packs, wiring and a USB hub, with free space beside them](/img/y-completed-cases/03-number-three/03-number-three-img6.jpg)

_Case 03 (Number Three) from the linked page: three battery packs inside, with free room left in the case._

![Case 03 opened, with the battery pack, a multi-charger and a power meter inside](/img/y-completed-cases/03-number-three/03-number-three-img11.jpg)

_Another view of case 03 from the linked page._

![Black plastic tool boxes with foam inserts, one open](./images/aliexpress-plastic-tool-box-foam-insert.jpg)

_The smaller plastic tool box with foam insert from the AliExpress link._

> **plasticisfantastic:** Those are too small
>
> Been there done that _(11:36 PM)_

> _reaction: ❗_

## Ammo boxes and what the cases are for

> **Robherc:** Okay, just to get rid of any continuing confusion I might have.. can someone please paint me a full picture of what we are doing with the cases. I understand now that what we're discussing in the moment is a circuit to charge fpv batteries inside the case. Once the fpv batteries inside the case are charged, what are we doing with the power then?

> we dont have a lot of ammoboxes. usually soldiers picking them as souvenirs, and dont want to share a lot.
>
> Rn i have only one box in my hands, others i gave away for making a charging station by Antey Energy boiz.
> Wanna establish a solid contact with them, but still they are bizi and dont want to get me inside:
> [Antey Energy charging station photos](../inspiration/antey-energy/readme.md#antey-energy-charging-station) _(11:36 PM)_

![Antey Energy charging station in a metal ammo box next to its charger](../inspiration/antey-energy/signal-2025-09-29-07-05-21-801.jpg)

_An Antey Energy charging station built in a metal ammo box, from the linked Antey Energy photos._

> **plasticisfantastic:** [Amerikaantje: ammo boxes (munitiekoffers)](https://amerikaantje.be/product-category/uitrusting/jacht/munitiekoffers/)
>
> How to charge them is our problem for now. I can ask @Lighthouse about that - but this is what we recently figure out.
>
> from the begingng we were welding 21700 batteries together and applying some magic for charging that.
>
> but as we are lazy and get some fancy batteries - this problem appears _(11:38 PM)_

![Olive green metal cal .50 ammo box with a carry handle](./images/amerikaantje-ammo-box-cal50.jpg)

_A metal cal .50 ammo box from the linked 't Amerikaantje ammo box category._

> **plasticisfantastic:** Check these prices _(11:38 PM)_

> still too much, but can be our go to option for sure

> I can get a whole pallet of ammo boxes and take them to the port if someone can get them moved to you by ship LOL _(11:39 PM)_

> **plasticisfantastic:** Eyes on Ukraine pay for it

> same prices here, i though about asking Emanuelle to buy some of them [MILITARY shop: transport and ammo boxes](https://military.eu/ua/c/taktichne-sporjadzhennja/jaschiki)
>
> can work, but not sure if its still the best option. but at least we can give them away to Antey Energy and melt the ice... _(11:41 PM)_

![Olive green MFH US Ammo Box M2A1 .50 cal](./images/military-eu-mfh-ammo-box-m2a1.jpg)

_An MFH US Ammo Box M2A1 (.50 cal) from the linked MILITARY shop category (picture from an archived copy of the page)._

> **plasticisfantastic:** Don't think about money to hard right now. We need progress first, and after that we can cut down prices _(11:41 PM)_

## Why FPV batteries, and LiFePO4

> **Robherc:** Can I ask what is the reason we are using fpv batteries?
>
> Are they being taken out of the case to use for flying drones, or are they just saving us from having to weld 18650 batteries together?

> elaborate it. you want to jump start the normal LiFePo batteries? _(11:43 PM)_

> **plasticisfantastic:** Lifepo is easier to repair, swap,build, etc
>
> I like the big ones that we would only have to use maybe 12 of and they come with M6 or M8 bolts to make the connections
>
> Also the lifepo4 batteries don't like to burn nearly as much, with as often as you get hit that might be a big help LOL

> in the future, when we are not so broke - maybe we can jump into big batteries.
>
> in short: biggest price of the charging stations is the battery pack. and we solved this problem with the help of PlasticFantastic and this stupid war.
>
> imagine this: fpv newbie pilot is flying first time the drone. he hit the tree and damage the drone and a battery. it cant be used anymore. so we get those batteries from fpv unit, and cannibilize it.
>
> put here a link so we can later review it
>
> im fine with any changes in the future

> See, that's the answer I was waiting for. I asked why we were using fpv batteries, if you said then because they are free from people damaging them that would explain LOL

> I just found this on AliExpress:
> 1-8pcs LiitoKala 60145 60140 3.2V 50Ah LifePo4 battery for diy 12V 24V 48V 50Ah solar Inverter electric vehicle coach golf cart [AliExpress: LiitoKala 50Ah LiFePO4 cell](https://a.aliexpress.com/_mPkQRYF)

![LiitoKala 60145 3.2V 50Ah LiFePO4 cell with two bolt terminals](./images/liitokala-60145-lifepo4-50ah-cell.jpg)

_The LiitoKala 60145 3.2V 50Ah LiFePO4 cell from the link, with bolt terminals (AliExpress product photo)._

> Those might or might not be the best option to use that particular battery cell, but it shows what I mean by being able to make a power pack with no welding using lifepo4 batteries and it be easier to make it work and easier to fix it when a cell gets damaged.

> Yes. Makes it more expensive but if we got donations, hell is open for building _(59m)_

## Case lifetime, cost and keywords

> while you think about batteries - dont think like this case will work more than 1-2 months. so only for positions that outside the killzone it's important to count battery cycles _(59m)_

> **plasticisfantastic:** It's gonna be cheaper in the end as regular stations _(59m)_

> for positions like mavic - they are in a deep shit. so when they will be exposed - they will run away and destroy the case

> Especially since a regular station with $150 worth of batteries is costing $470

> In that situation I very much prefer that they destroy the case than get themselves killed trying to protect a piece of plastic with batteries in it!

> Key words are upscaling, ergonomic, safe, and cheap
> And usefull ofc _(54m)_

> **Robherc:** My keywords are series count, Peak current required per battery, and max number of batteries LOL _(53m)_

_Today_

> **Robherc:** .. knowing the maximum available input power wouldn't hurt either hehehe
>
> ( because it would not be good for my charging circuit to try to pull 20 amps from a 2kw generator)

## Links and pictures on this page

- [RC charging toolkit (AliExpress)](https://www.aliexpress.com/item/1005006294893307.html) — ToolkitRC M6D product photo.
- Charger photo shared in the chat — already on the page, now with descriptive alt text.
- [DIY Portable Powerstation (Google Doc)](https://docs.google.com/document/d/1UMfly0OfGN5JFdITxgCq4EVsNlpK3LJ0mGq1wbi26cs/edit?usp=drivesdk) — plastic AMMO 50-P case from the doc.
- [Case 03 — Number Three photos](../Y-completed-cases/03-number-three/number-three.md) (this repo) — two photos from that page.
- [Smaller plastic tool box (AliExpress)](https://www.aliexpress.com/item/1005007922241712.html) — tool box product photo.
- [Antey Energy charging station](../inspiration/antey-energy/readme.md#antey-energy-charging-station) (this repo) — one Antey Energy photo.
- [Ammo boxes (Amerikaantje)](https://amerikaantje.be/product-category/uitrusting/jacht/munitiekoffers/) — metal cal .50 ammo box.
- [Transport and ammo boxes (MILITARY shop)](https://military.eu/ua/c/taktichne-sporjadzhennja/jaschiki) — MFH M2A1 ammo box.
- [LiitoKala LiFePO4 cell (AliExpress)](https://a.aliexpress.com/_mPkQRYF) — LiitoKala 60145 cell photo.

The two GitHub links in the chat pointed to old file paths that no longer exist. They now point to the current pages in this repo: [Case 03 — Number Three](../Y-completed-cases/03-number-three/number-three.md) and the [Antey Energy charging station photos](../inspiration/antey-energy/readme.md#antey-energy-charging-station) on the Antey Energy page.

---

The original unformatted copy of this chat is in the [git history](https://github.com/atherdon/fuck-ecoflow/blob/f7affec/docs/charging-station/wb-vs-ecoflow/%D1%81hat-with-great-and-smart-people.md).
