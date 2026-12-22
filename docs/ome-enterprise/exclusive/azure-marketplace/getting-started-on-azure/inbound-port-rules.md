---
title: Inbound Port Rules
description: "Review the inbound port rules preconfigured for OvenMediaEngine Enterprise on Azure and adjust the network security group (NSG) rules to fit your environment."
sidebar_position: 34
---

This guide describes the inbound port rules preconfigured for OvenMediaEngine Enterprise on Azure and explains how to review them in the Network Security Group (NSG). The ports for the Web Console and the Ingress and Egress protocols are ready to use by default, and you can adjust the rules to fit your environment.

:::info

When you create the virtual machine from the Azure portal with a new network security group, the inbound port rules listed on this page are added automatically. All of them allow access from any source address, so review them after the deployment and restrict the ones that should not be open to the internet.

:::


## Check Inbound Port Rules

![](../../../images/getting-started-on-azure-vm-inbound.png)

1. Sign in to the [Azure portal](https://portal.azure.com/) and navigate to [**Virtual machines**].
2. Select the virtual machine running OvenMediaEngine Enterprise.
3. Navigate to [**Networking**] &rarr; [**Network settings**].
4. In the [**Inbound port rules**] section, review the inbound rules applied to your virtual machine.

:::note

The rules are added automatically only when the virtual machine is created from the Azure portal. A virtual machine deployed with Azure CLI gets only the SSH (22/tcp) rule, so add the rules in the table below yourself. Do the same if you selected an existing network security group that does not contain them.

:::

5. If you need a rule that is not listed, click [**Create port rule**] &rarr; [**Inbound port rule**] to add a new rule, or update an existing rule as needed.
   - Specify the Source, Destination port ranges, Protocol, Action (Allow), Priority, and Name according to your requirements.

:::info

For more information on configuring network security rules, please refer to the [official Azure documentation](https://learn.microsoft.com/en-us/azure/virtual-network/manage-network-security-group).

:::

## Restrict Access to Inbound Port Rules

We recommend restricting access to SSH and the Web Console to trusted IP addresses, restricting OVT access to authorized servers, and allowing only the ports required for your streaming services.

1. Navigate to [**Networking**] &rarr; [**Network settings**] of your virtual machine.
2. In the [**Inbound port rules**] section, click the name of the rule you want to restrict (e.g., WebConsole-HTTP).
3. Change [**Source**] from [**Any**] to [**My IP address**] or [**IP Addresses**], then enter the IP addresses or CIDR ranges to allow.
4. Click [**Save**].
5. Delete the rules for the protocols you do not use. For example, delete OVT-Origin if you do not run an Origin-Edge cluster, and MPEGTS-Input if you do not use MPEG-2 TS input.

## Inbound Port Rules Overview

The following table lists the preconfigured rules and the default ports used by OvenMediaEngine Enterprise on Azure. If you have customized any port settings, adjust the corresponding inbound rules accordingly.

<table><thead><tr><th width="180">Rule name</th><th width="151">Port</th><th>Usage</th></tr></thead><tbody><tr><td>default-allow-ssh</td><td>22/tcp</td><td>SSH</td></tr><tr><td>WebConsole-HTTP</td><td>8080/tcp</td><td>HTTP Web Console Access</td></tr><tr><td>WebConsole-HTTPS</td><td>8443/tcp</td><td>HTTPS Web Console Access</td></tr><tr><td>SRT-Input</td><td>9999/udp</td><td>SRT Input</td></tr><tr><td>SRT-Streaming</td><td>9998/udp</td><td>SRT Streaming</td></tr><tr><td>MPEGTS-Input</td><td>4000/udp</td><td>MPEG-2 TS Input</td></tr><tr><td>RTMP</td><td>1935/tcp</td><td>RTMP/E-RTMP Input</td></tr><tr><td>HTTP</td><td>80/tcp</td><td>Low-Latency HLS (LL-HLS) and HLS (`http://`) Streaming, WebRTC Signaling (both ingest and streaming; `ws://`), WHIP Signaling (`http://`), Thumbnail</td></tr><tr><td>HTTPS</td><td>443/tcp</td><td>Secure Low-Latency HLS (LL-HLS) and HLS (`https://`) Streaming, Secure WebRTC Signaling (both ingest and streaming; `wss://`), Secure WHIP Signaling (`https://`), Thumbnail</td></tr><tr><td>WebRTC-TURN</td><td>3478/tcp</td><td>WebRTC TCP Relay (TURN Server, both ingest and streaming)</td></tr><tr><td>WebRTC-ICE-TCP</td><td>10000/tcp</td><td>WebRTC ICE Candidate (both ingest and streaming)</td></tr><tr><td>WebRTC-ICE-UDP</td><td>10000-10003/udp</td><td>WebRTC ICE Candidate (both ingest and streaming)</td></tr><tr><td>OVT-Origin</td><td>9000/tcp</td><td>Origin Server (OVT)</td></tr></tbody></table>

:::note

If network security groups are associated with both the subnet and the network interface of your virtual machine, the required inbound traffic must be allowed by both.

:::