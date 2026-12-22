---
title: Automatic Log Cleanup
description: "Manage automatic log cleanup, retention periods, and storage limits for OvenMediaEngine Enterprise on Azure."
sidebar_position: 35
---

OvenMediaEngine Enterprise on Azure generates log files during operation. Over time, these files can consume significant disk space. The **Automatic Log Cleanup** feature manages accumulated logs according to configurable retention and storage policies.


## Default Log Cleanup Policy

The default policy for OvenMediaEngine Enterprise on Azure is as follows:

- **Retention (Days):** Automatically removes logs older than 90 days.
- **Minimum Retention (Days):** Protects logs from the most recent 1 day.
- **Size Limit (MB):** When the total size of logs for each log type exceeds 1 GB (1024 MB), the oldest files are removed first, subject to the minimum retention policy.
- **Run Schedule:** Enabled by default, with cleanup scheduled daily at 03:00 (UTC).

This policy applies to the following logs:

<table><thead><tr><th width="164.7777099609375">Log Type</th><th width="221.6666259765625">Directory</th><th width="199.9998779296875">File Pattern</th><th>Description</th></tr></thead><tbody><tr><td>OvenMediaEngine</td><td>/var/log/ovenmediaengine</td><td>`ovenmediaengine.log.*`</td><td>Rotated Core Engine Logs</td></tr><tr><td>Web Console</td><td>/var/log/ovenmediaengine/ovenstudio</td><td>`oven-studio_*.log`</td><td>Web Console Service Logs</td></tr><tr><td>OvenMediaEngine Delivery</td><td>/var/log/ovenmediaengine/ovenmediaengine-delivery</td><td>`delivery-daemon.log.*`</td><td>Recording Delivery System Logs</td></tr><tr><td>OvenMediaEngine Monitoring</td><td>/var/log/ovenmediaengine</td><td>`events.log.*`</td><td>Monitoring Event Logs</td></tr><tr><td>OvenMediaEngine Prometheus</td><td>/var/log/ovenmediaengine/prometheus</td><td>`prometheus.log.*`</td><td>Bundled Prometheus Logs</td></tr></tbody></table>

:::note

The size limit may be exceeded if the logs protected by the minimum retention policy exceed the configured limit.

:::

## Changing the Log Cleanup Policy

Follow the steps below to customize log retention periods or storage limits.


### Edit the Log Cleanup Script

![](../../../images/getting-started-on-azure-vm-ssh.png)

1. Connect to your virtual machine via SSH using its public IP address, administrator username, and the SSH private key associated with the virtual machine. For SSH key authentication, use the following command, replacing the placeholders with your own values:

```bash
ssh -i "<Private Key Path>" "<Username>@<Public IP Address>"
```

For more information, refer to the [official Azure Linux VM connection guide](https://learn.microsoft.com/en-us/azure/virtual-machines/linux-vm-connect). After connecting to your virtual machine, open the cleanup script:

```bash
sudo vi /opt/omee-log-cleanup.sh
```

:::tip

On Linux or macOS, you may need to restrict the permissions of your SSH private key before connecting:

```bash
chmod 400 "<Private Key Path>"
```

:::


### Update the Policy using Variables

2. The following variables at the beginning of the script define the default policy:

```bash
# Configuration (Adjust according to your environment)
RETENTION_DAYS=90
MIN_RETENTION_DAYS=1
MAX_TOTAL_SIZE_MB=1024
```

<table><thead><tr><th width="176.2222900390625">Value</th><th width="159.5555419921875" align="center">Input Range</th><th>Description</th></tr></thead><tbody><tr><td>`RETENTION_DAYS`</td><td align="center"><p>0&#126;</p><ul><li>*Default: 90*</li></ul></td><td>Sets the maximum retention period (days) for stored logs.</td></tr><tr><td>`MIN_RETENTION_DAYS`</td><td align="center"><p>0&#126;</p><ul><li>*Default: 1*</li></ul></td><td><p>Sets the minimum retention period (days) for stored logs.</p><ul><li>This is a safety guard to prevent files within this period from being deleted, even when the size limit is exceeded.</li></ul></td></tr><tr><td>`MAX_TOTAL_SIZE_MB`</td><td align="center"><p>0&#126;</p><ul><li>*Default: 1024*</li></ul></td><td>Sets the storage size limit (MB) for retained logs, subject to the minimum retention policy.</td></tr></tbody></table>

:::note

We recommend setting `MIN_RETENTION_DAYS` to a value less than or equal to `RETENTION_DAYS`.

:::

3. Changes to these variables affect the `cleanup_logs` entries that reference them.

```bash
# 1. OvenMediaEngine Core Logs
cleanup_logs "/var/log/ovenmediaengine" "ovenmediaengine.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 2. OvenStudio Logs
cleanup_logs "/var/log/ovenmediaengine/ovenstudio" "oven-studio_*.log" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 3. Delivery Daemon Logs
cleanup_logs "/var/log/ovenmediaengine/ovenmediaengine-delivery" "delivery-daemon.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 4. Events Logs
cleanup_logs "/var/log/ovenmediaengine" "events.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 5. Prometheus Logs
cleanup_logs "/var/log/ovenmediaengine/prometheus" "prometheus.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB
```


### Customize Policy per Log Type (Optional)

If you want different policies for different log files, edit the `cleanup_logs` calls near the bottom of the script.

```bash
# 1. OvenMediaEngine Core Logs
cleanup_logs "/var/log/ovenmediaengine" "ovenmediaengine.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 2. OvenStudio Logs
cleanup_logs "/var/log/ovenmediaengine/ovenstudio" "oven-studio_*.log" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 3. Delivery Daemon Logs
cleanup_logs "/var/log/ovenmediaengine/ovenmediaengine-delivery" "delivery-daemon.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 4. Events Logs
cleanup_logs "/var/log/ovenmediaengine" "events.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB

# 5. Prometheus Logs
cleanup_logs "/var/log/ovenmediaengine/prometheus" "prometheus.log.*" $RETENTION_DAYS $MIN_RETENTION_DAYS $MAX_TOTAL_SIZE_MB
```

#### Syntax

```bash
cleanup_logs "<log_directory>" "<file_pattern>" retention_days min_retention_days max_total_size_mb
```

#### Example

**Main Log** (`ovenmediaengine.log.*`): This example sets a maximum retention period of 180 days, a minimum retention period of 7 days, and a storage size limit of 5 GB (5120 MB).

```bash
cleanup_logs "/var/log/ovenmediaengine" "ovenmediaengine.log.*" 180 7 5120
```

**Event Log** (`events.log.*`): This example sets a maximum retention period of 30 days, a minimum retention period of 1 day, and a storage size limit of 500 MB.

```bash
cleanup_logs "/var/log/ovenmediaengine" "events.log.*" 30 1 500
```


### Save the Log Cleanup Script

4. After editing the script, save the file. The updated policy will take effect the next time the scheduled cleanup runs. There is no need to restart the virtual machine or the OvenMediaEngine service, or re-register the crontab.
    - If you are using `vi`, press `Esc`, type `:wq`, and press `Enter` to save the file and exit. 