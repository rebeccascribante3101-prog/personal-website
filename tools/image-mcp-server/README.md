# Portfolio image MCP server

This local development server gives GitHub Copilot tools to list, generate, edit, and save portfolio images. It is not part of the Next.js site and does not add an image-generation endpoint for site visitors.

## What each part does

- **MCP** is the protocol: it defines how a host and tools exchange requests and results.
- **This MCP server** registers four tools and communicates with Copilot over standard input/output (stdio). Protocol responses go to stdout; diagnostic messages go to stderr.
- **The OpenAI Images API** is the image-generating and editing service. Only `generate_image` and `edit_image` make billable API requests.
- **Copilot Agent mode** can call these tools from natural-language requests. After an image is saved, Copilot can update a React component separately when the user asks; this server never edits website source.

## Requirements and setup

- Node.js 20 or later (the project currently uses Node.js 26).
- The root project dependency `openai` and its ignored `.env.local` file.
- The nested dependencies listed in this folder's `package.json`.

From the project root, install the server dependencies with:

```powershell
npm install --prefix tools/image-mcp-server
```

The server loads the project-root `.env.local` by resolving its location from this file, not from the terminal's current directory. Keep `OPENAI_API_KEY` there; it is never copied into `.mcp.json` or printed. Optionally set `OPENAI_IMAGE_MODEL` in the same file. The default is `gpt-image-2.5-sunburst`.

## Copilot connection

The project-root `.mcp.json` configures the server with the native `mcpServers` format. VS Code starts the local Node process for the workspace and exchanges MCP messages over stdio. The server reads no image or calls the OpenAI API just because it starts.

In VS Code, choose the **Copilot** harness, open **Chat: Open Customizations**, then **MCP Servers**. Confirm that `portfolioImageTools` is available and enabled. Workspace `.mcp.json` is a native Copilot configuration; VS Code currently surfaces it in the customization UI when `chat.mcp.workspaceRootConfig.enabled` is enabled. If the server was already running when the file was added, reload the MCP server or restart the Agent session.

The server can also be started manually from the project root:

```powershell
npm --prefix tools/image-mcp-server start
```

It will wait for an MCP client on stdio; use `Ctrl+C` to stop it. Do not pipe arbitrary output into the protocol stream.

## Tools

### `generate_image`

Calls OpenAI's Images API once, then saves the result under `public/images/`. Inputs: `prompt`, new `filename`, and optional `size`, `quality`, and `background`. Supported formats are PNG, JPEG, and WebP; transparent output requires PNG or WebP.

### `edit_image`

Calls OpenAI's Images API once using a project image as its reference. Inputs: project-local `sourcePath`, `prompt`, new `filename`, and optional `quality`. It always writes a new file and never replaces the source image.

### `save_image`

Saves supplied Base64 image data as a new image. `outputDirectory` defaults to `public/images/` and may only point to that directory or a subdirectory within it.

### `list_images`

Lists supported images in `public/images/`, optionally filtering by filename or relative path. It returns an empty list if the directory does not exist yet.

All paths are validated; source images must be inside the project, writes are restricted to `public/images/`, symlinked output directories are rejected, and an existing destination is never overwritten. The output includes a relative project path and a URL such as `/images/thermal-map.png`, which Next.js serves from `public/images/`.

The new file was served immediately by the local Next.js dev server during verification. A production `next start` process that was already running returned 404 for a newly added asset; restart that local production process to pick up new public files. For a deployed site, include the image in a new build/deployment.

## Verify without spending API credits

Run the local checks:

```powershell
npm --prefix tools/image-mcp-server test
```

In Copilot Agent mode, ask it to use `list_images`. That confirms a tool call without contacting OpenAI. Call `generate_image` or `edit_image` only when you intend to use the paid image API; this server does not make those calls during startup or tests.

## Example Agent requests

- “Use `list_images` to check whether I already have a battery thermal illustration.”
- “Generate a minimal technical illustration of battery thermal management with an ivory background, dark-blue linework, and orange accents. Save it as `battery-thermal-management.png`.”
- “Edit `public/images/battery-thermal-management.png` to replace the background with a deep navy gradient. Save a new version as `battery-thermal-management-navy.png`; keep the original.”
- “Save this PNG Base64 data as `public/images/alternate-flow-field.png`.”
- “Generate the illustration, then update the existing project component to display `/images/battery-thermal-management.png`.”
