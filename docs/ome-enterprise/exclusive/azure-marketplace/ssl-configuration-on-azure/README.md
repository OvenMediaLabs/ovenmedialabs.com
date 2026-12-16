---
title: SSL Configuration on Azure
description: "Configure SSL for OvenMediaEngine Enterprise on Azure so browsers allow camera/microphone access and secure playback."
sidebar_position: 43
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

Modern web browsers require a secure context for camera and microphone access and restrict insecure content on HTTPS pages. When using WebRTC publishing or playback and HLS playback from a secure web page, use HTTPS/WSS signaling and delivery URLs as appropriate.

OvenMediaEngine Enterprise on Azure provides features that make this configuration easy. Completing the security setup described in this guide is a required step to build and operate a stable and secure streaming service.

## Configure and Verify SSL



### Configure SSL in the Web Console

![](../../../images/ssl-configuration-on-aws-configure-ssl-in-the-web-console.png)

1. Click the [**Settings**] icon in the upper-right corner of the Web Console to open the Settings page, then select [**SSL Configuration**] from the left menu.
2. In the Configuration Method section, click [**Change Configuration**] to switch to edit mode.

![](../../../images/ssl-configuration-on-aws-configure-ssl-in-the-web-console-2.png)

3. Choose an SSL configuration method that fits your service environment.


<Tabs>
<TabItem value="option-a" label="Option A">

#### OvenMediaEngine Enterprise–Provided Subdomain with Auto-Managed SSL Certificate [**Recommended**]

![](../../../images/ssl-configuration-on-aws-configure-ssl-in-the-web-console-3.png)

* Without any complex setup, OvenMediaEngine Enterprise automatically provisions a dedicated subdomain and SSL certificate required for SSL configuration, and manages certificate renewals starting 20 days before expiration.

</TabItem>
<TabItem value="option-b" label="Option B">

#### Your Own Domain with Your Own Certificate

![](../../../images/ssl-configuration-on-aws-configure-ssl-in-the-web-console-4.png)

* Register your domain and SSL certificate directly in OvenMediaEngine Enterprise. With this option, the virtual machine's public IP address is displayed on the [**SSL Configuration**] page of the Web Console. To map your domain to this virtual machine, update your domain's DNS A record to point to the displayed public IPv4 address.

* Please ensure that your SSL certificate is renewed manually before it expires.

</TabItem>
</Tabs>


* If you choose the _Your Own Domain with Your Own Certificate_ option (Option B), please refer to the "[Custom SSL Certificate File Guide](custom-ssl-certificate-file-guide.md)" for the required certificate files to upload.


:::danger

**Important: Verify that your public IP address is static before configuring SSL.**

When a public IP address is created with the virtual machine through the Azure portal using the default Standard SKU, it is assigned statically. If you use a separately created public IP address, verify that its assignment method is set to Static before configuring SSL.

Changes to the public IP address may break your domain mapping and cause service downtime. A static public IP address helps maintain stable domain resolution and uninterrupted secure connections.

:::




### Access via HTTPS

![](../../../images/ssl-configuration-on-aws-access-via-https.png)

4. Once SSL is applied successfully, you can access the Web Console using the URL shown on the [**SSL Configuration**] page.
   * For example, **`https://`**`azure-xxxxxxx.cloud.ovenmedia.io:8443`.



### Verify SSL playback and check URLs

![](../../../images/ssl-configuration-on-aws-verify-ssl-playback-and-check-urls.png)

5. Following "[Post-Setup Verification for OvenMediaEngine Enterprise](../getting-started-on-azure/README.md#post-setup-verification-for-ovenmediaengine-enterprise)", publish a media source to `rtmp://{Domain}:1935/{app}/{stream}`, then confirm in the Web Console Stream List that the stream is being delivered properly.

![](../../../images/ssl-configuration-on-aws-verify-ssl-playback-and-check-urls-2.png)

6. If playback works normally even after selecting `TLS` in the stream detail view, the SSL setup is complete.

![](../../../images/ssl-configuration-on-aws-verify-ssl-playback-and-check-urls-3.png)

7. In the [**URLs**] tab, you can view the TLS-enabled Ingress URL and Egress URL at a glance. Your service is now ready to deliver stable and secure streaming over encrypted connections.


