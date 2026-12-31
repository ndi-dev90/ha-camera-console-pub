"""Camera Console integration."""

from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback
from homeassistant.config_entries import ConfigEntry
from homeassistant.loader import async_get_integration
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send

from .const import CAMERAS, DOMAIN, FRONTEND_PATH, FRONTEND_URL_KEY, SIGNAL_UPDATED
from .media import prepare_media_path
from .movement import supports_onvif_movement


async def async_setup(hass: HomeAssistant, config: dict) -> bool:
    """Register the read-only API and frontend file."""
    hass.data.setdefault(DOMAIN, {})
    await hass.http.async_register_static_paths(
        [StaticPathConfig(
            "/ha_camera_console/ha-camera-console.js",
            str(Path(__file__).parent / "www" / "ha-camera-console.js"),
            False,
        )]
    )
    websocket_api.async_register_command(hass, websocket_config)
    websocket_api.async_register_command(hass, websocket_subscribe)
    websocket_api.async_register_command(hass, websocket_prepare_media)
    return True


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/config"})
@callback
def websocket_config(hass, connection, msg):
    """Return configured cameras visible to the requesting user."""
    cameras = hass.data.get(DOMAIN, {}).get("cameras", {})
    permissions = connection.user.permissions
    result = {}
    for camera, config in cameras.items():
        if not permissions.check_entity(camera, "read"):
            continue
        if config.get("video_source") and not permissions.check_entity(config["video_source"], "read"):
            continue
        controls = config.get("controls", {})
        visible_controls = {
            key: value for key, value in controls.items()
            if key != "entities" and permissions.check_entity(value, "read")
        }
        visible_controls["entities"] = [
            entity for entity in controls.get("entities", [])
            if permissions.check_entity(entity, "read")
        ]
        visible_config = {**config, "controls": visible_controls}
        ptz = config.get("ptz", {})
        if ptz.get("adapter") == "onvif" and not supports_onvif_movement(hass, camera):
            visible_config.pop("ptz", None)
        if ptz.get("adapter") == "buttons" and any(
            not permissions.check_entity(entity, "read")
            for entity in ptz.get("buttons", {}).values()
        ):
            visible_config.pop("ptz", None)
        result[camera] = visible_config
    connection.send_result(msg["id"], result)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def websocket_subscribe(hass, connection, msg):
    """Notify the card when configuration changes."""
    @callback
    def updated():
        connection.send_event(msg["id"], {})

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_UPDATED, updated
    )
    connection.send_result(msg["id"])


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/prepare_media",
    vol.Required("camera"): str,
    vol.Required("operation"): vol.In(("snapshot", "recording")),
})
@websocket_api.async_response
async def websocket_prepare_media(hass, connection, msg):
    """Prepare a path only for an enabled, authorized camera operation."""
    camera, operation = msg["camera"], msg["operation"]
    config = hass.data.get(DOMAIN, {}).get(CAMERAS, {}).get(camera, {})
    if (not config.get("media", {}).get(operation)
            or not connection.user.permissions.check_entity(camera, "control")):
        connection.send_error(msg["id"], "unauthorized", "Media operation is not permitted")
        return
    roots = hass.config.media_dirs
    root = roots.get("local") or (next(iter(roots.values())) if len(roots) == 1 else None)
    if not root:
        connection.send_error(msg["id"], "media_unavailable", "Local media is not configured")
        return
    try:
        filename = await hass.async_add_executor_job(prepare_media_path, root, camera, operation)
        if not hass.config.is_allowed_path(filename):
            raise ValueError("Media path is not allowed")
    except (OSError, ValueError):
        connection.send_error(msg["id"], "media_unavailable", "Cannot prepare private media directory")
        return
    connection.send_result(msg["id"], {"filename": filename})


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Make the selected cameras available and load the card module."""
    integration = await async_get_integration(hass, DOMAIN)
    version = integration.manifest["version"]
    url = f"{FRONTEND_PATH}?v={version}"
    hass.data[DOMAIN][CAMERAS] = dict(entry.data[CAMERAS])
    hass.data[DOMAIN][FRONTEND_URL_KEY] = url
    frontend.add_extra_js_url(hass, url)
    async_dispatcher_send(hass, SIGNAL_UPDATED)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove only our runtime state and frontend registration."""
    url = hass.data[DOMAIN].pop(FRONTEND_URL_KEY, None)
    if url is not None:
        frontend.remove_extra_js_url(hass, url)
    hass.data[DOMAIN].pop(CAMERAS, None)
    async_dispatcher_send(hass, SIGNAL_UPDATED)
    return True
