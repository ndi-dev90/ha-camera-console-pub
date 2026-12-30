"""Configure and reconfigure Camera Console."""

import logging

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import entity_registry as er, selector

from .const import CAMERAS, CONTROL_DOMAINS, DOMAIN
from .dashboard import async_create_cameras_dashboard
from .movement import supports_onvif_movement
from .pairing import (
    PTZ_DIRECTIONS, default_controls, make_config, possible_controls,
    suggest_control_device, suggest_motion_switch, suggest_ptz_buttons, suggested_controls, suggest_select,
)


_LOGGER = logging.getLogger(__name__)


class CameraConsoleFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Configure one console for the existing HA cameras."""

    VERSION = 1

    def __init__(self) -> None:
        self.previous: dict = {}
        self.selected: list[str] = []
        self.result: dict = {}
        self.index = 0
        self.control_device = None

    async def async_step_user(self, user_input=None):
        """Start the initial setup."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        return await self.async_step_cameras(user_input)

    async def async_step_reconfigure(self, user_input=None):
        """Reopen the wizard with the saved selections."""
        self.previous = dict(self._get_reconfigure_entry().data[CAMERAS])
        return await self.async_step_cameras(user_input)

    async def async_step_cameras(self, user_input=None):
        """Select existing camera entities."""
        errors = {}
        if user_input is not None:
            cameras = list(dict.fromkeys(user_input[CAMERAS]))
            if any(
                not camera.startswith("camera.") or self.hass.states.get(camera) is None
                for camera in cameras
            ):
                errors["base"] = "invalid_camera"
            else:
                self.selected = cameras
                self.result = {}
                self.index = 0
                if not cameras:
                    return await self.async_step_dashboard()
                return await self.async_step_device()
        schema = vol.Schema({
            vol.Required(CAMERAS, default=(user_input or {}).get(
                CAMERAS, list(self.previous)
            )): selector.EntitySelector(
                selector.EntitySelectorConfig(domain="camera", multiple=True)
            ),
        })
        return self.async_show_form(step_id="cameras", data_schema=schema, errors=errors)

    async def async_step_device(self, user_input=None):
        """Confirm the HA device that supplies this camera's controls."""
        camera = self.selected[self.index]
        registry = er.async_get(self.hass)
        if user_input is not None:
            self.control_device = user_input.get("device")
            return await self.async_step_controls()
        previous = self.previous.get(camera, {}).get("controls", {})
        previous_entities = [*previous.get("entities", []), *(
            previous[key] for key in ("power", "motion", "motion_tracking", "night_mode", "resolution")
            if previous.get(key)
        )]
        devices = {
            entry.device_id for entity in previous_entities
            if (entry := registry.async_get(entity)) and entry.device_id
        }
        camera_entry = registry.async_get(camera)
        suggested = (
            next(iter(devices)) if len(devices) == 1
            else suggest_control_device(camera, self.hass.states, registry)
            or (camera_entry.device_id if camera_entry else None)
        )
        schema = vol.Schema({
            vol.Optional("device"): selector.DeviceSelector(selector.DeviceSelectorConfig()),
        })
        if suggested:
            schema = self.add_suggested_values_to_schema(schema, {"device": suggested})
        return self.async_show_form(
            step_id="device", data_schema=schema,
            description_placeholders={"camera": camera},
        )

    async def async_step_controls(self, user_input=None):
        """Review the controls for each selected camera."""
        camera = self.selected[self.index]
        errors = {}
        if user_input is not None:
            try:
                config = make_config(camera, user_input)
                if config.get("ptz", {}).get("adapter") == "onvif" and not supports_onvif_movement(self.hass, camera):
                    raise ValueError("unsupported_movement")
                entities = list(config["controls"]["entities"])
                for key in ("power", "night_mode", "resolution", "motion", "motion_tracking"):
                    if value := config["controls"].get(key):
                        entities.append(value)
                entities.extend(config.get("ptz", {}).get("buttons", {}).values())
                registry = er.async_get(self.hass)
                if any(
                    self.hass.states.get(entity) is None
                    and registry.async_get(entity) is None
                    for entity in entities
                ):
                    raise ValueError("invalid_control")
            except ValueError as err:
                errors["base"] = str(err)
            else:
                self.result[camera] = config
                self.index += 1
                if self.index == len(self.selected):
                    return await self.async_step_dashboard()
                return await self.async_step_device()

        old = self.previous.get(camera)
        registry = er.async_get(self.hass)
        controls = (old or {}).get("controls", {})
        ptz = (old or {}).get("ptz", {})
        buttons = ptz.get("buttons", {}) if old else suggest_ptz_buttons(
            camera, self.hass.states, registry
        )
        power_candidates = [
            entity for entity in suggested_controls(camera, registry)
            if entity.startswith("switch.") and entity.endswith("_camera_power")
        ]
        device_controls = suggested_controls(camera, registry, self.control_device)
        defaults = {
            "night_mode": controls.get("night_mode") or suggest_select(
                controls.get("entities", []) if old else device_controls,
                ("night_shot", "night_mode", "night_vision")),
            "resolution": controls.get("resolution") or suggest_select(
                controls.get("entities", []) if old else device_controls, ("resolution",)),
            "entities": (
                controls.get("entities", []) if old
                else default_controls(suggested_controls(camera, registry, self.control_device))
            ),
            "power": controls.get("power") if old else (
                power_candidates[0] if len(power_candidates) == 1 else None
            ),
            "motion": controls.get("motion") or suggest_motion_switch(
                controls.get("entities", []) if old else device_controls
            ),
            "motion_tracking": controls.get("motion_tracking") or suggest_motion_switch(
                controls.get("entities", []) if old else device_controls, tracking=True
            ),
            "always_on": bool((old or {}).get("assume_always_on")),
            "onvif_ptz": ptz.get("adapter") == "onvif",
            "button_ptz": ptz.get("adapter") == "buttons",
            "snapshot": bool((old or {}).get("media", {}).get("snapshot")),
            "recording": bool((old or {}).get("media", {}).get("recording")),
        }
        defaults.update(user_input or {})
        fields = {
            vol.Optional("entities", default=defaults["entities"]): selector.EntitySelector(
                selector.EntitySelectorConfig(domain=list(CONTROL_DOMAINS), multiple=True)
            ),
            vol.Optional("always_on", default=defaults["always_on"]): bool,
            vol.Optional("button_ptz", default=defaults["button_ptz"]): bool,
            vol.Optional("snapshot", default=defaults["snapshot"]): bool,
            vol.Optional("recording", default=defaults["recording"]): bool,
        }
        if supports_onvif_movement(self.hass, camera):
            fields[vol.Optional("onvif_ptz", default=defaults["onvif_ptz"])] = bool
        for key in ("night_mode", "resolution"):
            fields[vol.Optional(key)] = selector.EntitySelector(
                selector.EntitySelectorConfig(domain="select")
            )
        for key in ("power", "motion", "motion_tracking"):
            fields[vol.Optional(key)] = selector.EntitySelector(
                selector.EntitySelectorConfig(domain="switch")
            )
        for direction in PTZ_DIRECTIONS:
            fields[vol.Optional(f"ptz_{direction}")] = selector.EntitySelector(
                selector.EntitySelectorConfig(domain="button")
            )
            if direction in buttons:
                defaults[f"ptz_{direction}"] = buttons[direction]
        return self.async_show_form(
            step_id="controls",
            data_schema=self.add_suggested_values_to_schema(vol.Schema(fields), defaults),
            errors=errors,
            description_placeholders={
                "camera": camera,
                "suggestions": ", ".join(
                    possible_controls(camera, self.hass.states, registry)
                ) or "None",
            },
        )

    async def async_step_dashboard(self, user_input=None):
        """Offer a one-time, optional dashboard after camera pairing."""
        if not self.result:
            return self._finish()
        errors = {}
        if user_input is not None:
            if user_input.get("create_dashboard", False):
                try:
                    await async_create_cameras_dashboard(self.hass, self.result)
                except (HomeAssistantError, KeyError, ValueError, OSError):
                    _LOGGER.exception("Could not create the Cameras dashboard")
                    errors["base"] = "dashboard_failed"
            if not errors:
                return self._finish()
        schema = vol.Schema({vol.Optional("create_dashboard", default=False): bool})
        return self.async_show_form(step_id="dashboard", data_schema=schema, errors=errors)

    def _finish(self):
        """Save the complete selection atomically."""
        data = {CAMERAS: self.result}
        if self.source == config_entries.SOURCE_RECONFIGURE:
            return self.async_update_reload_and_abort(
                self._get_reconfigure_entry(), data=data
            )
        return self.async_create_entry(title="Camera Console", data=data)
