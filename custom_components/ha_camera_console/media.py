"""Prepare private media paths for explicitly requested camera operations."""

from datetime import datetime, timezone
from pathlib import Path
import re
from uuid import uuid4


def prepare_media_path(root: str, camera: str, operation: str) -> str:
    """Create a controlled per-camera directory and return a unique filename."""
    if not re.fullmatch(r"camera\.[a-z0-9_]+", camera):
        raise ValueError("Invalid camera")
    if operation not in ("snapshot", "recording"):
        raise ValueError("Invalid operation")
    base = Path(root).resolve(strict=True)
    directory = base / "camera_console" / camera.removeprefix("camera.") / (
        "snapshots" if operation == "snapshot" else "recordings"
    )
    # Reject symlinks in the managed path, even if they point inside the root.
    current = base
    for part in directory.relative_to(base).parts:
        current = current / part
        if current.is_symlink():
            raise ValueError("Symlink in media directory")
    directory.mkdir(parents=True, exist_ok=True)
    if not directory.resolve().is_relative_to(base):
        raise ValueError("Invalid media directory")
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    extension = "jpg" if operation == "snapshot" else "mp4"
    return str(directory / f"{timestamp}_{uuid4().hex}.{extension}")
