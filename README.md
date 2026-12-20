# Discord Voice Master

Temporary voice channels for Discord. Members join a **gate channel**, get a private voice channel they own, and control it from a **button panel**, **slash commands** or **user context menus**. Channels are deleted as soon as they are empty.

Built with TypeScript, [discord.js](https://discord.js.org) and [Bun](https://bun.sh). All data lives in a single SQLite file.

## Features

- Gate channel that creates one voice channel per member
- Button panel grouped in **Access**, **Members** and **Channel**: lock, hide, claim, allow, blacklist, disconnect, rename, user limit, activities and info
- The same actions as slash commands (`/voice`) and user context menus
- French and English, chosen per member
- Only the `Guilds` and `GuildVoiceStates` intents, no privileged intent needed
- Per-user cooldowns, bounded caches and automatic cleanup when the bot leaves a server
- Small local HTTP API for health and stats
- Open source, see [License and credits](#license-and-credits)

## Preview

**Control panel**

<p align="center">
  <img src="assets/preview/panel.png" alt="Voice Interface control panel" width="560">
</p>

**Member context menu** (right click a member, then **Apps**)

<p align="center">
  <img src="assets/preview/context-menu.png" alt="Context menu with Blacklist, Disconnect and Unblacklist" width="560">
</p>

## Commands

| Command | Description |
| --- | --- |
| `/setup [language]` | Creates the category, the gate channel and the interface channel (requires Manage Server) |
| `/language` | Choose your language, French or English |
| `/credits` | Shows who made the bot, with links to the developer and the source code |
| `/voice lock` / `unlock` | Lock or unlock your channel |
| `/voice ghost` / `reveal` | Hide or show your channel |
| `/voice claim` | Take ownership when the owner has left |
| `/voice permit` / `unpermit <member>` | Allow a member in, or remove their access |
| `/voice blacklist` / `unblacklist <member>` | Block a member, or remove the block |
| `/voice disconnect <member>` | Disconnect a member from your channel |
| `/voice rename <name>` | Rename your channel |
| `/voice limit <value>` | Set the user limit (`0` = unlimited) |
| `/voice increase` / `decrease` | Raise or lower the user limit |
| `/voice activity` | Start an activity |
| `/voice info` | Show information about your channel |

Right click a member and open **Apps** for the context menus: **Disconnect**, **Blacklist** and **Unblacklist**.

`/voice` commands must be used in the text chat of your own voice channel.

## Requirements

- [Bun](https://bun.sh) 1.2 or newer
- A Discord application with a bot token ([Developer Portal](https://discord.com/developers/applications))

## Installation

```sh
git clone https://github.com/1337Europol/Discord-Voice-Master.git
cd Discord-Voice-Master
bun install
```

Create your environment file:

```sh
# macOS / Linux
cp .env.example .env

# Windows (PowerShell)
copy .env.example .env
```

Open `.env` and fill in `DISCORD_TOKEN`. Then start the bot:

```sh
bun start
```

For development with automatic reload:

```sh
bun run dev
```

### Inviting the bot

Invite the bot with the `bot` and `applications.commands` scopes and these permissions:

Manage Channels, Manage Roles, Move Members, View Channels, Connect, Speak, Video, Send Messages, Read Message History, Create Invite, Use External Emojis.

Then run `/setup` in your server.

## Configuration

| Variable | Description | Default |
| --- | --- | --- |
| `DISCORD_TOKEN` | Bot token | required |
| `API_PORT` | Port of the local HTTP API | `3000` |
| `API_TOKEN` | Bearer token required by the API when set | none |
| `DATABASE_PATH` | Location of the SQLite file | `data/europol.db` |
| `BANNER_URL` | Public URL of the banner image, see [Banner](#banner) | none |

Presence, channel names, limits and activities are in `src/config`.

Never commit your `.env` file. It is already listed in `.gitignore`.

## Emojis

The icons of the panel are the PNG files of `assets/emojis`. At startup the bot creates the missing ones as application emojis, so nothing has to be uploaded by hand. To change an icon, replace the PNG, delete the matching `europol_` emoji in the Developer Portal and restart the bot. If the emojis cannot be created, buttons simply show their text.

## Banner

Every message starts with the banner stored in `assets/banniere.gif`. By default the file is uploaded with each message. To avoid that upload, host the image somewhere public and set `BANNER_URL`, for example the raw GitHub link of the file in your repository. Discord CDN links expire, so they are not suitable.

## HTTP API

The API listens on `127.0.0.1` only. When `API_TOKEN` is set, send it as `Authorization: Bearer <token>`.

- `GET /api/health` returns the gateway status and ping
- `GET /api/stats` returns the number of servers and active channels

## Scripts

| Script | Description |
| --- | --- |
| `bun start` | Start the bot |
| `bun run dev` | Start the bot with automatic reload |
| `bun run typecheck` | Check the TypeScript types |

## Project layout

```
assets/
    banniere.gif        banner shown in every message
    emojis/             icons created as application emojis
src/
    index.ts            entry point
    core/               boot sequence, process guards, graceful shutdown
    client/             discord.js client: cache limits, sweepers, rest, presence
    server/             local HTTP API
    config/             settings, environment, custom ids, credits
    types/              shared types
    i18n/               translations (en.json, fr.json)
    database/           migrations and repositories
    commands/           slash and context menu definitions
    events/             discord.js event handlers
    interactions/       command, button, menu and modal handlers
    messages/           embeds, buttons, menus and modals
    services/           rooms, setup, permissions, emojis and actions
    utils/              logger and cooldown
```

### Adding a command

1. Define it in `src/commands/slash/`
2. Add it to the `commandPayloads` list in `src/commands/index.ts`
3. Handle it in `runSlash` in `src/interactions/commands/index.ts`
4. Add its texts to both `src/i18n/locales/en.json` and `fr.json`

## Running in production

The process exits on an uncaught exception so that it never keeps running in an unknown state. Run it under a supervisor such as systemd, pm2 or Docker with a restart policy. Bots in more than 2,500 servers require sharding on Discord's side.

## Contributing

Issues and pull requests are welcome. Please run `bun run typecheck` before opening a pull request.

## License and credits

Copyright © 2026 [httpmethod](https://github.com/1337Europol) · Discord ID `1491993293519851570`

Released under the license in the [LICENSE](LICENSE) file.

The developer credits in `src/config/credits.ts` and the `/credits` command must stay intact in every copy, fork or redistribution of this project.

Also Thanks Claude For The README ! ^^