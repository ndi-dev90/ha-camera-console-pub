"""Camera Console integration."""

from pathlib import Path

import voluptuous as vol

from homeassistant.components import frontend, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.core import HomeAssistant, callback
from homeassistant.config_entries import ConfigEntry
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send

from .const import CAMERAS, DOMAIN, FRONTEND_URL, SIGNAL_UPDATED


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


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Make the selected cameras available and load the card module."""
    hass.data[DOMAIN][CAMERAS] = dict(entry.data[CAMERAS])
    frontend.add_extra_js_url(hass, FRONTEND_URL)
    async_dispatcher_send(hass, SIGNAL_UPDATED)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Remove only our runtime state and frontend registration."""
    frontend.remove_extra_js_url(hass, FRONTEND_URL)
    hass.data[DOMAIN].pop(CAMERAS, None)
    async_dispatcher_send(hass, SIGNAL_UPDATED)
    return True
