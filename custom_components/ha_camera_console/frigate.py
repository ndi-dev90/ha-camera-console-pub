"""Discover camera entities belonging to loaded Frigate entries."""

from homeassistant.config_entries import ConfigEntryState
from homeassistant.helpers import entity_registry as er


def frigate_cameras(hass) -> dict[str, str]:
    """Return selectable IDs and labels without assuming camera names."""
    entries = {
        entry.entry_id: entry.title
        for entry in hass.config_entries.async_entries("frigate")
        if entry.state is ConfigEntryState.LOADED
    }
    registry = er.async_get(hass)
    return {
        entry.entity_id: f"{entry.name or entry.original_name or entry.entity_id} "
                         f"({entry.entity_id}) · {entries[entry.config_entry_id]}"
        for entry in registry.entities.values()
        if entry.entity_id.startswith("camera.") and entry.platform == "frigate"
        and entry.config_entry_id in entries and not entry.disabled_by
    }
