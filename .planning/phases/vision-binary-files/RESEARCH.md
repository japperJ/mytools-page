# Phase Research: Reading & analyzing images (PNG/binary) with VS Code Copilot agents

## Summary
Playwright can generate PNG screenshots, but the **built-in file reading tools used by Copilot agents are text-oriented** (for example `#readFile`) and will reject binary files with errors like “File seems to be binary and cannot be opened as text”.

In **VS Code Copilot Chat**, “Vision” support exists as a **prompt context feature** (attach an image in the chat UI), not as a built-in “read PNG” tool.

To **programmatically** load and analyze images created during an agent run (without manual attachment), you generally need to **add a new tool** via either:
- a **VS Code extension tool** (Language Model Tools API), or
- an **MCP server tool** that can ingest local files and return usable output.

The VS Code extension APIs explicitly support passing images to a model via `LanguageModelDataPart.image(...)` when the selected model reports `capabilities.imageInput`.

## What tools exist for reading image/binary files?
### Built-in chat tools
The built-in tools list (VS Code “cheat sheet”) includes `#readFile` for reading files, but does not list a binary/image reader tool (no `#readBinaryFile`, no `#attachments`).

### Vision as context (UI attachment)
VS Code supports **Vision (Preview)**: you can attach images to a chat prompt (drag/drop, file picker, etc.). This is a UI/context feature, not a tool.

### Integrated browser element context (experimental)
VS Code has an “Add Element to Chat” flow for the integrated browser and includes a setting `chat.sendElementsToChat.attachImages` that can attach images for selected elements.

## Is there an attachments tool?
No built-in “attachments tool” is documented in the built-in tools list. Attachments are handled as **context items** (UI affordance), not a callable tool.

## How can agents programmatically load and analyze images they created?
### Option A (manual, simplest): attach the screenshot in chat
- Have the agent produce or point to the PNG path.
- Manually add it to the prompt as context (Vision).

### Option B (semi-manual): use Integrated Browser element capture
- Run your app in the integrated browser.
- Use “Add Element to Chat”, with `chat.sendElementsToChat.attachImages` enabled.

### Option C (fully automated): create an Extension Tool (recommended for automation)
Write a VS Code extension that registers a tool, reads the PNG bytes via `vscode.workspace.fs.readFile`, and returns an image part using `LanguageModelDataPart.image(data, 'image/png')`.

This requires:
- a vision-capable model (`capabilities.imageInput === true`)
- a custom agent config that includes your tool name (extension tool ID).

### Option D (MCP): implement an MCP server tool
Have a tool that reads local files and returns:
- extracted text (OCR), or
- structured metadata (dimensions, DOM context), or
- an image payload if supported by your MCP+client chain.

## Tool names / configuration implications
### Built-in: there is *no* built-in image/binary read tool
You cannot solve “read PNG from workspace” by adding a built-in tool name to `.agent.md` today; you must use UI attachments or add a custom tool.

### If using VS Code built-in tools in `.agent.md`
VS Code docs show that the `tools:` header accepts **tool names and tool sets** (examples include `search`, `fetch`, and tool sets like `edit`). The built-in tools reference list includes `#readFile` (text).

### If adding automation
Your "exact" tool name will be whatever you register (extension tool or MCP tool). Example shapes:
- Extension tools appear under their contributed identifiers in the tools picker.
- MCP tools can be included via `<server name>/*` in `tools:`.

## Sources
- VS Code docs: Copilot Chat overview (mentions Vision as attaching images) — https://code.visualstudio.com/docs/copilot/chat/copilot-chat
- VS Code docs: Manage context for AI (Vision preview; integrated browser element capture + `chat.sendElementsToChat.attachImages`) — https://code.visualstudio.com/docs/copilot/chat/copilot-chat-context
- VS Code docs: Custom agents (frontmatter `tools:`; tool sets) — https://code.visualstudio.com/docs/copilot/customization/custom-agents
- VS Code docs: Use tools with agents — https://code.visualstudio.com/docs/copilot/agents/agent-tools
- VS Code docs: Copilot features cheat sheet (built-in tools list includes `#readFile` but no binary/image reader) — https://code.visualstudio.com/docs/copilot/reference/copilot-vscode-features#_chat-tools
- VS Code API reference snippets (Language Model API): `LanguageModelDataPart.image(...)` and `capabilities.imageInput` (from `vscode.d.ts`)
- GitHub docs: Create custom agents; references tools list `tools: ["read", "search", "edit"]` and points to configuration reference — https://docs.github.com/en/copilot/how-tos/use-copilot-agents/coding-agent/create-custom-agents
