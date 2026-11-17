<svg xmlns="http://www.w3.org/2000/svg" height="16" width="12" viewBox="0 0 384 512"><!--!Font Awesome Free 6.5.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2024 Fonticons, Inc.--><path opacity="1" fill="#ffffff" d="M162.4 6c-1.5-3.6-5-6-8.9-6h-19c-3.9 0-7.5 2.4-8.9 6L104.9 57.7c-3.2 8-14.6 8-17.8 0L66.4 6c-1.5-3.6-5-6-8.9-6H48C21.5 0 0 21.5 0 48V224v22.4V256H9.6 374.4 384v-9.6V224 48c0-26.5-21.5-48-48-48H230.5c-3.9 0-7.5 2.4-8.9 6L200.9 57.7c-3.2 8-14.6 8-17.8 0L162.4 6zM0 288v32c0 35.3 28.7 64 64 64h64v64c0 35.3 28.7 64 64 64s64-28.7 64-64V384h64c35.3 0 64-28.7 64-64V288H0zM192 432a16 16 0 1 1 0 32 16 16 0 1 1 0-32z"/></svg>

<div align="center">
     <img src="https://github.com/InioX/matugen-themes/assets/81521595/5e0b21af-62da-44ad-9492-f25689b260d9" width=15% height=15%>
     <br><br>
     <img src="https://github.com/InioX/matugen-themes/assets/81521595/3a7e0748-68d9-4227-9263-568fafe14f76" width=50% height=50%>
     <br><br>
     <img alt="size" src="https://custom-icon-badges.demolab.com/github/repo-size/InioX/matugen-themes?color=3D3838&logo=file&style=for-the-badge&logoColor=370D10&labelColor=FEB3B3">
     <img alt="stars" src="https://custom-icon-badges.demolab.com/github/stars/InioX/matugen-themes?color=3D3838&logo=star&style=for-the-badge&logoColor=370D10&labelColor=FEB3B3">
     <br>
     <a href="#templates-for-websites">Websites</a>
    ·
    <a href="#templates-for-programs">Programs</a>
    ·
    <a href="#-------------------------acknowledgements">Acknowledgements</a>
</div>

<div align="center">
  <img src="https://github.com/InioX/matugen/assets/81521595/9008d8d9-0157-4b38-9500-597986a2cb9f">
</div>

## Templates for websites

### List of all websites
- [YouTube](./websites/youtube.css)
- [Bitwarden](./websites/bitwarden.css)
- [GitHub](./websites/github.css)

### Using with firefox based browsers

1. Go to `about:config` and set `toolkit.legacyUserProfileCustomizations.stylesheets` to `true`
2. Find your profile directory by going to `about:support`. Under "Application Basics", find "Profile Directory" and click "Open Directory"
3. Make a folder inside of that directory called `chrome`
4. Make sure to replace any of the paths you import according to your profile path
5. Copy the template from [here](https://github.com/InioX/matugen-themes/blob/main/templates/firefox-colors.css) and add it to matugen
   ```toml
	[templates.firefox-website-colors]
	input_path = "path/to/template/"
	output_path = "~/path/to/profile/chrome/colors.css"
   ```
6. Copy all of the website themes from [here](https://github.com/InioX/matugen-themes/tree/main/websites) and put them into `chrome/websites`
7. Make a new file called `userContent.css` inside of the created folder
8. Import the matugen colors
   ```css
	@import url("/home/username/path/to/profile/chrome/colors.css");
   ```
10. Add your imports for each website theme
	```css
	@import url("/home/username/path/to/profile/chrome/websites/bitwarden.css");
	@import url("/home/username/path/to/profile/chrome/websites/github.css");
	@import url("/home/username/path/to/profile/chrome/websites/youtube.css");
	```

> [!WARNING]
> Make sure the replaced paths are absolute (`/home/user`) instead of relative (`~/`)
> Using relative paths will not import anything.

#### Example `userContent.css` file

```css
@import url("/home/ini/.floorp/ini/chrome/colors.css");

@import url("/home/ini/.floorp/ini/chrome/websites/bitwarden.css");
@import url("/home/ini/.floorp/ini/chrome/websites/github.css");
@import url("/home/ini/.floorp/ini/chrome/websites/youtube.css");
```
## Templates for universal terminals

Generates a harmonized 16-color terminal palette. Supports all terminals and is cross platform.

> [!NOTE]
> Requires the `materialyoucolor` Python package: `pip install materialyoucolor`

### Setup

<details>
<summary>Unix Systems (Linux/macOS)</summary>

Make sure to copy the following files from the `scripts/` folder to `~/.config/matugen/scripts/`:
- `harmonizer.py`
- `generate-term-colors.py`

And then in your matugen config:
```toml
# Universal terminal colors
[templates.term-colors]
input_path = "./templates/term-colors.json"
output_path = "~/.cache/matugen/term-colors.json"
post_hook = "python ~/.config/matugen/scripts/generate-term-colors.py ~/.cache/matugen/term-colors.json"

# Optionally you can adjust harmonization strength:
post_hook = "python ~/.config/matugen/scripts/generate-term-colors.py ~/.cache/matugen/term-colors.json --strength 0.95"
```

</details>

<details>
<summary>Windows</summary>

Make sure to copy all four scripts from the `scripts/` folder to your matugen config's `scripts/` directory:
- `harmonizer.py`
- `generate-term-colors.py`
- `windows-term-post.ps1`

And then in your matugen config:
```toml
[config]
# Universal terminal colors
[templates.term-colors]
input_path = "./templates/term-colors.json"
output_path = "~/.cache/matugen/term-colors.json"
# windows use slight different path
post_hook = "python ~/AppData/Roaming/InioX/matugen/config/scripts/generate-term-colors.py ~/.cache/matugen/term-colors.json"

# Optionally you can adjust harmonization strength:
post_hook = "python ~/AppData/Roaming/InioX/matugen/config/scripts/generate-term-colors.py ~/.cache/matugen/term-colors.json --strength 0.95"
```

</details>

### Applying colors (All terminals) through terminal sequence

<details>
<summary>Unix Systems (Linux/macOS)</summary>

```bash
# in bashrc or zshrc or fish
cat ~/.cache/matugen/sequences.txt 2> /dev/null
```

</details>

<details>
<summary>Windows</summary>

```pwsh
# in powershell profile
Get-Content "$env:USERPROFILE\.cache\matugen\sequences.txt" 2>$null
```

</details>

### Applying colors as a theme (Kitty, WezTerm, Windows Terminal)

<details>
<summary>Kitty</summary>

The script writes `~/.config/kitty/matugen.conf`. Add to your `kitty.conf`:

```
include matugen.conf
```

</details>

<details>
<summary>WezTerm</summary>

The script writes `~/.config/wezterm/matugen.lua`. Use it in your config:

```lua
local config = wezterm.config_builder()

local theme = require("matugen")
config.colors = theme
config.bold_brightens_ansi_colors = false -- important to make colors properly render

return config
```

</details>

<details>
<summary>Windows Terminal</summary>

The PowerShell post-script automatically injects the scheme into your `settings.json`.
In your **Windows Terminal** settings simply select the "Matugen Colors" scheme and apply it as default scheme.

</details>

### What this does:
1. Generate matugen colors as JSON via the template
2. Run the python script as posthook to generate proper terminal sequence and themes
3. Write and inject colors into running terminals


## Templates for programs

#### List of all templates
- [Aerc](#aerc)
- [Alacritty](#alacritty)
- [ANSI sequences](#ansi-sequences)
- [Btop](#btop)
- [Cava](#cava)
- [Cosmic](#cosmic)
- [Clipse](#clipse)
- [Discord (system24)](#discord-system24)
- [Discord (Midnight)](#discord-midnight)
- [Dunst](#dunst)
- [Foot](#foot)
- [Fuzzel](#fuzzel)
- [Ghostty](#ghostty)
- [Ghostwriter](#ghostwriter)
- [Gnome-shell](#gnome-shell)
- [GTK (3.0, 4.0)](#gtk)
- [Helix](#helix)
- [Heroic Games Launcher](#heroic)
- [Hyprland & Hyprlock](#hyprland)
- [Hyprwat](#hyprwat)
- [Kitty](#kitty)
- [Kvantum](#kvantum)
- [Labwc](#labwc)
- [Mako](#mako)
- [MangoWC](#mangowc)
- [McFly](#mcfly)
- [Micro](#micro)
- [Neovim](#neovim)
- [Neovim plugin](#neovim-plugin)
- [Niri](#niri)
- [OBS](#obs)
- [Obsidian](#obsidian)
- [Opencode](#opencode)
- [Papirus Folders](#papirus-folders)
- [PrismLauncher](#prismlauncher)
- [Pywalfox](#pywalfox)
- [Qt (qt5, qt6)](#qt)
- [Quickshell](#quickshell)
- [Rmpc](#rmpc)
- [Rofi](#rofi)
- [Spicetify Sleek (Spotify)](#spicetify-sleek)
- [Starship](#starship)
- [Sway](#sway)
- [Swaybar](#swaybar)
- [Television](#television)
- [Telegram](#telegram)
- [Tmux](#tmux)
- [Zellij](#zellij)
- [Vivaldi](#vivaldi)
- [VS Code](#vs-code)
- [Waybar](#waybar)
- [WezTerm](#wezterm)
- [Windows Terminal](#windows-terminal)
- [Wine](#wine)
- [Wlogout](#wlogout)
- [Yazi](#yazi)
- [Zen Browser](#zen-browser)
- [Zathura](#zathura)
- [Zed](#zed)
- [Wofi](#wofi)
- [SwayNC](#swaync)
- [Steam](#steam)

### Aerc

Make a new template file and paste the content from [here](./templates/aerc) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```
[config]
# ...
[templates.aerc]
input_path = 'path/to/template'
output_path = '~/.config/aerc/stylesets/matugen'
# ...
```
Then, add/change this line in your '~/.config/aerc/aerc.conf'

```conf
[ui]
styleset-name=matugen
```

### Alacritty

Make a new template file and paste the content from [here](./templates/alacritty.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.alacritty]
input_path = 'path/to/template'
output_path = '~/.config/alacritty/colors.toml'
# ...
```
Then, add this line to your `~/.config/alacritty/alacritty.toml`

```toml
import = ["colors.toml"]
```

### ANSI Sequences

Make a new template file and paste the content from [here](./templates/terminal-sequences) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.terminal-sequences]
input_path = 'path/to/template'
output_path = "~/.cache/terminal-sequences"
post_hook = "tee /dev/pts/[0-9]* < ~/.cache/terminal-sequences" # export the sequences to every running terminal
```

The target for post_hook changes depending on your OS.
- **Linux**: "/dev/pts/[0-9]*"
- **MacOS**: "/dev/ttys00[0-9]*"


Then, in a profile script of your choice, put `[[ -f ~/.cache/terminal-sequences ]] && (cat ~/.cache/terminal-sequences &)`


### Btop

Make a new template file and paste the content from [here](./templates/btop.theme) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.btop]
input_path = 'path/to/template'
output_path = '~/.config/btop/themes/matugen.theme'
post_hook = 'pkill -USR2 btop || true'
# ...
```
Then, choose `matugen` theme from btop settings.

### Cava

Make a new template file and paste the content from [here](./templates/cava-colors.ini) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.cava]
input_path = '/path/to/template/'
output_path = '~/.config/cava/themes/your-theme'
post_hook = 'pkill -USR1 cava'
# ...
```
Then, update the theme variable `theme = 'none'` in the cava configuration file `~/.config/cava/config` with the output_path filename:

```toml
theme = 'your-theme'
```

### Cosmic

Make a new template file and paste the content from [here](./templates/cosmic_theme.ron) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.cosmic]
input_path = './templates/cosmic_theme.ron'
output_path = '~/.config/matugen/themes/matugen_cosmic.theme.ron'
post_hook = "~/.config/matugen/templates/cosmic_postprocess.py ~/.config/matugen/themes/matugen_cosmic.theme.ron"
# ...
```
Then, in Cosmic Settings app, under Desktop -> Appearance, click import and select the theme located at `~/.config/matugen/themes/matugen_cosmic.theme.ron` It will build several config files derived from the matugen colors. Cosmic is new and still in development, so updates may break things throughout the beta. Opacity is not yet in the Cosmic gui, but you can set it in the matugen template file and the theme builder will apply it.

![Cosmic Screenshot](assets/cosmic-screenshot.png)

### Clipse

Make a new template file and paste the content from [here](./templates/clipse_theme.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.clipse]
input_path = './templates/clipse-colors.json'
output_path = '~/.config/clipse/custom_theme.json'
# ...
```

### Discord Midnight

Make a new template file and paste the content from [here](./templates/midnight-discord.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.vesktop]
input_path = 'path/to/template'
output_path = '~/.config/vesktop/themes/midnight-discord.css'
```

> [!NOTE]
> ``output_path`` may be different if you are using Flatpak version of Vesktop.

Then, activate the theme from vencord themes.

### Discord system24

The system24 styling process is the exact same as Midnight:
Make a new template file and paste the content from [here](./templates/system24.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.vesktop]
input_path = 'path/to/template'
output_path = '~/.config/vesktop/themes/system24.css'
```

> [!NOTE]
> ``output_path`` may be different if you are using Flatpak version of Vesktop.

Then, activate the theme from vencord themes.


### Dunst

Make a new template file and paste the content from [here](./templates/dunstrc-colors) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.dunst]
input_path = 'path/to/template'
output_path = '~/.config/dunst/dunstrc'
post_hook = 'dunstctl reload'
# ...
```

### Foot
Make a new template file and paste the content from [here](./templates/foot-colors.ini) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.foot]
input_path  = 'path/to/template'
output_path = '~/.config/matugen/generated/foot-colors.ini'
post_hook   = '''
  pkill -SIGUSR1 foot
  ln -nfs "$HOME/.config/matugen/generated/foot-colors.ini" "$HOME/.config/foot/foot-colors.ini"
  touch "$HOME/.config/foot/foot.ini" || :
'''

```
Then, add this line to your `~/.config/foot/foot.ini`:

```ini
include=~/.config/foot/foot-colors.ini
```

### Fuzzel

Make a new template file and paste the content from [here](./templates/fuzzel.ini) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.fuzzel]
input_path = 'path/to/template'
output_path = '~/.config/fuzzel/colors.ini'
# ...
```
Then, add this line to the top of your `~/.config/fuzzel/fuzzel.ini` file:

```ini
[main]
include = "~/.config/fuzzel/colors.ini"
```

### Ghostty

Make a new template file and paste the content from [here](./templates/ghostty) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.ghostty]
input_path = 'path/to/template'
output_path = '~/.config/ghostty/themes/Matugen'
post_hook = 'pkill -SIGUSR2 ghostty'
# ...
```
Then, add this line to your `~/.config/ghostty/config`:

```ini
theme = "Matugen"
```

### Ghostwriter

Make a new template file and paste the content from [here](./templates/ghostwriter.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.ghostwriter]
input_path = '/path/to/template/'
output_path = '~/.local/share/ghostwriter/themes/Matugen.json'
# ...
```
Then, change this line in your `~/.config/kde.org/ghostwriter.conf`:

```conf
[Style]
...
theme=Matugen
...
```
Or change theme via GUI

### Gnome-shell

Make a new template file and paste the content from [here](./templates/gnome-shell.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.gnome-shell]
input_path = '~/.config/matugen/templates/gnome-shell.css'
output_path = '~/.themes/Material-Gnome/gnome-shell/gnome-shell.css'
post_hook = "dconf write /org/gnome/shell/extensions/user-theme/name \"'default'\" && dconf write /org/gnome/shell/extensions/user-theme/name \"'Material-Gnome'\""
# ...
```
Then, create `index.theme` inside `~/.themes/Material-Gnome/` with

```ini
Type=X-GNOME-Metatheme
[Desktop Entry]
Name=Material-Gnome
Comment=An Flat Gtk+ theme based on Matugen color generator
Encoding=UTF-8

[X-GNOME-Metatheme]
GtkTheme=Material-Gnome
MetacityTheme=Material-Gnome
IconTheme=Tela-circle-Dark
CursorTheme=Tokyonight-cursors
ButtonLayout=close,minimize,maximize:menu
```

### GTK

Make a new template file and paste the content from [here](./templates/gtk-colors.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.gtk3]
input_path = 'path/to/template'
output_path = '~/.config/gtk-3.0/colors.css'
post_hook = 'gsettings set org.gnome.desktop.interface gtk-theme ""; gsettings set org.gnome.desktop.interface gtk-theme adw-gtk3-{{mode}}'

[templates.gtk4]
input_path = 'path/to/template'
output_path = '~/.config/gtk-4.0/colors.css'
post_hook = '~/.config/matugen/post-hook-scripts/gtk-themes-reload.sh'
# ...
```
Then, add this line to the top of your `~/.config/gtk-3.0/gtk.css` and `~/.config/gtk-4.0/gtk.css`:

```css
@import 'colors.css';
```

### Helix

Make a new template file and paste the content from [here](./templates/helix.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.helix]
input_path = 'path/to/template'
output_path = '~/.config/helix/themes/matugen.toml'
# ...
```
Then, add this line to your `~/.config/helix/config.toml`:

```toml
theme = "matugen"
```

### Heroic

Make a new template file and paste the content from [here](./templates/heroic.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[templates.heroic]
input_path = 'path/to/template'
output_path = 'your/own/path/to/matugen.css'
# ...
```

Then, go to `Settings`, add your output_path directory to `Custom Themes Path` and select `matugen.css`.

### Hyprland

Make a new template file and paste the content from [here](./templates/hyprland-colors.conf) (`.conf`) or [here](./templates/hyprland-colors.lua) (`.lua`) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.hyprland]
input_path = 'path/to/template'
output_path = '~/.config/hypr/colors.conf' # If using lua config replace *.conf* with *.lua* at the end
# ...
```
Then, add this line to the top of your `~/.config/hypr/hyprland.conf` (or) `~/.config/hypr/hyprland.lua` and/or `~/.config/hypr/hyprlock.conf` 
```hyprlang
source = colors.conf
```
If using Lua 

```Lua_config
require("colors")
```

### Hyprwat

Make a new template file and paste the content from [here](./templates/hyprwat-colors.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
# ...
[templates.hyprwat]
input_path = 'path/to/template'
output_path = '~/.config/hyprwat/hyprwat-colors.conf'
```
Then, add this line to the top of your `~/.config/hyprwat/hyprwat.conf` file:

```conf
source = ~/.config/hyprwat/hyprwat-colors.conf
```

### Kitty

Make a new template file and paste the content from [here](./templates/kitty-colors.conf) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.kitty]
input_path = 'path/to/template'
output_path = '~/.config/kitty/themes/Matugen.conf'
post_hook = "kitty +kitten themes --reload-in=all Matugen"
# ...
```

Then, you just need to apply the theme once. Run `kitten themes` and select Matugen under the User section, finally just set it to update your `kitty.conf`.

If the `post_hook` above doesn't work, you can replace it with this instead:
```
post_hook = "pkill -SIGUSR1 kitty"
```

### Kvantum

Make new template files and paste the content from [here](./templates/kvantum-colors.kvconfig) and [here](./templates/kvantum-colors.svg) into the files.

Then replace `/path/to/template/` with the path to your previously created template files.

```toml
[config]
# ...
[templates.kvantum_kvconfig]
input_path = './templates/kvantum-colors.kvconfig'
output_path = '~/.config/Kvantum/matugen/matugen.kvconfig'

[templates.kvantum_svg]
input_path = './templates/kvantum-colors.svg'
output_path = '~/.config/Kvantum/matugen/matugen.svg'
# ...
```
Then, add the following in your ` ~/.config/Kvantum/kvantum.kvconfig` file:

```kvconfig
[General]
theme=matugen
```

### Labwc

Make a new template file and paste the content from [here](./templates/labwc) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.labwc]
input_path = 'path/to/template'
output_path = '~/.config/labwc/themerc-override'
post_hook = 'labwc -reload'
# ...
```

### Mako

Make a new template file and paste the content from [here](./templates/mako) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.mako]
input_path = 'path/to/template'
output_path = '~/.config/mako/mako-colors'
post_hook = 'makoctl reload'
# ...
```
Then, add this line to the bottom of your `~/.config/mako/config` file:

```ini
include=~/.config/mako/mako-colors
```


### MangoWC

Make a new template file and paste the content from [here](./templates/mango.conf) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.mango]
input_path = 'path/to/template'
output_path = '~/.config/mango/colors.conf'
post_hook = 'mmsg -d reload_config'
# ...
```
Then, add this line to your `~/.config/mango/config.conf` file:

```conf
source=~/.config/mango/colors.conf
```

### McFly

Make a new template file and paste the content from [here](./templates/mcfly.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.mcfly]
input_path = 'path/to/template'
output_path = '~/.local/share/mcfly/config.toml'
# ...
```

> [!NOTE]
> McFly's color parser does not support hex values — only crossterm named colors
> (e.g. `"dark_blue"`, `"grey"`) are accepted. Named colors are resolved by the
> terminal emulator, so pairing this template with a terminal theme (e.g. Kitty)
> generated by matugen will keep the accent color in sync with the wallpaper.

McFly will automatically pick up the config file from this location and use the colors. You don't have do to anything else.


### Micro

Make a new template file and paste the content from [here](./templates/micro.micro) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.micro]
input_path = 'path/to/template'
output_path = '~/.config/micro/colorschemes/matugen.micro'
# ...
```

Then, press `Ctrl+E` in micro editor and enter `set colorscheme matugen`

### Neovim

- **Method 1**

Styling Neovim with matugen is an involved process due to working with plugins and various highlight groups. For information on how to leverage plugins for doing the "heavy-lifting", see [here](./templates/neovim).

Alternatively, you can style Neovim through its configuration standard in `.vim` format.

Make a new template file and paste the content from [here](./templates/nvim-colors.vim) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.nvim]
input_path = 'path/to/template'
output_path = '~/.config/nvim/colors/matugen.vim'
post_hook = 'pkill -SIGUSR1 nvim'
```

Then, add the following lines to your `~/.config/nvim/init.vim` file:
```vimscript
colorscheme matugen
autocmd Signal SIGUSR1 colorscheme matugen
```

If you instead use an `init.lua` file at this position, use:
```lua
vim.cmd("colorscheme matugen")
vim.api.nvim_create_autocmd("Signal", {
    pattern = "SIGUSR1",
    command = "colorscheme matugen",
})
```

- **Method 2**

This method uses a Lua template to generate a Neovim colorscheme with matugen. The generated file should be placed in Neovim's colors/ directory, where Neovim looks for colorscheme files.

First, make sure the directory exists:

```bash
mkdir -p ~/.config/nvim/colors
```

Make sure you have the following custom colors in your config.toml (you can change them if you want):
```toml
[config.custom_colors]
red      = { color = "#e06c75", blend = true }
maroon   = { color = "#c96b6f", blend = true }
orange   = { color = "#d19a66", blend = true }
yellow   = { color = "#e5c07b", blend = true }
green    = { color = "#98c379", blend = true }
mint     = { color = "#5fd9a4", blend = true }
teal     = { color = "#56b6c2", blend = true }
sky      = { color = "#7dcfff", blend = true }
blue     = { color = "#61afef", blend = true }
purple   = { color = "#c678dd", blend = true }
lavender = { color = "#b4befe", blend = true }
pink     = { color = "#f5c2e7", blend = true }
```
Then, add the following to your config.toml, replacing the input_path with the matugen.lua template from the templates/ directory:
```toml
[templates.neovim]
input_path = 'path/to/matugen.lua'
output_path = '~/.config/nvim/colors/matugen.lua'
post_hook = 'pkill -SIGUSR1 nvim'
```
Finally, add the following to your Neovim configuration:
```lua
vim.cmd.colorscheme("matugen")

vim.api.nvim_create_autocmd("Signal", {
    pattern = "SIGUSR1",
    command = "colorscheme matugen",
})
```
If you don't like the generated colors, you can easily tweak them directly in the template. You can also add highlight groups for specific plugins to extend the integration.
Inspired by [How to make your own neovim colorscheme](https://vonheikemen.github.io/learn-nvim/feature/colorscheme.html)

- **Method 3**

For a dedicated Neovim plugin with a semantic palette, check out [matugen.nvim](https://github.com/Senal-D-A-Gunaratna/matugen.nvim).

**1. Copy the template**

Copy the [template](https://github.com/Senal-D-A-Gunaratna/matugen.nvim/blob/main/nvim-colors.json) to your matugen templates folder

**2. Add to your `config.toml`**

```toml
[templates.neovim]
input_path = "path/to/templates/neovim/nvim-colors.json"
output_path = "~/.config/matugen/themes/nvim-colors.json"
post_hook = "pkill -SIGUSR1 nvim"
```

**3. Install via `lazy.nvim`**

```lua
{
  "Senal-D-A-Gunaratna/matugen.nvim",
  lazy = false,
  priority = 1000,
  opts = {
    load_theme = true, -- set this to false to stop the theme from loading

    -- Path to the JSON/JSONC file generated by matugen
    palette_path = "~/.config/matugen/themes/nvim-colors.json",
  },
},
```

### Niri

Make a new template file and paste the content from [here](./templates/niri-colors.kdl) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.niri]
input_path = 'path/to/templates/'
output_path = '~/.config/niri/colors.kdl'
post_hook = 'niri msg action load-config-file'
# ...
```
Then, update your `~/.config/niri/config.kdl` file:

```kdl
layout {
    // other values

    focus-ring{
      off
    }

    background-color "transparent"
    border {
        width 3
    }
  shadow {} // border and shadow need to at least be initialized inorder to recieve the include values
}

include "./colors.kdl"
```

### OBS

Make a new template file and paste the content from [here](./templates/matugen.obt) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.obs]
input_path = 'path/to/template'
output_path = '~/.config/obs-studio/themes/matugen.obt'
# ...
```
After: Open OBS > File > Settings > Appearance > Theme > Matugen

### Obsidian

Make a new template file and paste the content from [here](./templates/obsidian.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.obsidian]
input_path = 'path/to/template'
output_path = 'yourOwnPath/to/obsidianVault/.obsidian/snippets/matugen.css'
# ...
```
> ![NOTE] For Obsidian, you might need to make multiple template with different output_path entry if you have multiple Obsidian Vaults.
After: Open Obsidian > Settings > Appearance > CSS snippets > Turn on matugen.css

### OpenCode

Make a new template file and paste the content from [here](./templates/opencode-colors.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.opencode]
input_path = '~/.config/matugen/templates/opencode.json'
output_path = '~/.config/opencode/themes/matugen.json'
# ...
```
In OpenCode use '/theme', select matugen, exit and restart the app. Since options are all loaded into memory at runtime, there is no on-the-fly changes to the theme.

### Papirus Folders

Syncs Papirus Folders colors automatically. It picks the closest Papirus folder to primary accent from the wallpaper.

Make sure to add a sudoers drop-in so `papirus-folders` can run without a password prompt in the posthook:
```bash
echo "$USER ALL=(ALL) NOPASSWD: $(which papirus-folders)" | sudo tee /etc/sudoers.d/papirus-folders
sudo chmod 440 /etc/sudoers.d/papirus-folders
```

Make a new template file and paste the content from [here](./templates/papirus-color) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

Then in your `config.toml`:
```toml
[config]
# ...
[templates.papirus-folders]
input_path = '~/.config/matugen/templates/papirus-color'
colors_to_compare = [
    { name = "black",      color = "#4f4f4f" },
    { name = "blue",       color = "#5294e2" },
    { name = "bluegrey",   color = "#607d8b" },
    { name = "brown",      color = "#ae8e6c" },
    { name = "carmine",    color = "#a30002" },
    { name = "cyan",       color = "#00bcd4" },
    { name = "darkcyan",   color = "#45abb7" },
    { name = "deeporange", color = "#eb6637" },
    { name = "green",      color = "#87b158" },
    { name = "grey",       color = "#8e8e8e" },
    { name = "indigo",     color = "#5c6bc0" },
    { name = "magenta",    color = "#ca71df" },
    { name = "nordic",     color = "#81a1c1" },
    { name = "orange",     color = "#ee923a" },
    { name = "palebrown",  color = "#d1bfae" },
    { name = "paleorange", color = "#eeca8f" },
    { name = "pink",       color = "#f06292" },
    { name = "red",        color = "#e25252" },
    { name = "teal",       color = "#16a085" },
    { name = "violet",     color = "#7e57c2" },
    { name = "white",      color = "#e4e4e4" },
    { name = "yaru",       color = "#676767" },
    { name = "yellow",     color = "#f9bd30" },
]
compare_to = "{{ colors.primary.default.hex }}"
post_hook = 'nohup sudo -n papirus-folders -C {{ closest_color }} -u > /dev/null 2>&1 &'
index = 1
# ...
```
The `{{ closest_color }}` is the name of the nearest one to primary and is passed straight to `papirus-folders -C`.

### PrismLauncher

Make a new template file and paste the content from [here](./templates/prismlauncher.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.prismlauncher]
input_path = '~/.config/matugen/templates/prismlauncher.json'
output_path = '~/.local/share/PrismLauncher/themes/Matugen/theme.json'
# ...
```
In PrismLauncher, to set the theme, navigate to settings, then appearance, where you can set the theme to "Matugen" and apply it.


### Pywalfox

Make a new template file and paste the content from [here](./templates/pywalfox-colors.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.pywalfox]
input_path = 'path/to/template'
output_path = '~/.cache/wal/colors.json'
post_hook = 'pywalfox update'
# ...
```

> [!NOTE]
> Add the [Pywalfox plugin](https://addons.mozilla.org/en-US/firefox/addon/pywalfox/) to firefox / thunderbird. <br>
> Dependencies: [pywalfox](https://github.com/frewacom/pywalfox) <br>

#### Theme switching in pywalfox require manual intervention:
- If you want to use **light** mode, with matugen generate colors with `-m light` flag
- If you want to use **dark** mode, with matugen generate colors with `-m dark` flag
- Within **pywalfox setting** you also need to set the corresponding mode "dark/light":
> [!NOTE] Auto here doesnt follow your matugen theme, its based on time of day
![Pywalfox Theme Switch](assets/pywalfox-screenshot.png)

### Qt

> [!WARNING]
> If your QT themes break when you update your system its most likely your qt libs are mismatched between `qtxct-kde` application and qt lib packages installed on the system. To fix this you just need to recompile the application.

Make a new template file and paste the content from [here](./templates/qtct-colors.conf) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.qt5ct]
input_path = 'path/to/template'
output_path = '~/.config/qt5ct/colors/matugen.conf'

[templates.qt6ct]
input_path = 'path/to/template'
output_path = '~/.config/qt6ct/colors/matugen.conf'
# ...
```
Then, add these two lines to the top of your `~/.config/qt5ct/qt5ct.conf` file:

```conf
[Appearance]
color_scheme_path=yourusername/.config/qt5ct/colors/matugen.conf
custom_palette=true
```

For another method, the output path needs to be `~/.local/share/color-schemes/` in order for qt*ct to be able to find the color sheme

Make a new template file and paste the content from [here](./templates/Matugen.colors) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.


```toml
[config]
# ...
[templates.color-scheme]
input_path = '/path/to/template/'
output_path = '~/.local/share/color-schemes/Matugen.colors'
# ...
```
Then, pick a style you would like to use like `kde` or `Darkly` and ajust the code below, adding those lines to the top of `~/.config/qt5ct/qt5ct.conf` and `~/.config/qt6ct/qt6ct.conf`:

```ini
color_scheme_path=~/.local/share/color-schemes/Matugen.colors
custom_palette=true
icon_theme=breeze
style=<Breeze or Darkly>
```

Finally, make sure you have this environment variable `QT_QPA_PLATFORMTHEME` set to `qt6ct`.

> [!Note]
> for the theme to work you need to install the following <br>
> Arch Linux (AUR):
> - `yay -S breeze-icons breeze-gtk qt6ct-kde qt5ct-kde` <br>

For a kde style look download the following packages (Arch):
```
pacman -S breeze breeze5
```

For a cleaner style download the following packages (Arch):
```
yay -S darkly-bin
```

### Quickshell

Make a new template file and paste the content from [here](./templates/quickshell.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.quickshell]
input_path = 'path/to/template'
output_path = '~/.local/state/quickshell/generated/colors.json'
# ...
```

Now create `Colors.qml` in your config
```qml
pragma Singleton

import QtQuick
import Quickshell
import Quickshell.Io

Singleton {
	property alias md3: jsonAdapter.md3
	property alias base16: jsonAdapter.base16
	property alias palette: jsonAdapter.palette

	FileView {
		path: Quickshell.env("HOME") + "/.local/state/quickshell/generated/colors.json"
		watchChanges: true
		onFileChanged: reload()

		JsonAdapter {
			id: jsonAdapter

			readonly property Md3 md3: Md3 {}
			readonly property Base16 base16: Base16 {}
			readonly property Palette palette: Palette {}
		}
	}

	component Md3: JsonObject {
		property string background: "transparent"
		property string error: "transparent"
		property string error_container: "transparent"
		property string inverse_on_surface: "transparent"
		property string inverse_primary: "transparent"
		property string inverse_surface: "transparent"
		property string on_background: "transparent"
		property string on_error: "transparent"
		property string on_error_container: "transparent"
		property string on_primary: "transparent"
		property string on_primary_container: "transparent"
		property string on_primary_fixed: "transparent"
		property string on_primary_fixed_variant: "transparent"
		property string on_secondary: "transparent"
		property string on_secondary_container: "transparent"
		property string on_secondary_fixed: "transparent"
		property string on_secondary_fixed_variant: "transparent"
		property string on_surface: "transparent"
		property string on_surface_variant: "transparent"
		property string on_tertiary: "transparent"
		property string on_tertiary_container: "transparent"
		property string on_tertiary_fixed: "transparent"
		property string on_tertiary_fixed_variant: "transparent"
		property string outline: "transparent"
		property string outline_variant: "transparent"
		property string primary: "transparent"
		property string primary_container: "transparent"
		property string primary_fixed: "transparent"
		property string primary_fixed_dim: "transparent"
		property string scrim: "transparent"
		property string secondary: "transparent"
		property string secondary_container: "transparent"
		property string secondary_fixed: "transparent"
		property string secondary_fixed_dim: "transparent"
		property string shadow: "transparent"
		property string surface: "transparent"
		property string surface_bright: "transparent"
		property string surface_container: "transparent"
		property string surface_container_high: "transparent"
		property string surface_container_highest: "transparent"
		property string surface_container_low: "transparent"
		property string surface_container_lowest: "transparent"
		property string surface_dim: "transparent"
		property string surface_tint: "transparent"
		property string surface_variant: "transparent"
		property string tertiary: "transparent"
		property string tertiary_container: "transparent"
		property string tertiary_fixed: "transparent"
		property string tertiary_fixed_dim: "transparent"
	}

	component Palette: JsonObject {
		property string error0: "transparent"
		property string error5: "transparent"
		property string error10: "transparent"
		property string error15: "transparent"
		property string error20: "transparent"
		property string error25: "transparent"
		property string error30: "transparent"
		property string error35: "transparent"
		property string error40: "transparent"
		property string error50: "transparent"
		property string error60: "transparent"
		property string error70: "transparent"
		property string error80: "transparent"
		property string error90: "transparent"
		property string error95: "transparent"
		property string error98: "transparent"
		property string error99: "transparent"
		property string error100: "transparent"

		property string neutral0: "transparent"
		property string neutral5: "transparent"
		property string neutral10: "transparent"
		property string neutral15: "transparent"
		property string neutral20: "transparent"
		property string neutral25: "transparent"
		property string neutral30: "transparent"
		property string neutral35: "transparent"
		property string neutral40: "transparent"
		property string neutral50: "transparent"
		property string neutral60: "transparent"
		property string neutral70: "transparent"
		property string neutral80: "transparent"
		property string neutral90: "transparent"
		property string neutral95: "transparent"
		property string neutral98: "transparent"
		property string neutral99: "transparent"
		property string neutral100: "transparent"

		property string neutral_variant0: "transparent"
		property string neutral_variant5: "transparent"
		property string neutral_variant10: "transparent"
		property string neutral_variant15: "transparent"
		property string neutral_variant20: "transparent"
		property string neutral_variant25: "transparent"
		property string neutral_variant30: "transparent"
		property string neutral_variant35: "transparent"
		property string neutral_variant40: "transparent"
		property string neutral_variant50: "transparent"
		property string neutral_variant60: "transparent"
		property string neutral_variant70: "transparent"
		property string neutral_variant80: "transparent"
		property string neutral_variant90: "transparent"
		property string neutral_variant95: "transparent"
		property string neutral_variant98: "transparent"
		property string neutral_variant99: "transparent"
		property string neutral_variant100: "transparent"

		property string primary0: "transparent"
		property string primary5: "transparent"
		property string primary10: "transparent"
		property string primary15: "transparent"
		property string primary20: "transparent"
		property string primary25: "transparent"
		property string primary30: "transparent"
		property string primary35: "transparent"
		property string primary40: "transparent"
		property string primary50: "transparent"
		property string primary60: "transparent"
		property string primary70: "transparent"
		property string primary80: "transparent"
		property string primary90: "transparent"
		property string primary95: "transparent"
		property string primary98: "transparent"
		property string primary99: "transparent"
		property string primary100: "transparent"

		property string secondary0: "transparent"
		property string secondary5: "transparent"
		property string secondary10: "transparent"
		property string secondary15: "transparent"
		property string secondary20: "transparent"
		property string secondary25: "transparent"
		property string secondary30: "transparent"
		property string secondary35: "transparent"
		property string secondary40: "transparent"
		property string secondary50: "transparent"
		property string secondary60: "transparent"
		property string secondary70: "transparent"
		property string secondary80: "transparent"
		property string secondary90: "transparent"
		property string secondary95: "transparent"
		property string secondary98: "transparent"
		property string secondary99: "transparent"
		property string secondary100: "transparent"

		property string tertiary0: "transparent"
		property string tertiary5: "transparent"
		property string tertiary10: "transparent"
		property string tertiary15: "transparent"
		property string tertiary20: "transparent"
		property string tertiary25: "transparent"
		property string tertiary30: "transparent"
		property string tertiary35: "transparent"
		property string tertiary40: "transparent"
		property string tertiary50: "transparent"
		property string tertiary60: "transparent"
		property string tertiary70: "transparent"
		property string tertiary80: "transparent"
		property string tertiary90: "transparent"
		property string tertiary95: "transparent"
		property string tertiary98: "transparent"
		property string tertiary99: "transparent"
		property string tertiary100: "transparent"
	}

	component Base16: JsonObject {
		property string base00: "transparent"
		property string base01: "transparent"
		property string base02: "transparent"
		property string base03: "transparent"
		property string base04: "transparent"
		property string base05: "transparent"
		property string base06: "transparent"
		property string base07: "transparent"
		property string base08: "transparent"
		property string base09: "transparent"
		property string base0a: "transparent"
		property string base0b: "transparent"
		property string base0c: "transparent"
		property string base0d: "transparent"
		property string base0e: "transparent"
		property string base0f: "transparent"
	}
}
```

After importing the file into your `shell.qml`, you can use colors anywhere in your config like this

```qml
// Md3
color: Colors.md3.background
// Palette
color: Colors.palette.error0
// Base16
color: Colors.base16.base00
```

### Rmpc

Make a new template file and paste the content from [here](./templates/rmpc/rmpc.ron) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.rmpc]
input_path = 'path/to/template'
output_path = '~/.config/rmpc/themes/matugen.ron'
# ...
```
Then, edit your `~/.config/rmpc/config.ron` to switch to the matugen theme:

```ron
(
    ...
    theme: Some("matugen"),
    ...
)
```
> [!NOTE]
> See [nix-hm-example](./templates/rmpc/nix-hm-example/) for an example of how to use with Nix Home Manager.

### Rofi

Make a new template file and paste the content from [here](./templates/rofi-colors.rasi) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.rofi]
input_path = 'path/to/template'
output_path = '~/.config/rofi/colors.rasi'
# ...
```
Then, add this line to the top of your `~/.config/rofi/config.rasi` file:

```css
@import "colors.rasi"
```

You can now use all the color variables inside of the `config.rasi`, for example:
```css
* {
     background-color: @primary-container;
}
```

### Spicetify Sleek

Make a new template file and paste the content from [here](./templates/spicetify.ini) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.spotify]
input_path = 'path/to/template'
output_path = '~/.config/spicetify/Themes/Sleek/color.ini'
post_hook = 'pgrep -x spicetify > /dev/null || spicetify apply -n'
# ...
```
Then, add this line to your `~/.config/spicetify/config-xpui.ini` file:

```ini
color_scheme = matugen
current_theme = Sleek
```
Then, download the Sleek theme from `spicetify-thems` github:

```bash
curl -L --create-dirs \
	-o ~/.config/spicetify/Themes/Sleek/user.css \
	https://raw.githubusercontent.com/spicetify/spicetify-themes/master/Sleek/user.css
```
Start spotify. Now it will update theme in real time.

### Starship

Make a new template file and paste the content from [here](./templates/starship-colors.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.starship]
input_path = 'path/to/template'
output_path = '~/.config/starship.toml'
# ...
```

### Steam

Make a new template file and paste the content from [here](./templates/steam.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.steam]
input_path = 'path/to/template'
output_path = '~/.config/AdwSteamGtk/custom.css'
post_hook =  'adwaita-steam-gtk -i'
# ...
```
**IMPORTANT**:

1. Install adwsteamgtk if you haven’t already.


2. In Preferences → Custom CSS, make sure Custom CSS is enabled!

### Sway

Make a new template file and paste the content from [here](./templates/sway-colors.conf) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.sway]
input_path = 'path/to/template'
output_path = '~/.config/sway/colors.conf'
post_hook = 'swaymsg reload'
# ...
```
Then, add this line to your `~/.config/sway/config` file:

```conf
include colors.conf
```

### Swaybar

Make a new template file and paste the content from [here](./templates/swaybar-colors.conf) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.swaybar]
input_path = 'path/to/template'
output_path = '~/.config/sway/bar-colors.conf'
post_hook = 'swaymsg reload'
# ...
```
Then, add this line to your `~/.config/sway/config` file:

```conf
include bar-colors.conf
```

### SwayNC

Make a new template file and paste the content from [here](./templates/colors.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

Add to `config.toml`:
```toml
[config]
# ...
[templates.swaync]
input_path = "path/to/template"
output_path = "~/.config/swaync/colors.css"
post_hook = "swaync-client -rs"
```
Then import the `colors.css` to `~/.config/swaync/style.css`:
```css
@import "colors.css";
```

### Telegram

Make a new template file and paste the content from [here](./templates/telegram.tdesktop-theme) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.telegram]
input_path = 'path/to/template'
output_path = 'out/path'
# ...
```
**IMPORTANT:** Telegram does not support automatically applying themes.
To apply a theme, follow these steps:
1. Open Telegram.
2. Drag and drop the theme file into any chat.
3. Send the file.
4. Open the sent file and apply the theme.

### Television

Make a new template file and paste the content from [here](./templates/television.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.television]
input_path = 'templates/television.toml'
output_path = '~/.config/television/themes/matugen.toml'
# ...
```
Then, add this line to the `ui` section of your `~/.config/television/config.toml` file:

```toml
[ui]
theme = "matugen"
```

### Tmux

Make a new template file and paste the content from [here](./templates/tmux-colors.conf) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.tmux]
input_path = 'path/to/template'
output_path = '~/.config/tmux/generated.conf'
post_hook = 'tmux source-file ~/.config/tmux/generated.conf'
# ...
```
1. Add a `tmux source-file <OUTPUT_PATH>` line at the end of your
   `~/.config/tmux/tmux.conf` (entrypoint or adjacent) to source matugen's
   generated colors upon every startup of `tmux`. If you don't do this, then
   all new instances of `tmux` will be unstyled until matugen runs.

2. Set reasonable defaults for all color variables set by matugen. Place these
   initial color definitions in your `~/.config/tmux/tmux.conf`, but **before
   you source matugen's generated file**. This ensures that `tmux` has default
   colors to use in the case where matugen's generated file does not exist.

Example `~/.config/tmux/tmux.conf`:

```conf
# Set color defaults
set -g status-bg                          "#130d07"
set -gq @thm_bar_bg                       "#130d07"

set -gq @thm_bg                           "#19120c"
set -gq @thm_fg                           "#eee0d5"
set -gq @thm_primary                      "#fcb974"
set -gq @thm_inverse_primary              "#855318"
set -gq @thm_surface_low                  "#211a14"
set -gq @thm_surface                      "#261e18"
set -gq @thm_surface_variant              "#302921"
set -gq @thm_outline                      "#50453a"
set -gq @thm_text_variant                 "#d5c3b5"

set -g status-style                       "bg=#{@thm_bg},fg=#{@thm_fg}"
set -g window-active-style                "bg=#{@thm_bg},fg=#{@thm_fg}"

# Source matugen after setting defaults
source-file ~/.config/tmux/generated.conf

# Style whatever you wish with the imported colors
# ...
```

### Vivaldi

Make a new template file and paste the content from [here](./templates/vivaldi.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.vivaldi]
input_path = 'path/to/template'
output_path = 'path/to/vivaldi_css/vivaldi.css'
# ...
```
1. In vivaldi://experiments, enable “Allow for using CSS modifications”.
2. In Settings > Appearance > Custom UI Modifications, select the folder where you’ll store matugen vivaldi.css output.
Note that you can store vivaldi.css anywhere in a separate folder.

### VS Code

Install the [Matugen Theme](https://marketplace.visualstudio.com/items?itemName=haikalllp.matugen-theme) extension from the VS Code Marketplace or [Open VSX](https://open-vsx.org/extension/haikalllp/matugen-theme) (for VSCodium).

Make new template files and paste the content from [here](./templates/vscode-colors) and [here](./templates/vscode-colors.json) into the files.

Then replace `/path/to/template/` with the path to your previously created template files.

```toml
[config]
# ...
[templates.vscode-raw]
input_path = './templates/vscode-colors'
output_path = '~/.cache/matugen/vscode-colors'

[templates.vscode-json]
input_path = './templates/vscode-colors.json'
output_path = '~/.cache/matugen/vscode-colors.json'
```

### Waybar

Make a new template file and paste the content from [here](./templates/colors.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.waybar]
input_path = 'path/to/template'
output_path = '~/.config/waybar/colors.css'
post_hook = 'pkill -SIGUSR2 waybar'
# ...
```

Then, add this line to the top of your `~/.config/waybar/style.css` file:

```css
@import "colors.css";
```
You can now use all the color variables inside the file:

```css
* {
     background-color: @primary_container;
}
```

### WezTerm

Make a new template file and paste the content from [here](./templates/wezterm_theme.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.wezterm]
input_path = 'path/to/template'
output_path = '~/.config/wezterm/colors/matugen_theme.toml'
post_hook = 'touch ~/.config/wezterm/wezterm.lua'
# ...
```
Then, add these lines to your `~/.config/wezterm/wezterm.lua` file:

```lua
local wezterm = require("wezterm")
local config = wezterm.config_builder()

config.color_scheme = "matugen_theme"
```

### Windows Terminal

Make a new template file and paste the content from [here](./templates/windows_term.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.windows-terminal]
input_path = 'path\to\template'
output_path = "C:\\Windows\\Temp\\matugen_windows_term.json"
post_hook = "powershell path\to\template_post.ps1" # to actually apply the scheme to settings.json
# ...
```

This will make a color scheme preset in the Windows Terminal.

### Wine

Make a new template file and paste the content from [here](./templates/wine.reg) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.wine]
input_path = 'path/to/template'
output_path = '/tmp/wine.reg'
post_hook = 'wine regedit /tmp/wine.reg'
# ...
```
If you want to apply the theme to a specific Wine prefix, run:

```bash
WINEPREFIX=~/path/to/your/prefix matugen <your arguments>
```

### Wlogout

Make a new template file and paste the content from [here](./templates/colors.css) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.wlogout]
input_path = 'path/to/template'
output_path = '~/.config/wlogout/colors.css'
# ...
```
Then, add this line to the top of your `~/.config/wlogout/style.css` file:

```css
@import "colors.css";
```
You can now use all the color variables inside the file:

```css
* {
     background-color: @primary_container;
}
```

### Yazi

Make a new template file and paste the content from [here](./templates/yazi-theme.toml) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.yazi]
input_path = 'path/to/template'
output_path = '~/.config/yazi/theme.toml'
# ...
```

### Zen Browser

Make new template files and paste the content from [here](./templates/zen-userchrome.css) and [here](./templates/zen-usercontent.css) into the files.

Then replace `/path/to/template/` with the path to your previously created template files.

```toml
[templates.zen-userchrome]
input_path = './templates/zen-userchrome.css'
output_path = '~/.zen-profiles/abc123.default/chrome/zen-userChrome.css'

[templates.zen-usercontent]
input_path = './templates/zen-usercontent.css'
output_path = '~/.zen-profiles/abc123.default/chrome/zen-userContent.css'
```

1. Go to `about:config` and set `toolkit.legacyUserProfileCustomizations.stylesheets` to `true`.
2. Find your profile directory at `about:support` and create a `chrome` folder inside it.
3. Create `userContent.css` and `userChrome.css` in your `chrome` folder, importing the matugen files with absolute paths:

   ```css
   @import url("/home/user/.zen-profiles/abc123.default/chrome/zen-userContent.css");
   @import url("/home/user/.zen-profiles/abc123.default/chrome/zen-userChrome.css");
   ```

> [!WARNING]
> The paths in `@import` must be absolute, not relative.

### Zathura

Make a new template file and paste the content from [here](./templates/zathura-colors) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.zathura]
input_path = 'path/to/template'
output_path = '~/.config/zathura/zathurarc'
# ...
```
Then, if transparency is needed just change the alpha value in:

```
set default-bg              "{{colors.on_primary.default.rgba | set_alpha: 1.0}}"
set recolor-lightcolor      "{{colors.on_primary.default.rgba | set_alpha: 1.0}}"
```
Finally, to change the font family and size just write it to (or use a {{custom}} filter on your matugen `config.toml`):

```
set font "FiraCode Nerd Font 12"
```

### Zed

Make a new template file and paste the content from [here](./templates/zed-colors.json) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.zed]
input_path = '~/.config/matugen/templates/zed-colors.json'
output_path = '~/.config/zed/themes/matugen.json'
# ...
```
Then, choose `Matugen Dark` or `Matugen Light` theme from Zed settings.

### Wofi

Make a new template file and paste the content from [here](./templates/zellij-theme.kdl.tera) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

Add to `config.toml`
```toml
[config]
# ...
[templates.wofi]
input_path = "/path/to/template"
output_path = "~/.config/wofi/colors.css"
```
Then import the `colors.css` to `~/.config/wofi/style.css`:
```css
@import "colors.css";
```

### Zellij

Make a new template file and paste the content from [here](./templates/niri-colors.kdl) into the file.

Then replace `/path/to/template/` with the path to your previously created template file.

```toml
[config]
# ...
[templates.zellij]
input_path = 'path/to/template'
output_path = '~/.config/zellij/themes/matugen.kdl'

# Add this line to get hot-reloading. Without it, the new theme will only
# appear on next start
post_hook = 'touch ~/.config/zellij/config.kdl'
```

Then, add this line in your config file (`~/.config/zellij/config.kdl`):
```conf
theme "matugen"
```

You can also load the theme from the command line when starting zellij:
```shell
zellij options --theme matugen
```


<h2 class="acknowledgements">
     <sub>
          <img  src="https://github.com/InioX/dotfiles/assets/81521595/353caef1-d2bd-4a10-a709-c64b35465e65"
           height="25"
           width="25">
     </sub>
     Acknowledgements
</h2>

[Heus-Sueh](https://github.com/Heus-Sueh)
