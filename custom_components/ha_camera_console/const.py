"""Constants for Camera Console."""

DOMAIN = "ha_camera_console"
FRONTEND_PATH = "/ha_camera_console/ha-camera-console.js"
FRONTEND_URL_KEY = "frontend_url"
SIGNAL_UPDATED = f"{DOMAIN}_updated"
CAMERAS = "cameras"
CONTROL_DOMAINS = (
    "switch", "select", "number", "button", "text", "time", "date", "datetime",
    "light", "cover", "fan", "siren", "input_boolean", "input_select",
    "input_number", "input_button", "input_text", "input_datetime", "climate",
    "media_player", "lock", "valve", "remote", "notify", "sensor", "binary_sensor", "event",
)
