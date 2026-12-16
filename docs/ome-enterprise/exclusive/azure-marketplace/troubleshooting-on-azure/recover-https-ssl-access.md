---
title: Recover HTTPS (SSL) Access
description: "Recover HTTPS/SSL access for OvenMediaEngine Enterprise on Azure after a virtual machine public IP change breaks domain mapping."
sidebar_position: 47
---

If the Public IP of a running virtual machine changes, the existing Domain mapping may break, which can cause issues with **Web Console access** or your **streaming service**.
- If HTTPS access is unavailable, access the Web Console using the virtual machine's current public IP address (`http://{Public IP address}:8080`) from a trusted network, or through a secure SSH tunnel if available. Then check the current connection status on the [SSL Configuration] page and follow the steps for your SSL setup method.

In this case, check the current connection status in the Web Console’s [**SSL Configuration**] page, and restore the connection by following the steps below based on your SSL setup method (Option A/B).

## When Using "OvenMediaEngine Enterprise–Provided Subdomain with an Auto-Managed SSL Certificate"

If you are using the default Subdomain and Auto-Managed SSL Certificate provided by OvenMediaEngine Enterprise on Azure, the fix is very simple.


### Check IP and Domain Mapping Status

1. In the Web Console, click the [**Settings**] icon in the upper-right corner to open the Settings page.
   Then, select [**SSL Configuration**] from the left menu to open the SSL configuration page.

![](../../../images/recover-https-ssl-access-check-ip-and-domain-mapping-status.png)

2. If the virtual machine IP and the configured Domain do not match, the system detects it and displays an **IP Address Mismatch** alert.


:::danger

To prevent recurring issues, **verify that your virtual machine has a static public IP address** before reconfiguring SSL.

* When a Public IP address is created with a virtual machine through the Azure portal using the default Standard SKU, it is assigned statically. If you use a separately created Public IP address, verify that its assignment method is set to Static. Changes to the Public IP may break the existing Domain mapping and cause service downtime. To ensure stable Domain operation and continuous secure connections, verify that the Public IP address is static before proceeding with SSL configuration.

:::




### Reconnect IP and Domain

![](../../../images/recover-https-ssl-access-reconnect-ip-and-domain.png)

3. On the [**SSL Configuration**] page, click [**Fix IP Address Mismatch**] next to the error message. The system automatically detects the new virtual machine IP (Public IP address) and updates the Domain mapping information.
4. Once the update is complete, Web Console access and the Streaming service should be restored.


:::tip

DNS changes may take time to propagate across the global network. Depending on the environment, it may take from a few minutes to several hours. If access does not work immediately after the change, please wait and try again.

:::


### Confirm Reconnection

5. Follow the "[Verify SSL playback and check URLs](../ssl-configuration-on-azure/README.md#verify-ssl-playback-and-check-urls)" guide to run a basic streaming test and confirm everything is working normally.


## When Using "Your Own Domain with Your Own Certificate"

If you are using a domain you own along with your own SSL certificate, you must reconfigure SSL settings in the Web Console and update the DNS records of the domain currently in use.


### Check IP Address

![](../../../images/recover-https-ssl-access-check-ip-address.png)

1. In the Web Console, click the [**Settings**] icon in the upper-right corner to open the Settings page.
   Then, select [**SSL Configuration**] from the left menu to open the SSL configuration page.


:::info

At this stage, the system cannot determine whether the configuration is valid, so it may not display warnings such as an IP Address Mismatch to the user.

:::


2. On the [**SSL Configuration**] page, verify the virtual machine IP (Public IP address) shown in the interface.


:::danger

To prevent recurring issues, **verify that your virtual machine has a static public IP address** before reconfiguring SSL.

* When a Public IP address is created with a virtual machine through the Azure portal using the default Standard SKU, it is assigned statically. If you use a separately created Public IP address, verify that its assignment method is set to Static. Changes to the Public IP may break the existing Domain mapping and cause service downtime. To ensure stable Domain operation and continuous secure connections, verify that the Public IP address is static before proceeding with SSL configuration.

:::


### Update the IP Address for the Domain

3. Update your domain's DNS A record so that it points to the current public IPv4 address confirmed in [**SSL Configuration**].
4. Return to the Web Console, click [**Change Configuration**] on the [**SSL Configuration**] page, switch to edit mode, and first apply the configuration as **Disabled**.
5. Then follow the "[Configure and Verify SSL](../ssl-configuration-on-azure/README.md#configure-and-verify-ssl)" guide and configure SSL again using the **Your Own Domain with Your Own Certificate** option.

:::tip

DNS changes may take time to propagate across the global network. Depending on the environment, it may take from a few minutes to several hours. If access does not work immediately after the change, please wait and try again.

:::

:::warning

DNS changes may take time to propagate across the global network. Depending on the environment, it may take from a few minutes to several hours. If access does not work immediately after the change, please wait and try again.

:::

### Verify Reconnection

6. Follow the "[Verify SSL playback and check URLs](../ssl-configuration-on-azure/README.md#verify-ssl-playback-and-check-urls)" guide to run a basic streaming test and confirm everything is working normally.
