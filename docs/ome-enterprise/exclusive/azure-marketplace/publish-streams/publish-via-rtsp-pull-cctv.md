---
title: Publish via RTSP Pull (CCTV)
description: "Turn RTSP sources such as CCTV and IP cameras into real-time streams with OvenMediaEngine Enterprise RTSP Pull on Azure."
sidebar_position: 38
---

If you need to convert your `RTSP`-based videos, such as CCTV, IP camera, etc., into real-time streams in your service, you can use the RTSP Pull feature in OvenMediaEngine Enterprise on Azure. With this approach, OvenMediaEngine **connects directly to an external RTSP (media source) and pulls the video (pulling)**, allowing you to build a streaming environment easily without any additional streaming tools.

- Make sure your Azure virtual machine can reach the RTSP source. For cameras on a private network, configure appropriate private network connectivity (for example, a site-to-site VPN) and allow the required traffic.

<table><thead><tr><th width="151">Item</th><th>Supported</th></tr></thead><tbody><tr><td>Container</td><td>RTP</td></tr><tr><td>Transport</td><td>UDP / TCP</td></tr><tr><td>Codec</td><td>H.264, H.265, Opus, AAC</td></tr></tbody></table>

## Start Publishing an RTSP Pull Stream



### Create an RTSP Pull Stream and enter information

![](../../../images/publish-via-rtsp-pull-cctv-create-an-rtsp-pull-stream-and-enter-information.png)

1. On the Stream List page of the Web Console, click [**+**], then select [**Add RTSP pull stream**] from the menu.

![](../../../images/publish-via-rtsp-pull-cctv-create-an-rtsp-pull-stream-and-enter-information-2.png)

2. Enter a [**Stream Name**] that is easy to identify, and the [**RTSP URL**] to connect to.


:::tip

A typical RTSP URL format is `rtsp://{ID}:{Password}@{IP}:{Port}/path`, but formats may vary by product. Please check the RTSP URL format recommended by your vendor.

:::




### Ensuring stability with Advanced Settings (Optional)

![](../../../images/publish-via-rtsp-pull-cctv-ensuring-stability-with-advanced-settings-optional.png)

* You can additionally use [**Advanced Settings**] to configure streaming behavior optimized for your network environment.


:::info

If you are using RTSP Pull Streams for the first time, we recommend creating the stream using the default system settings. If further optimization is needed for your environment later, update the stream after adjusting the relevant options.

:::


<table><thead><tr><th width="154" align="center">Value</th><th width="159.5555419921875" align="center">Input Range</th><th>Description</th></tr></thead><tbody><tr><td align="center">Create persistent stream</td><td align="center"><p>Yes | No</p><ul><li>Default: No</li></ul></td><td><p>Keeps the stream persistent</p><ul><li>If set to `Yes`, the stream will not be deleted automatically after creation and will remain until an explicit `Delete` request is made.</li></ul></td></tr><tr><td align="center">No input failover timeout (ms)</td><td align="center"><p>0&#126;</p><ul><li>Default: 3000</li></ul></td><td><p>If no media source is received as input (ingress) for the specified period (milliseconds), the stream is deleted.</p><ul><li>This rule is ignored if `Create persistent stream` is set to `Yes`.</li></ul></td></tr><tr><td align="center">Unused streams deletion timeout (ms)</td><td align="center"><p>0&#126;</p><ul><li>Default: 60000</li></ul></td><td><p>If there is no output (egress) for the specified period (milliseconds), the stream is deleted.</p><ul><li>This rule is ignored if `Create persistent stream` is set to `Yes`.</li></ul></td></tr><tr><td align="center">Ignore RTCP SR timestamp</td><td align="center"><p>Yes | No</p><ul><li>Default: No</li></ul></td><td><p>Selects whether to wait for RTCP SR (Sender Report), which includes timestamp information.</p><ul><li>If set to `Yes`, the stream starts immediately without waiting for RTCP SR, so the first video appears faster. However, stability may vary depending on any device.</li></ul></td></tr></tbody></table>



### Verify stream output and status

![](../../../images/publish-via-rtsp-pull-cctv-verify-stream-output-and-status.png)

3. On the Stream List page of the Web Console, verify that the media source pulled via RTSP is being delivered successfully through OvenMediaEngine Enterprise.

![](../../../images/publish-via-rtsp-pull-cctv-verify-stream-output-and-status-2.png)

4. You can view various metadata on the stream details page.


