"""Pure helpers for camera pairing."""

import re

from .const import CONTROL_DOMAINS

PTZ_DIRECTIONS = ("left", "right", "up", "down")


def is_control(entity: str) -> bool:
    """Accept only supported control entity IDs."""
    return (
        isinstance(entity, str)
        and bool(re.fullmatch(r"[a-z_]+\.[a-z0-9_]+", entity))
        and entity.split(".", 1)[0] in CONTROL_DOMAINS
    )


def suggested_controls(camera: str, registry, device_id=None) -> list[str]:
    """Suggest enabled controls from the explicitly selected device."""
    camera_entry = registry.async_get(camera)
    device_id = device_id or (camera_entry.device_id if camera_entry else None)
    if not device_id:
        return []
    return sorted(
        entry.entity_id
        for entry in registry.entities.values()
        if entry.device_id == device_id
        and not entry.disabled_by
        and is_control(entry.entity_id)
    )


def suggest_control_device(camera: str, states, registry) -> str | None:
    """Suggest a unique Xiaomi Home device whose entity names match the camera."""
    state = states.get(camera)
    if not state:
        return None

    def tokens(name):
        return [
            word for word in re.findall(r"[^\W_]+", name.lower())
            if word not in {"mi", "xiaomi", "camera"}
        ]

    prefix = tokens(state.name)
    if not prefix:
        return None
    candidates = set()
    for entry in registry.entities.values():
        if getattr(entry, "platform", None) != "xiaomi_home" or not entry.device_id:
            continue
        control = states.get(entry.entity_id)
        if control and tokens(control.name)[:len(prefix)] == prefix:
            candidates.add(entry.device_id)
    return next(iter(candidates)) if len(candidates) == 1 else None


def suggest_select(entities: list[str], terms: tuple[str, ...]) -> str | None:
    """Suggest only a unique matching select from the chosen device."""
    matches = [entity for entity in entities if entity.startswith("select.")
               and any(term in entity for term in terms)]
    return matches[0] if len(matches) == 1 else None


def suggest_named_select(controls: dict, device_controls: list[str], key: str,
                         terms: tuple[str, ...]) -> str | None:
    """Keep saved bindings and offer a unique device match for missing ones."""
    if controls.get(key):
        return controls[key]
    saved = controls.get("entities", [])
    matches = [entity for entity in saved if entity.startswith("select.")
               and any(term in entity for term in terms)]
    if matches:
        return matches[0] if len(matches) == 1 else None
    return suggest_select(device_controls, terms)


def suggest_motion_switch(entities: list[str], tracking: bool = False) -> str | None:
    """Suggest only an unambiguous motion switch from the selected device."""
    matches = [
        entity for entity in entities
        if entity.startswith("switch.") and "motion" in entity
        and ("tracking" in entity) == tracking
        and (tracking or "detection" in entity or entity.endswith("_motion"))
    ]
    return matches[0] if len(matches) == 1 else None


def default_controls(entities: list[str]) -> list[str]:
    """Leave commands and stream endpoints for explicit selection."""
    return [
        entity for entity in entities
        if entity.split(".", 1)[0] not in {"button", "input_button", "notify"}
        and not (
            entity.startswith("text.")
            and any(word in entity for word in ("stream", "voice", "delete_", "download_", "upload_"))
        )
    ]


def suggest_ptz_buttons(camera: str, states, registry) -> dict[str, str]:
    """Suggest native Xiaomi step buttons only for an unambiguous device."""
    state = states.get(camera)
    if not state:
        return {}

    def words(name):
        return [word for word in re.findall(r"[^\W_]+", name.lower())
                if word not in {"mi", "xiaomi", "camera"}]

    prefix = words(state.name)
    if not prefix:
        return {}
    candidates = {}
    for entry in registry.entities.values():
        if (entry.platform != "xiaomi_camera_native" or entry.disabled_by
                or not entry.device_id or not entry.entity_id.startswith("button.")):
            continue
        control = states.get(entry.entity_id)
        if not control or words(control.name)[:len(prefix)] != prefix:
            continue
        for direction in PTZ_DIRECTIONS:
            if entry.unique_id.endswith(f"_ptz_{direction}"):
                candidates.setdefault(entry.device_id, {}).setdefault(direction, []).append(entry.entity_id)
    if len(candidates) != 1:
        return {}
    directions = next(iter(candidates.values()))
    return {direction: ids[0] for direction, ids in directions.items() if len(ids) == 1}


def possible_controls(camera: str, states, registry) -> list[str]:
    """Find unselected name matches for review across devices."""
    def words(value: str) -> set[str]:
        return {
            word for word in re.findall(r"[^\W_]+", value.lower())
            if len(word) >= 4 and word not in {"camera", "switch", "control", "sensor"}
        }

    def label(entity: str) -> str:
        state = states.get(entity)
        return state.name if state else entity

    camera_words = words(label(camera))
    selected = set(suggested_controls(camera, registry))
    return sorted(
        entry.entity_id for entry in registry.entities.values()
        if not entry.disabled_by
        and is_control(entry.entity_id)
        and entry.entity_id not in selected
        and camera_words.intersection(words(label(entry.entity_id)))
    )[:12]


def make_config(camera: str, values: dict) -> dict:
    """Build the explicit configuration for one camera."""
    entities = list(dict.fromkeys(values.get("entities", [])))
    if any(not is_control(entity) for entity in entities):
        raise ValueError("invalid_control")
    power = values.get("power")
    if power and (not is_control(power) or not power.startswith("switch.")):
        raise ValueError("invalid_power")
    named = {}
    for key in ("night_mode", "resolution"):
        value = values.get(key)
        if value:
            if not isinstance(value, str) or not re.fullmatch(r"select\.[a-z0-9_]+", value):
                raise ValueError("invalid_control")
            named[key] = value
    if len(set(named.values())) != len(named):
        raise ValueError("invalid_control")
    controls = {"entities": [entity for entity in entities if entity != power and entity not in named.values()], **named}
    if power:
        controls["power"] = power
    for key in ("motion", "motion_tracking"):
        value = values.get(key)
        if value:
            if not isinstance(value, str) or not re.fullmatch(r"switch\.[a-z0-9_]+", value):
                raise ValueError("invalid_control")
            if value == power or value in (controls.get("motion"), controls.get("motion_tracking")):
                raise ValueError("duplicate_switch")
            controls[key] = value
            controls["entities"] = [entity for entity in controls["entities"] if entity != value]
    result = {
        "camera": camera,
        "controls": controls,
        "assume_always_on": bool(values.get("always_on") and not power),
    }
    if values.get("onvif_ptz") and values.get("button_ptz"):
        raise ValueError("invalid_ptz")
    if values.get("button_ptz"):
        buttons = {direction: values.get(f"ptz_{direction}") for direction in PTZ_DIRECTIONS}
        if (
            any(not isinstance(value, str) or not re.fullmatch(r"button\.[a-z0-9_]+", value)
                for value in buttons.values())
            or len(set(buttons.values())) != 4
        ):
            raise ValueError("invalid_ptz")
        result["ptz"] = {"adapter": "buttons", "buttons": buttons}
        controls["entities"] = [entity for entity in controls["entities"] if entity not in buttons.values()]
    elif values.get("onvif_ptz"):
        result["ptz"] = {"adapter": "onvif"}
    media = {key: True for key in ("snapshot", "recording") if values.get(key)}
    if media:
        result["media"] = media
    return result
