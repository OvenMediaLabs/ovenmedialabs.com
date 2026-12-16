---
title: Inbound Port Rules
description: "Review the inbound ports required by OvenMediaEngine Enterprise on Azure and configure network security group (NSG) rules."
sidebar_position: 34
---

This guide describes the inbound ports used by OvenMediaEngine Enterprise on Azure and explains how to review and configure them in the Network Security Group (NSG). Allow the ports required for your intended Ingress and Egress protocols, Web Console access, and other OvenMediaEngine Enterprise features.


## Check Inbound Port Rules

![](../../../images/getting-started-on-azure-vm-inbound.png)

1. Sign in to the [Azure portal](https://portal.azure.com/) and navigate to [**Virtual machines**].
2. Select the virtual machine running OvenMediaEngine Enterprise.
3. Navigate to [**Networking**] &rarr; [**Network settings**].
4. In the [**Inbound port rules**] section, review the inbound rules applied to your virtual machine.
5. If any required ports are not allowed, click [**Create port rule**] → [**Inbound port rule**] to add a new rule, or update an existing rule as needed.
   - Specify the Source, Destination port ranges, Protocol, Action (Allow), Priority, and Name according to your requirements.

:::info

For more information on configuring network security rules, please refer to the [official Azure documentation](https://learn.microsoft.com/en-us/azure/virtual-network/manage-network-security-group).

:::

## Inbound Port Rules Overview

The following table lists the default ports used by OvenMediaEngine Enterprise on Azure. If you have customized any port settings, configure the corresponding inbound rules accordingly.

<table><thead><tr><th width="151">Port</th><th>Usage</th></tr></thead><tbody><tr><td>22/tcp</td><td>SSH</td></tr><tr><td>8080/tcp</td><td>HTTP Web Console Access</td></tr><tr><td>8443/tcp</td><td>HTTPS Web Console Access</td></tr><tr><td>9999/udp</td><td>SRT Input</td></tr><tr><td>9998/udp</td><td>SRT Streaming</td></tr><tr><td>4000/udp</td><td>MPEG-2 TS Input</td></tr><tr><td>1935/tcp</td><td>RTMP/E-RTMP Input</td></tr><tr><td>80/tcp</td><td>Low-Latency HLS (LL-HLS) and HLS (`http://`) Streaming, WebRTC Signaling (both ingest and streaming; `ws://`), WHIP Signaling (`http://`), Thumbnail</td></tr><tr><td>443/tcp</td><td>Secure Low-Latency HLS (LL-HLS) and HLS (`https://`) Streaming, Secure WebRTC Signaling (both ingest and streaming; `wss://`), Secure WHIP Signaling (`https://`), Thumbnail</td></tr><tr><td>3478/tcp</td><td>WebRTC TCP Relay (TURN Server, both ingest and streaming)</td></tr><tr><td><p>10000/tcp</p><p>10000-10003/udp</p></td><td>WebRTC ICE Candidate (both ingest and streaming)</td></tr><tr><td>9000/tcp</td><td>Origin Server (OVT)</td></tr></tbody></table>

:::note

If network security groups are associated with both the subnet and the network interface of your virtual machine, the required inbound traffic must be allowed by both.

We recommend restricting access to SSH and the Web Console to trusted IP addresses, restricting OVT access to authorized servers, and allowing only the ports required for your streaming services.

:::