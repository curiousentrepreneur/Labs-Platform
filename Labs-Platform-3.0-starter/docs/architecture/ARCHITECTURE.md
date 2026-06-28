# Architecture

## Katmanlar

1. UI Layer
   - React + TypeScript
   - Archive Vault design system
   - Motion-ready component structure

2. Desktop Shell
   - Tauri
   - Native window, tray, updater

3. Core Engine
   - Rust
   - Clipboard watcher
   - Local database
   - Device pairing
   - File transfer

4. Protocol
   - Local-first
   - QR/PIN pairing
   - Encrypted channel
   - Future cloud relay support

5. Premium Layer
   - Feature flags
   - Account integration later
   - Subscription validation later
