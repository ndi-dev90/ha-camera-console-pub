# Configuration

Open **Settings → Devices & services → Add integration → Camera Console**.
Select the existing HA cameras that the console may use. For each camera,
confirm the HA device that supplies its controls. Xiaomi Home may register
this separately from the camera. A unique name match is suggested when
available. Review the suggested settings and diagnostics, and add or remove
individual entities with the selector. Buttons and stream commands are
available for manual selection. Remove any unwanted controls.

Select the camera power switch explicitly. For a genuinely always-on camera
without a power switch, enable **Camera is always on**. ONVIF movement,
private snapshots and recording are separate opt-ins. Enable only operations
supported by the camera. The wizard never calls camera services.

Use the integration's **Reconfigure** action to change the camera selection
and mappings. Changes apply when the wizard finishes. Removing the integration
unregisters its frontend module and discards its configuration. Existing HA
camera integrations, entities and dashboard configurations remain unchanged.
Remove Camera Console cards from dashboards manually.

## Dashboard cards

Add **Camera Console** to an existing dashboard and choose a configured
camera. Add one card per camera. The editor lists only cameras selected in the
integration. The equivalent YAML is

```yaml
type: custom:ha-camera-console
camera: camera.example_entry
```

An optional `name` changes the card title. Keep all control mappings in the
integration wizard. Old cards with `controls`, `ptz`, `media` or
`assume_always_on` must be migrated by entering those settings in the
wizard and removing those keys from the card.

The thumbnail shows a still preview when power is confirmed. An explicitly
mapped power switch is available on the thumbnail. Opening the large card
never powers on the camera. Additional controls use HA's native entity rows.
The full image is preserved with black bars when aspect ratios differ.

Button and text actions require confirmation. Notification actions accept a
JSON array of parameters in the order defined by the device integration.
Consult the integration's action specification before sending them. Some
actions can erase an SD card, restart the device, or expose a stream to a
third party. Do not enable them unless needed. The console does not generate
or display stream credentials.

For an ONVIF camera with PTZ support, enable movement in the wizard. Pan and
tilt use bounded 500 ms pulses. Zoom uses a finite relative movement. Stop is
requested on release and on console closure. Hardware and network behavior
remain dependent on the camera and HA. See the [ONVIF action](https://www.home-assistant.io/actions/onvif.ptz/).

For cameras that expose directional HA buttons, enable **movement using paired
buttons** and select four distinct buttons. Do not enable ONVIF at the same
time. The wizard suggests matching Xiaomi Camera Native buttons when it can
identify the device unambiguously. Each request sends one step. Holding the
joystick repeats steps until release. A step already sent cannot be cancelled.
Button movement does not include zoom.

[Xiaomi Camera Native](https://github.com/Kosztyk/xiaomi_camera_native) lists
the Xiaomi 360 2K Pro as supporting four directions. Installing and configuring
that separate community integration requires reviewing its setup and Xiaomi
authentication. Camera Console does not perform those steps.

Snapshots and recording are disabled by default. When enabled, operations
use controlled paths in authenticated HA media storage. Review the
[privacy boundary](architecture/privacy.md) before enabling them.
