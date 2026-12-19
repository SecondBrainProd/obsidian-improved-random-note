# Improved Random Note Pro

<div align="center">
  <img src="assets/cover.png" alt="Improved Random Note Pro — random note by folder, tag and property">
</div>

An [Obsidian](https://obsidian.md) plugin that opens a random note based on customizable filters. Go beyond simple randomness — focus on the notes that matter to you.

## ✨ Features

### 🎯 Smart Filters
- **Include folders** — search only in specific folders
- **Include tags** — filter by tags (frontmatter and inline)
- **Include properties** — filter by YAML frontmatter properties (key or key:value)
- **Exclude folders** — skip folders like templates or archives
- **Exclude tags** — skip notes with any of these tags; nested tags count too (`#private` also skips `#private/work`)
- **Exclude properties** — skip notes matching any of these properties (`key` or `key:value`)
- **Match condition** — combine the include filters with AND (all must match) or OR (any can match). Exclusions always apply.

#### Property syntax
| Entry | Matches notes where… |
|---|---|
| `draft` | `draft` is set (not empty, `false`, `0` or an empty list) |
| `status:done` | `status` is `done`, or is a list containing `done` |
| `up:poems` | `up` is `[[Poems]]` (wikilink values match on the note name) |

Keys and values are case-insensitive. Separate several entries with commas.

**Example:** Included tags `#idea`, Excluded tags `#private`, Excluded properties `draft, status:archived` opens a random idea that is not private, not a draft and not archived.

### 📚 Filter Presets
- Save your current filters as **named presets** (e.g., "Books", "Projects", "Daily Notes")
- Each preset gets its own **command in the palette** (Cmd/Ctrl+P)
- **Fuzzy search** modal for quickly picking a preset
- Load any preset back into settings, or delete it

### 📜 History
- Remembers the last N opened notes to **avoid duplicates**
- Configurable history size (default: 5, set to 0 to disable)
- Auto-resets when all candidates have been shown
- Clear history from settings or via command

### 📌 Sidebar Widget
- A dedicated **sidebar panel** with a random note preview
- Shows: note title, folder path, tags, and a **rendered markdown excerpt**
- **Refresh** to see another note or **Open** to navigate to it
- Access via command: *Show random note widget*

### ⚙️ General
- Open notes in the **current tab** or always in a **new tab**
- Works with the **ribbon icon** (🔀), commands, presets, or the sidebar

## 📸 Screenshots

![Screenshot 1](assets/screenshots/screen-1.png)
![Screenshot 2](assets/screenshots/screen-2.png)
![Screenshot 3](assets/screenshots/screen-3.png)

## 🚀 Installation

### From Obsidian Community Plugins
1. Open **Settings → Community plugins → Browse**
2. Search for **"Improved Random Note Pro"**
3. Click **Install**, then **Enable**

### Manual Installation
1. Download `main.js`, `manifest.json`, and `styles.css` from the [latest release](https://github.com/SecondBrainProd/obsidian-improved-random-note/releases)
2. Create a folder: `.obsidian/plugins/improved-random-note-pro/`
3. Copy the three files into that folder
4. Restart Obsidian and enable the plugin in **Settings → Community plugins**

## 🛠 Development

```bash
# Clone the repo into your vault's plugins folder
cd /path/to/vault/.obsidian/plugins/
git clone https://github.com/SecondBrainProd/obsidian-improved-random-note.git
cd obsidian-improved-random-note

# Install dependencies
npm install

# Build
npm run build

# Watch mode (auto-rebuild on changes)
npm run dev
```

## 📄 License

[MIT](LICENSE)
