"""Read ONVIF movement capabilities without sending camera commands."""

from homeassistant.helpers import entity_registry as er


def supports_onvif_movement(hass, camera: str) -> bool:
    """Require an ONVIF entity with a continuous PTZ profile.

    HA does not expose this profile in camera state attributes. If its
    internal representation changes, hide movement until it can be verified.
    """
    entry = er.async_get(hass).async_get(camera)
    if entry is None or entry.platform != "onvif":
        return False
    component = hass.data.get("camera")
    entity = component.get_entity(camera) if component else None
    device = getattr(entity, "device", None)
    capabilities = getattr(device, "capabilities", None)
    profile = getattr(entity, "profile", None)
    ptz = getattr(profile, "ptz", None)
    return bool(getattr(capabilities, "ptz", False) and getattr(ptz, "continuous", False))
