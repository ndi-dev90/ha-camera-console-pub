# Privacy and security boundary

Use the authenticated Home Assistant session and respect its permissions. Do not persist tokens, raw stream credentials or private camera media in the repository or logs. Opening a card or console must never turn on a powered off camera. Only an explicit power action may do so.

Restrict service calls to supported operations and validated configured targets. Media operations must use controlled paths in authenticated HA media storage, never the public www directory. Confirm HA's actual media permission behavior before claiming per-camera isolation. No telemetry or automatic uploads are planned.

Use sanitized fixtures. Production HA access is read-only for discovery unless the user explicitly authorizes a specific test. Do not restart production HA or trigger alarms, notifications or cameras during development.

Media files are stored under the configured local media root in
`camera_console/<camera>/snapshots` or `recordings`. The backend validates the
configured camera and user control permission before preparing a path. Media
folders follow HA's shared media permissions and do not provide per-camera
access isolation. Microphone audio is sent only after explicit user action on
a supported WebRTC stream.
