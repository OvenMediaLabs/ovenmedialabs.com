---
title: Event Monitoring on Azure
description: "View and configure Event Monitoring in OvenMediaEngine Enterprise on Azure to track events and stream alarms."
sidebar_position: 42
---

## View Event Monitoring

![](../../images/event-monitoring-on-aws-view-event-monitoring.png)

Event Monitoring is enabled by default in OvenMediaEngine Enterprise on Azure.

* Click [**Monitoring**] in the upper-right corner of the Web Console to view event logs related to `Server`, `Host`, `App`, and `Stream`.


:::info

For more details on Event Monitoring, please refer to the [Event Monitoring](../web-console/web-console-overview/event-monitoring/README.md) guide.

:::


![](../../images/event-monitoring-on-aws-view-event-monitoring-2.png)

Click the [**Alarm**] icon in the stream details view to check `Warning` and `Error` alarms associated with the selected input stream over the last 24 hours.


:::info

For details on stream event types and their event levels, please refer to [Stream Events](../web-console/web-console-overview/event-monitoring/event-specification.md#stream-events-streamevent).

:::


Click the [**Alarm**] icon, which displays the number of unread alarms, to view the alarm list. Click the circular button on the left side of each alarm entry to mark it as read or unread. Click an alarm message to open the [**Event Timeline**] page for the corresponding stream.

## Configure Event Monitoring

![](../../images/event-monitoring-on-aws-configure-event-monitoring.png)

* Click the [**Settings**] icon in the upper-right corner of the Web Console to open the Settings page, then select [**Monitoring**] from the left menu to configure Event Monitoring.
  * After completing the configuration, click [**Update Configuration**] in the upper-right corner to save your changes.


:::info

For details on event categories, types, and levels, please refer to the [Event Specification](../web-console/web-console-overview/event-monitoring/event-specification.md#event-categories-and-types) guide.

:::

