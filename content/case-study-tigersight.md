## Overview

I designed and built TigerSight from scratch at Freight Tiger using AI-assisted development, then deployed it to enterprise clients. It is a logistics control tower built on top of Freight Tiger’s transportation management system (TMS). I defined the operating model and turned it into working interfaces for logistics teams.

Control tower operators had access to trips, milestones, alerts, and tracking events, but they had to assemble that context across screens. To triage a late or at-risk journey, they needed to identify the disruption, understand which part of the network it affected, and decide where to act. I organized TigerSight around those decisions.

## From prototype to working application

I built the map and journey inspection as a working flow. Opening a journey in a side panel let operators keep their place on the map while they checked tracking details and alerts. Working in the application let me refine the interaction as a sequence, including what stays visible when a panel opens and where an operator returns after inspection.

As more workflows took shape, I reused the map shell, panel behavior, and detail overlays across Live View and Exceptions. Routing gave each surface a distinct job, while shared interaction patterns kept the transition from fleet monitoring to exception investigation familiar. I placed Summary Dashboard under Execute so operators could get an operational readout in the same part of the product where they monitored and triaged journeys.

The interface uses TypeScript and TSX. The implementation separates screen-level routing and views from services that supply data or AI-generated analysis. TigerSight draws on Freight Tiger’s TMS for operational data such as journey status, tracking, and alerts. The views use that data to connect fleet-level counts and breakdowns to individual journeys.

The exception workflow shows how those pieces fit together. An operator can start with a delay bucket, use the reason breakdown to narrow the list, and select a journey from the map. The detail overlay brings together the route, tracking details, and alerts for that journey. The same screen supports both the aggregate question of where delays are concentrated and the immediate question of what happened on this trip.

![TigerSight Exceptions view showing delay categories, branch breakdowns, and a map of affected journeys](/assets/ft-tms-redesign/New%20images/Replace%20the%20landing%20trip%20list%20with%20an%20awareness%20layer.png)

## Four operational surfaces

- **Live View** gives operators a map of active journeys, with counts and breakdowns by branch, transporter, route, and consignee. Selecting a journey opens its tracking context alongside the map.
- **Exceptions** helps operators distinguish journeys that are already delayed from those likely to be delayed, alongside detention, compliance, and driving issues. Operators can narrow the list by issue type or reason, scope it to a branch or route, and open the affected journey in context.
- **Network** lets operations managers examine inbound and outbound flows, lane patterns, and facility health. They can move from a specific disruption to the branches, consignees, or routes where similar issues may recur.
- **Summary Dashboard** provides a compact view of current operational health inside Execute. It gives managers a starting point before they move into live journeys or exception detail.

TigerSight supplies awareness and triage. My Journeys is where users work with the journey itself, including its loads, tracking details, and escalation context. Together they connect the decision about what deserves attention to the record where the operator can act.

## AI-assisted design engineering

I used AI-assisted development to turn workflow ideas into working interfaces and iterate on them directly in the application. I made the product and interaction decisions, then evaluated the resulting behavior by stepping through the workflow. For example, the Exceptions console had to hold together from an aggregate issue count through a scoped breakdown, map selection, and journey overlay. Each step had to carry enough context for the next one.

I also shaped how AI appeared in the product. The trip intelligence experience organizes output around what is happening, what’s next, and what action is required. A structured briefing alongside the journey gives operators a way to read the interpretation against the tracking and alert context they already use.

At fleet level, the insight service frames its output as an operational briefing with patterns and actions. At journey level, the interface keeps the interpretation next to the evidence for a specific trip. That distinction helped put AI output at the level where an operator could use it.

## Preparing for client deployment

I aligned the working interfaces with the Freight Tiger Design System and refined shared panel behavior, themes, and operational states in the application. The common map and panel patterns made consistency a concrete implementation task. Changes to shared behavior could carry across the workflows that reused it.

The move from proof of concept to client deployment also changed what I paid attention to. A fleet view could look convincing in a demo while leaving open practical questions about how a user narrows a set of journeys or finds their place again after an inspection. Iterating in code let me work through those transitions in the same interface clients would use.

## Outcome

I deployed TigerSight to enterprise clients as a 0-to-1 product covering fleet monitoring, exception triage, network analysis, and execution summaries. The work brought my product design and engineering responsibilities together. I defined how operators should move from a signal to a decision, then built the interfaces, routing, and shared behaviors that made that workflow usable.
