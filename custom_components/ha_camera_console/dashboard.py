"""Create an optional, user-owned Home Assistant dashboard."""

from collections import defaultdict
import inspect

from homeassistant.components import frontend, websocket_api
from homeassistant.exceptions import HomeAssistantError
from homeassistant.components.lovelace import LOVELACE_DATA
from homeassistant.components.lovelace.dashboard import DashboardsCollection
from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er


def dashboard_config(hass, cameras) -> dict:
    """Group the selected cameras by their HA area, including device areas."""
    entities = er.async_get(hass)
    devices = dr.async_get(hass)
    areas = ar.async_get(hass)
    groups = defaultdict(list)
    for camera in cameras:
        entry = entities.async_get(camera)
        device = devices.async_get(entry.device_id) if entry and entry.device_id else None
        area_id = (entry.area_id if entry else None) or (device.area_id if device else None)
        area = areas.async_get_area(area_id) if area_id else None
        groups[area.name if area else "Other cameras"].append(camera)
    sections = []
    for area, members in sorted(groups.items()):
        sections.append({
            "type": "grid",
            "cards": [{"type": "heading", "heading": area}] + [
                {"type": "custom:ha-camera-console", "camera": camera}
                for camera in sorted(members)
            ],
        })
    return {"title": "Cameras", "views": [{
        "title": "Cameras", "path": "cameras", "type": "sections", "sections": sections,
    }]}


def dashboard_collection(hass) -> DashboardsCollection:
    """Find the active HA collection so its existing listeners register the panel.

    HA does not expose a public dashboard creation helper. The registered create
    command is bound to the collection used by Lovelace itself. Fail closed if
    that registration changes in a future HA version.
    """
    command = hass.data.get(websocket_api.DOMAIN, {}).get("lovelace/dashboards/create")
    handler = inspect.unwrap(command[0]) if command else None
    owner = getattr(handler, "__self__", None)
    collection = getattr(owner, "storage_collection", None)
    if not isinstance(collection, DashboardsCollection):
        raise ValueError("Dashboard creation is unavailable")
    return collection


async def async_create_cameras_dashboard(hass, cameras) -> str:
    """Create a fresh dashboard, never overwrite an existing panel."""
    if not cameras or LOVELACE_DATA not in hass.data:
        raise ValueError("No cameras or Lovelace unavailable")
    collection = dashboard_collection(hass)
    config = dashboard_config(hass, cameras)
    base = "camera-console"
    url = base
    suffix = 2
    while frontend.async_panel_exists(hass, url):
        url = f"{base}-{suffix}"
        suffix += 1
    item = await collection.async_create_item({
        "url_path": url, "title": "Cameras", "icon": "mdi:cctv",
        "show_in_sidebar": True, "require_admin": False,
    })
    try:
        store = hass.data[LOVELACE_DATA].dashboards[url]
        await store.async_save(config)
    except (HomeAssistantError, KeyError, OSError, ValueError):
        # Only remove the dashboard created by this request on a failed save.
        await collection.async_delete_item(item["id"])
        raise
    return url
