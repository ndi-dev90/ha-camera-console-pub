"""Constants for Camera Console."""

DOMAIN = "ha_camera_console"
FRONTEND_URL = "/ha_camera_console/ha-camera-console.js?v=2"
SIGNAL_UPDATED = f"{DOMAIN}_updated"
CAMERAS = "cameras"
CONTROL_DOMAINS = (
    "switch", "select", "number", "button", "text", "time", "date", "datetime",
    "light", "cover", "fan", "siren", "input_boolean", "input_select",
    "input_number", "input_button", "input_text", "input_datetime", "climate",
    "media_player", "lock", "valve", "remote", "notify", "sensor", "binary_sensor", "event",
)
