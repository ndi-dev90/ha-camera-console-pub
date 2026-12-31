# Configuration

Open **Settings → Devices & services → Add integration → Camera Console**.
Select the existing HA cameras that the console may use. For each camera,
confirm the HA device that supplies its controls. Xiaomi Home may register
this separately from the camera. A unique name match is suggested when
available. Review the suggested settings and diagnostics, and add or remove
individual entities with the selector. Buttons and stream commands are
available for manual selection. Remove any unwanted controls.

Select the camera power switch explicitly. Pair the night mode and resolution
selectors when the camera exposes corresponding select entities. Their available
options come from Home Assistant. The console cannot change a resolution that
is not exposed by the camera integration. For a genuinely always-on camera
without a power switch, enable **Camera is always on**. ONVIF movement,
private snapshots and recording are separate opt-ins. Enable only operations
supported by the camera. The wizard never calls camera services.

When reconfiguring, a saved selector is retained as the suggestion. If it is
missing, the wizard suggests a unique matching selector from the confirmed
control device. Review the night mode and resolution fields before saving.

Optionally pair separate **Motion detection switch** and **Motion tracking
switch** entities. Tracking controls the camera's own automatic following
feature when exposed by its HA integration. The console displays the tracking
button only when a switch is paired. Its state follows Home Assistant.

Use the integration's **Reconfigure** action to change the camera selection
and mappings. Changes apply when the wizard finishes. Removing the integration
unregisters its frontend module and discards its configuration. Existing HA
camera integrations, entities and dashboard configurations remain unchanged.
Remove Camera Console cards from dashboards manually.

## Optional Frigate video source

If the Frigate integration is loaded and exposes camera entities, the
**Pair camera controls** step also offers **Video source** for each camera.
Choose the original camera or a specific Frigate entity. The list includes
entity IDs and integration titles so cameras from different instances can be
distinguished. No association is selected automatically. Installing the Frigate
app alone is insufficient; its HA integration must expose the camera.

The original camera remains the identity used for power, PTZ, settings,
snapshots and recordings. The selected source supplies the thumbnail and live
player. Two-way talk is disabled for a separate video source. Power must still
be confirmed by the original switch or the explicit always-on setting. A
missing source is shown as unavailable; use Retry in the player or reconfigure
the video source to return to the original camera. The console never powers a
camera on to start playback. Existing configurations continue using the
original camera until changed. A saved source is retained during reconfiguration
even when Frigate is temporarily unavailable.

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

Visible thumbnails refresh through the authenticated HA camera snapshot endpoint.
When a snapshot or stream is unavailable, the console uses the same CCTV icon
as the powered-off state. The status text distinguishes these conditions.

Button and text actions require confirmation. Notification actions accept a
JSON array of parameters in the order defined by the device integration.
Consult the integration's action specification before sending them. Some
actions can erase an SD card, restart the device, or expose a stream to a
third party. Do not enable them unless needed. The console does not generate
or display stream credentials.

The joystick appears in the lower-left corner only when movement is configured
and available. ONVIF movement requires a camera profile with continuous PTZ
support. If HA cannot verify that profile, the joystick remains hidden.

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

## Stream audio and media

The speaker button controls local playback when Home Assistant reports an audio
track. The microphone button appears only when the active WebRTC stream and
camera support two-way audio. Hold the microphone button to talk and release it
to stop. Keyboard users can hold Space or Enter. Browser permission is required.
Releasing during connection, leaving the window, hiding controls or closing the
console cancels transmission. Hardware and browser support may vary.

Home Assistant must report `two_way_audio` for the camera entity and play its
stream over WebRTC. On HA versions with the preview feature, enable **Two-way
audio** under **Settings → System → Labs**. A camera's built-in speaker or an
audio track in an RTSP stream alone does not establish a return audio path.
Check the camera integration's support and the native HA camera dialog if the
button is missing. See the [HA camera guide](https://www.home-assistant.io/integrations/camera/#two-way-audio).

During a recording, the console shows a red REC indicator and disables camera
controls. Closing the console leaves the timed HA recording running. The
`camera.record` action has no stop operation and ends at the selected duration.

Snapshots and recordings are saved under the configured HA local media root in
`camera_console/<camera>/snapshots/` and `camera_console/<camera>/recordings/`.
The integration creates these folders on the first authorized save. Existing
files in the media root are left in place.

## Optional Cameras dashboard

After pairing, the wizard offers to create a new **Cameras** dashboard.
It groups the selected camera cards by their HA area, using the device area
when the camera has no assigned area. Unassigned cameras appear under Other
cameras. Existing dashboards are preserved, and a unique URL is chosen if the
suggested URL is already in use.

The generated dashboard belongs to the user. Reconfiguring or removing Camera
Console leaves it unchanged. Edit its cards in the dashboard editor when the
camera selection or areas change. Creating a dashboard again makes a new one.
