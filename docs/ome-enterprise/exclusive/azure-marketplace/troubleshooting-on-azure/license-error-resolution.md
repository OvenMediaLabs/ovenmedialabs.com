---
title: License Error Resolution
description: "Resolve OvenMediaEngine Enterprise license errors such as 'Cannot retrieve license information' on Azure."
sidebar_position: 46
---

![](../../../images/license-error-resolution.png)

If you see a license-related alert, such as "Cannot retrieve license information" immediately after logging in to the Web Console, the license may not have been issued successfully due to a temporary **network/connectivity issue** during virtual machine provisioning or a communication issue with the **license server**.

## Reissuing a License Key



### Issue a License Key

1. A **valid License Key** is required to use OvenMediaEngine Enterprise properly. Please click [**OK**] in the pop-up to go to the License Settings page and reissue the License Key.

![](../../../images/license-error-resolution-issue-a-license-key.png)

2. Click [**Issue License**] and wait a moment. The system will automatically issue and apply a new License Key.



### Verify the New License Key Is Applied

![](../../../images/license-error-resolution-verify-the-new-license-key-is-applied.png)

3. If the license authentication alert/error message disappears, the License Key has been applied successfully. You can then use all OvenMediaEngine Enterprise features normally.
4. Run a basic streaming test by following the "[Post-Setup Verification for OvenMediaEngine Enterprise](../getting-started-on-azure/README.md#post-setup-verification-for-ovenmediaengine-enterprise)" procedure.




:::warning

If the issue persists, first check the virtual machine's outbound network connectivity (Network Security Group (NSG) outbound rules, User-Defined Routes (UDRs), NAT Gateway, Azure Firewall, etc.) and confirm that the virtual machine can reach the license server over HTTPS (TCP 443).

If your network allows outbound traffic only to specific destinations, contact us through the [Support Request Process](support-request-process.md) to get the information required to allow access to the license server.

:::

