---
title: Publish via WebRTC/WHIP
description: "Publish a media source to OvenMediaEngine Enterprise on Azure via WebRTC/WHIP from a browser or WHIP encoder."
sidebar_position: 39
---

You can publish a media source to OvenMediaEngine Enterprise on Azure via `WebRTC/WHIP` Protocol from a **WebRTC-capable live encoder** or a **web browser,** with no additional plug-ins required.

In addition, by leveraging WebRTC Simulcast, you can send multiple quality layers within a single publishing session. This helps deliver more stable sub-second live streaming by adapting to each viewer’s network conditions, and it can also reduce transcoding load depending on your workflow.

This guide walks you through how to publish a stream via WebRTC/WHIP and how to perform basic playback and status checks after publishing.

<table><thead><tr><th width="151">Item</th><th>Supported</th></tr></thead><tbody><tr><td>Container</td><td>RTP / RTCP</td></tr><tr><td>Security</td><td>DTLS, SRTP</td></tr><tr><td>Transport</td><td>ICE</td></tr><tr><td>Error Correction</td><td>NACK + RTX (RFC 4585 / RFC 4588), ULPFEC (`VP8`, `H.264`), In-band FEC (`Opus`)</td></tr><tr><td>Codec</td><td>VP8, H.264, H.265, Opus</td></tr><tr><td>Signaling</td><td>Self-Defined Signaling Protocol, Embedded WebSocket-based Server / WHIP</td></tr></tbody></table>

## Start Publishing a WebRTC/WHIP Stream

In this example, we use OBS Studio (Option A), one of the most commonly used live encoder software, and the OvenPlayer Demo provided by OvenMedia Labs (Option B).

---

<p style={{marginTop: '1.5rem'}}><span class="badge" style={{backgroundColor: '#fde68a', color: '#78350f', fontSize: '12px', borderRadius: '999px'}}>Option A</span></p>

### Publish from a Live Encoder (OBS Studio)

![](../../../images/publish-via-rtmp-e-rtmp-publish-with-a-live-encoder-obs-studio.png)

1. Launch Open Broadcaster Software (OBS) Studio.
   * If OBS Studio is not installed, download it from the official page ([https://obsproject.com/download](https://obsproject.com/download)).
2. Add a media source you want to publish (e.g., Media Source, Camera. or Screen Capture).
3. Click [**Settings**] in the bottom-right corner of OBS.

![](../../../images/publish-via-webrtc-whip-option-a-publish-from-a-live-encoder-obs-studio.png)

4. In the left menu of Settings, select the [**Stream**] tab.
5. Under [**Service**], select [**WHIP**], then enter the WHIP Ingress URL in the Server field using one of the patterns below.
   1. Non-TLS:
      * WHIP (Non-TLS) URL Format: **`http://`**`{Public IP address or Domain}:`**`80`**`/{app}/{stream}`**`?direction=whip`**
   2. TLS:
      * WHIP (TLS) URL Format: **`https://`**`{Public IP address or Domain}:`**`443`**`/{app}/{stream}`**`?direction=whip`**


:::info

If you are not sure about the WebRTC Input or WHIP URL pattern, create a [**Managed Stream**] in the Web Console and check it under the [**URLs**] tab.

:::


![](../../../images/publish-via-rtmp-e-rtmp-configure-streaming-in-obs-2.png)

6. Next, in the [**Output**] tab, we recommend setting the **`Keyframe Interval`** to **1-second** and **`B-frames`** to **0** for smooth sub-second latency and low-latency streaming.


:::tip

Setting B-frames to 0 (`bframes=0`) helps reduce playback stuttering in `WebRTC` output. The example above shows the configuration when using the `x264` encoder. Depending on the selected encoder, available options and layout may vary. When using `WebRTC` as the output, setting B-frames to 0 is recommended.

:::


7. If needed, adjust additional settings in tabs such as [**Audio**] and [**Video**], then click [**OK**] to return to the OBS main screen.
8. Finally, click [**Start Streaming**] to begin publishing.

---

<p style={{marginTop: '1.5rem'}}><span class="badge" style={{backgroundColor: '#fde68a', color: '#78350f', fontSize: '12px', borderRadius: '999px'}}>Option B</span></p>

### Publish using the OvenPlayer Demo

![](../../../images/publish-via-webrtc-whip-option-b-publish-using-the-ovenplayer-demo.png)

1. For Non-TLS, open: [http://demo.ovenplayer.com/demo\_input.html](http://demo.ovenplayer.com/demo_input.html) or For TLS, open: [https://demo.ovenplayer.com/demo\_input.html](https://demo.ovenplayer.com/demo_input.html).
2. In the [**WebRTC Ingress URL**] field, enter one of the WebRTC/WHIP Ingress URL patterns below, depending on whether you use Non-TLS or TLS.
   1. Non-TLS:
      * WebRTC (Non-TLS) Input URL Format: **`ws://`**`{Public IP address or Domain}:`**`80`**`/{app}/{stream}`**`?direction=send`**
      * WHIP (Non-TLS) URL Format: **`http://`**`{Public IP address or Domain}:`**`80`**`/{app}/{stream}`**`?direction=whip`**
   2. TLS:
      * WebRTC (TLS) Input URL Format: **`wss://`**`{Public IP address or Domain}:`**`443`**`/{app}/{stream}`**`?direction=send`**
      * WHIP (TLS) URL Format: **`https://`**`{Public IP address or Domain}:`**`443`**`/{app}/{stream}`**`?direction=whip`**
3. Click [**START**] on the right to verify that publishing is working properly.


:::info

If you are not sure about the WebRTC Input or WHIP URL pattern, create a [**Managed Stream**] in the Web Console and check it under the [**URLs**] tab.

:::

---


### Check Stream Status and Playback in the Web Console

![](../../../images/publish-via-webrtc-whip-check-stream-status-and-playback-in-the-web-consol.png)

* In the Web Console, check whether the stream published from OBS or the OvenPlayer Demo appears in the list.


