# CyberWarMachine · Breakwater — Tide

The folded steel mark stands near the center of a dark inlet. The landscape stays still. Two narrow bands of reflected light move across the water, and a matching glint rises and fades along the Chats edge.

**Tide** is the edition in this folder. In the Hermes theme picker, look for **CyberWarMachine · Breakwater**. The [classic theme](../../../README.md#install) is a separate plugin and is not required.

## Set up the scene

1. Enable the Agent and Desktop parts of [Aether](https://github.com/abundantbeing/aether) in Hermes. Download this folder or clone the repository where your Hermes agent can read it.
2. Give Hermes the path to [breakwater.aether.json](breakwater.aether.json) and ask it to save the theme using the instructions below. If you already have a custom theme with the same name, save a copy first: Aether replaces same-name entries.

   > Read the entire local `breakwater.aether.json` file as JSON. Pass the parsed object unchanged to `aether_theme`, including the full `scene.svg` and `apply: false`. Confirm the result is `saved` and the slug is `aether-cyberwarmachine-breakwater`.

3. Open **Aether: Open theme gallery** from the command palette and select **CyberWarMachine · Breakwater**. The JSON alone gives you the palette and still artwork. Add the companion for the full Tide effect.

## Add the Tide companion

On the computer running Desktop, copy [plugin.js](cwm-breakwater/desktop/plugin.js) to `$HERMES_HOME/desktop-plugins/cwm-breakwater/plugin.js` (normally `~/.hermes/desktop-plugins/cwm-breakwater/plugin.js`). Create the folder if needed. No build is required. If Desktop doesn’t pick it up, run **Reload desktop plugins** from the command palette.

- **Chats and Overview:** The scenery continues through both panels, softened by a 2 px blur and a 2.5% blue tint. Reduced transparency uses a solid background instead.
- **Activity:** Two small moving strokes replace the working spinner in Chats. Other status indicators keep their usual meanings.
- **Motion:** Choose **Calm** to slow the reflections, or **Still** to stop them. Reduced motion also stops the effects. **Battery** stops motion and removes the blur. The companion uses CSS transforms and opacity, with no JavaScript animation loop or additional canvas.

Switch themes to turn off the treatment. To keep the still scene without the panel changes, disable **CyberWarMachine · Breakwater — Tide** in Desktop. There’s no need to edit Hermes or Aether.

## Compatibility and artwork

Tested on macOS with Hermes Desktop 1.0.4+1296 (Portal) and Aether 0.2.0 (`afce481`). The companion targets this theme’s Portal and Aether elements. If those change in a future build, check both panels and the waterline after updating.

The two folded paths come from the original CyberWarMachine vector mark. The steel finish, headlands, mist and water are drawn in the self-contained `scene.svg` field of the JSON. The artwork and companion need no external assets.
