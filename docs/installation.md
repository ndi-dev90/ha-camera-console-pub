# Installation

## HACS custom integration

In HACS, open **Custom repositories**, add this repository URL and select
**Integration**. Install Camera Console. Follow HACS's restart instructions
when you have scheduled and authorized a restart of your HA instance.
Then add **Camera Console** under **Settings → Devices & services** and
complete the [configuration wizard](configuration.md).

The integration serves and registers its frontend module when its config
entry loads. Reload the browser after installation or an update. Add cards
to your existing dashboards through the card picker.

## Manual installation

Build with `bun install --frozen-lockfile` and `bun run build`. Copy the
entire `custom_components/ha_camera_console` directory into your HA
configuration's `custom_components` directory. Schedule the HA restart needed
to load a newly installed custom integration, then add it from Devices &
services. Do not copy credentials or camera media into the integration folder.

## Migrating from the dashboard plugin

Back up the existing card configurations. Remove the old Camera Console
JavaScript resource from Dashboard resources to avoid loading two versions
of the custom element. Install the integration, configure each camera and
its controls in the wizard, and remove the old control settings from each
card. Reload the browser. The integration leaves existing HA cameras and
other dashboard cards untouched.

## Removing

Remove the Camera Console config entry in Devices & services. Remove its
cards from dashboards manually. If uninstalling the files with HACS, follow
its instructions for completing removal. Original camera integrations and
their settings remain in HA.
