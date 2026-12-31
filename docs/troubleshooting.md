# Troubleshooting

- **Card not found:** check that the Camera Console integration is loaded and its `www/ha-camera-console.js` file is present. Reload the browser after installation.
- **Camera is not selected:** use the integration's Reconfigure action to add the camera.
- **Camera is powered off:** check the configured power switch and camera state in HA. The console never turns it on automatically.
- **Configure power switch:** use the integration wizard to map a reliable switch or select Camera is always on for a genuinely always-on camera.
- **No stream:** check that the camera works in HA's own picture entity card, and that its integration supports streaming. Some integrations only provide still images. Reload the player with the stream action.
- **Frigate source unavailable:** check the Frigate integration state and the selected camera in HA. Inspect Frigate's ffmpeg and RTSP logs for source errors. A running app or MQTT connection does not establish that video frames are arriving. Retry playback or reconfigure the camera to use its original source. Check the original power switch separately.
- **Control unavailable:** check the entity state and permissions, then review the mapping in the integration wizard.
- **Action failed:** check HA permissions and integration logs without sharing tokens or private media.
- **Controls disappeared:** tap or click the image to show them again. They hide after eight seconds of inactivity.
