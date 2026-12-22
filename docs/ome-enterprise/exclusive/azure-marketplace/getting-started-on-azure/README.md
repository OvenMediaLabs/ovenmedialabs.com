---
title: Getting Started on Azure
description: "Deploy OvenMediaEngine Enterprise on Azure virtual machines from Microsoft Marketplace."
sidebar_position: 33
toc_min_heading_level: 2
toc_max_heading_level: 4
---

## Get OvenMediaEngine Enterprise

![](../../../images/getting-started-on-azure-subscribe-to-ovenmediaengine-enterprise.png)

:::tip

OvenMediaEngine Enterprise offers a one-month free trial on Microsoft Marketplace. Azure infrastructure costs, including virtual machine, storage, and network usage charges, still apply during the free trial. Software charges apply according to the plan's pricing terms after the trial ends.

:::

1. Please go to [Microsoft Marketplace](https://marketplace.microsoft.com/) or sign in to the [Azure portal](https://portal.azure.com/) and navigate to Marketplace.
2. Search for **OvenMediaEngine Enterprise: Sub-Second Latency Live Streaming Server**, then open the product page and review the details.
   * [OvenMediaEngine Enterprise on Microsoft Marketplace](https://marketplace.microsoft.com/en-us/product/ovenmedialabs.ovenmediaengine-enterprise)
   * [OvenMediaEngine Enterprise in the Azure portal](https://portal.azure.com/#view/Microsoft_Azure_Marketplace/GalleryItemDetailsBladeNopdl/id/ovenmedialabs.ovenmediaengine-enterprise)

:::note

Any OvenMediaEngine offerings on Microsoft Marketplace published by parties other than **OvenMedia Labs Inc.**, the original developer and distributor of OvenMediaEngine, are not our official offerings. Please verify the publisher name before proceeding.
   
:::

![](../../../images/getting-started-on-azure-create-vm-create.png)

3. Select the [**OvenMediaEngine Enterprise**] plan and review its pricing and terms.
4. Depending on where you accessed the product page, proceed as follows.
   * From Microsoft Marketplace: Click [**Get it now**] and continue to the Azure portal.
   * From the Azure portal: Click [**Create**] to proceed to the virtual machine configuration page.

:::info

To deploy and run OvenMediaEngine Enterprise on Azure, you need an active Azure subscription and the appropriate permissions to purchase Marketplace products and create Azure resources. For detailed information, please refer to the [Microsoft Marketplace Buyer's Guide](https://learn.microsoft.com/en-us/marketplace/purchase-vm-in-azure-portal).

:::

## Access to OvenMediaEngine Enterprise

### Create a virtual machine

![](../../../images/getting-started-on-azure-create-vm-basics.png)

1. On the [**Create a virtual machine**] page, configure the following items under the [**Basics**] tab:
   - **Subscription:** Select the Azure subscription you want to use.
   - **Resource group:** Select an existing resource group or create a new one.
   - **Virtual machine name:** Enter a name for your virtual machine.
   - **Region:** Select the region where you want to deploy OvenMediaEngine Enterprise.
   - **Image:** Verify that OvenMediaEngine Enterprise is selected.
   - **Size:** Select a virtual machine size appropriate for your streaming workload.


:::tip

OvenMediaEngine Enterprise can run on various Azure virtual machine sizes, but we recommend using a virtual machine with **at least 4 vCPUs**.

The recommended virtual machine sizes are as follows:
- **F-series:** `F4s_v2`, `F8s_v2`, `F16s_v2`
- **D-series:** `D4s_v5`, `D8s_v5`, `D16s_v5`

Virtual machine size availability may vary depending on your Azure subscription, selected region, and resource availability. If your preferred VM size is unavailable, try selecting a different region or another recommended VM size.

:::

![](../../../images/getting-started-on-azure-create-vm-admin.png)

2. In the [**Administrator account**] section, configure the authentication settings for SSH access to your virtual machine. We recommend using [**SSH public key**] as the authentication type.
   - Make a note of the [**username**] you specified, as you will need it to access your virtual machine via SSH.

![](../../../images/getting-started-on-azure-create-vm-network.png)

3. In the [**Networking**] tab, configure the virtual network, subnet, public IP address, and Network Security Group (NSG) according to your requirements.
   - Configure a public IP address to follow the Web Console access and streaming procedures in this guide.
   - This image includes the inbound port rules required for the Web Console and the streaming protocols. When you keep the default [**NIC network security group**] setting ([**Advanced**] with a new network security group), these rules are added automatically, and the message "This VM image has preconfigured NSG rules" is displayed.

:::note

The preconfigured rules allow access from any source address. You do not need to change them at this stage; you can review and restrict them once the virtual machine is deployed, as described in [Check inbound port rules](#check-inbound-port-rules).

:::

![](../../../images/getting-started-on-azure-create-vm-review.png)

4. Complete the remaining settings as needed, then click [**Review + create**] to review your configuration.
5. Once validation is complete, review the configuration and pricing, then click [**Create**] to deploy the virtual machine.

:::info

The message "Unable to retrieve prices and legal terms" may be displayed at the top of the [**Review + create**] tab. It does not affect the deployment, and you can proceed to create the virtual machine.

:::

:::info
![](../../../images/getting-started-on-azure-create-vm-pkey.png)

If you selected [**Generate new key pair**] when configuring the administrator account, the [**Download Private Key**] dialog will appear. Click [**Download private key and create resource**] to download the private key and proceed with the deployment.

Keep the downloaded private key in a secure location, as Azure does not store the private key and you cannot download it again. You will need it to access your virtual machine via SSH.

:::

![](../../../images/getting-started-on-azure-create-vm-overview.png)

6. Once the deployment is complete, click [**Go to resource**] to open the virtual machine's [**Overview**] page.
   - If the [**Overview**] page does not open, enter your virtual machine name in the search bar at the top of the Azure portal. Select your virtual machine under [**Resources**] in the search results.


### Check inbound port rules

![](../../../images/getting-started-on-azure-vm-inbound.png)

7. In the Azure portal (Resources), select your virtual machine and navigate to [**Networking**] &rarr; [**Network settings**].

8. In the [**Inbound port rules**] section, verify that the preconfigured rules for OvenMediaEngine Enterprise are listed. If you selected an existing network security group or deployed the virtual machine with a tool other than the Azure portal, the rules may be missing. In that case, add them to the Network Security Group.

:::info

The preconfigured rules allow access from any source address, so you can start streaming right away. Before using the virtual machine for your service, we recommend restricting access to SSH and the Web Console to trusted IP addresses and keeping only the ports required for your streaming services.

For the list of ports and protocols and the steps to restrict access, please refer to the [Inbound Port Rules](inbound-port-rules.md) guide.

:::


### Check required virtual machine information

![](../../../images/getting-started-on-azure-vm-overview.png)

9. Once the virtual machine is running, open its [**Overview**] page and note the following:
   - **Public IP address** (e.g., `20.x.x.x`)
   - **VM ID** (e.g., `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

Unlike the Public IP address, the VM ID is not directly displayed on the Overview page. You can find the VM ID using either of the following methods.

---

<p style={{marginTop: '1.5rem'}}><span class="badge" style={{backgroundColor: '#fde68a', color: '#78350f', fontSize: '12px', borderRadius: '999px'}}>Option A</span></p>

#### Find the VM ID in the Azure portal

![](../../../images/getting-started-on-azure-vm-json.png)

- 1) Click [**JSON View**] in the upper-right corner of the virtual machine Overview page.
- 2) Locate `vmId` under `properties` and copy its value.

---

<p style={{marginTop: '1.5rem'}}><span class="badge" style={{backgroundColor: '#fde68a', color: '#78350f', fontSize: '12px', borderRadius: '999px'}}>Option B</span></p>

#### Find the VM ID using Azure CLI

![](../../../images/getting-started-on-azure-vm-cli.png)

Alternatively, you can retrieve the VM ID using Azure CLI in [**Cloud Shell**] within the Azure portal or from your local terminal with Azure CLI installed and signed in. 

Replace `<Resource Group Name>` and `<VM Name>` with your own values:

```bash
az vm show -g "<Resource Group Name>" -n "<VM Name>" --query vmId -o tsv
```


:::note

The VM ID (`vmId`) is a unique 36-character identifier (UUID) assigned to your virtual machine. It is different from the Subscription ID, Resource ID, and Virtual Machine Name.
- The VM ID is used as the initial password for the OvenMediaEngine Enterprise Web Console. Copy and use the value exactly as provided by Azure.

:::

---

### Connect to the Web Console and sign in

![](../../../images/getting-started-on-azure-ovenstudio.png)

10. Open the OvenMediaEngine Enterprise Web Console in your browser using the following URL:
    - `http://{Public IP address}:8080`
11. In the [**Password**] field, enter your VM ID, then sign in.

:::info

If the Web Console displays a loading page such as "Waiting for launching OvenMediaEngine Web Console," OvenMediaEngine Enterprise is still initializing. Refresh the page after the initialization process is complete.

:::

:::tip

For security, we recommend changing the initial password after your first sign-in and configuring SSL to access the Web Console securely over HTTPS. For details, refer to [SSL Configuration on Azure](../ssl-configuration-on-azure/README.md).

:::


## Post-Setup Verification for OvenMediaEngine Enterprise

In this example, we will use OBS Studio, one of the most widely used live encoder software tools, to publish a live stream via RTMP and verify that OvenMediaEngine Enterprise is running correctly.


### Streaming with a Live Encoder (OBS Studio)

![](../../../images/getting-started-on-aws-streaming-with-a-live-encoder-obs-studio.png)

1. Launch Open Broadcaster Software (OBS) Studio.
   - If OBS Studio is not installed, download and install it from [https://obsproject.com/download](https://obsproject.com/download).
2. Add or select the media source you want to stream (e.g., a media file, camera, or screen capture).
3. Click [**Settings**] in the lower-right corner of OBS Studio.


### Configure the Stream destination in OBS

![](../../../images/getting-started-on-aws-configure-the-stream-destination-in-obs.png)

4. In the Settings window, select the [**Stream**] tab.
5. In [**Service**], select [**Custom**], then enter the Ingress URL in the [**Server**] field.
   - Ingress URL format: `rtmp://{Public IP address}:1935/{app}/{stream}`

:::info

If the Ingress URL already includes the stream name, you may leave the [**Stream Key**] field empty.

:::

![](../../../images/getting-started-on-aws-configure-the-stream-destination-in-obs-2.png)

6. Next, in the [**Output**] tab, we recommend setting the `Keyframe Interval` to 1 second and `B-frames` to 0 for smooth sub-second latency and low-latency streaming.

:::tip

Setting B-frames to 0 (`bframes=0`) helps reduce playback stuttering when using WebRTC. The example above shows the configuration when using the `x264` encoder. Depending on the selected encoder, available options and layouts may vary.

:::

7. If needed, adjust additional settings in tabs such as [**Audio**] and [**Video**], then click [**OK**] to return to the OBS Studio main screen.

8. Finally, click [**Start Streaming**] to begin publishing.

:::info

If you would like to verify basic operation using other Ingress protocols, such as RTSP Pull, WebRTC/WHIP, SRT, or RTMP/E-RTMP, please refer to the [Publish Streams](../publish-streams/README.md) section.

:::


### Verify stream status and playback in the Web Console

![](../../../images/getting-started-on-aws-verify-stream-status-and-playback-in-the-web-conso.png)

9. In the Web Console, verify that the published stream appears in the stream list.

![](../../../images/getting-started-on-aws-verify-stream-status-and-playback-in-the-web-conso-2.png)

10. Open the stream details page and verify the following:
    1) Playback status
    2) Stream statistics (bitrate, FPS, etc.)
    3) Playback URL


## Play via Egress Protocols (WebRTC, LL-HLS, HLS, SRT)

### Play with the embedded player

![](../../../images/getting-started-on-aws-play-with-the-embedded-player.png)

- On the Web Console Stream List (main page), click the [**Stream Box**] you want to view in detail.

![](../../../images/getting-started-on-aws-play-with-the-embedded-player-2.png)

- In the embedded OvenPlayer provided by OvenMediaEngine Enterprise, select the desired [**Playlist**], [**Protocol**], and [**TLS**] options to start playback.

### Play with an external player

![](../../../images/getting-started-on-aws-play-with-an-external-player.png)

- In the stream details view, click the [**URLs**] tab and use an Egress URL from the list to play the stream in an external player.
  * Alternatively, based on the Playlist, Protocol, and TLS settings selected under "[Play with the embedded player](./README.md#play-with-the-embedded-player)," you can use the Playback URL displayed below the embedded player.

![](../../../images/getting-started-on-aws-play-with-an-external-player-2.png)

- Test playback using an external player such as [OvenPlayer Demo](http://demo.ovenplayer.com/) or another player that supports your selected Egress protocol.
  - **LLHLS URL format**: `http[s]://{Public IP address or Domain}:{Port}/{App name}/{Stream name}/{Playlist name}.m3u8`
  - **HLS URL format**: `http[s]://{Public IP address or Domain}:{Port}/{App name}/{Stream name}/ts:{Playlist name}.m3u8`
  - **WebRTC URL format**: `ws[s]://{Public IP address or Domain}:{Port}/{App name}/{Stream name}/{Playlist name}`
  - **SRT URL format**: `srt://{Public IP address or Domain}:{Port}?streamid={Virtual Host name}/{App name}/{Stream name}/{Playlist name}`


:::tip

- When testing a **non-TLS** URL, use: [**http://**demo.ovenplayer.com](http://demo.ovenplayer.com/)
- When testing a **TLS-enabled** URL, use: [**https://**demo.ovenplayer.com](https://demo.ovenplayer.com/)

:::

:::info

If you experience issues with publishing or playing a stream, verify that the required inbound port rules are configured in the Azure Network Security Group.

:::