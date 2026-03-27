# GitHub MCP Server Setup

This guide explains how to set up and use the GitHub Model Context Protocol (MCP) server with Claude Code.

## Prerequisites

- Node.js installed (v18+)
- GitHub personal access token (PAT) with appropriate scopes
- Claude Code CLI or Claude Desktop

## Installation

The GitHub MCP server has been installed globally:

```bash
npm install -g @modelcontextprotocol/server-github
```

## Authentication Setup

### Option 1: Environment Variable (Recommended)

Set the `GITHUB_TOKEN` environment variable with your GitHub PAT:

**Windows (PowerShell):**
```powershell
$env:GITHUB_TOKEN="your_github_token_here"
```

**Windows (Cmd):**
```cmd
set GITHUB_TOKEN=your_github_token_here
```

**Unix/Linux/macOS:**
```bash
export GITHUB_TOKEN="your_github_token_here"
```

To make it permanent, add it to your shell profile or system environment variables.

### Option 2: .env File

Create a `.env` file in your project root or home directory with:
```
GITHUB_TOKEN=your_github_token_here
```

## Create GitHub Personal Access Token

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token" (classic)
3. Select scopes based on your needs:
   - **For public repos only**: `public_repo`
   - **For private repos**: `repo` (full control of private repositories)
   - **For read-only access**: `repo` with no additional scopes, or use fine-grained tokens
4. Generate and copy the token
5. Store it securely (password manager)

**Security Note**: Never commit your token to version control. Add `.env` to `.gitignore`.

## Usage with Claude Code

Once the token is set, the GitHub MCP server will be available. You can interact with GitHub through Claude using natural language:

- "Show me the latest issues in this repo"
- "Create a new branch named feature/login"
- "Find PR #42"
- "Search for files containing 'AuthContext'"

## Available Tools

The GitHub MCP server provides tools for:
- Repository operations (read, search, create)
- Issues and pull requests
- Files and commits
- Branches and tags
- Search functionality

## Troubleshooting

If authentication fails:
- Verify your token is valid and not expired
- Check that the token has the necessary scopes
- Ensure the `GITHUB_TOKEN` environment variable is set correctly
- Restart Claude Code after setting environment variables

## MCP Configuration (Optional)

For Claude Desktop, add to `claude_desktop_config.json`:

### Windows:
```json
{
  "mcpServers": {
    "github": {
      "command": "node",
      "args": ["C:/Users/YourUser/AppData/Roaming/npm/node_modules/@modelcontextprotocol/server-github/build/index.js"],
      "env": {
        "GITHUB_TOKEN": "your_github_token"
      }
    }
  }
}
```

### Unix/macOS:
```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["@modelcontextprotocol/server-github"],
      "env": {
        "GITHUB_TOKEN": "your_github_token"
      }
    }
  }
}
```

## Next Steps

1. Create your GitHub PAT with appropriate permissions
2. Set the `GITHUB_TOKEN` environment variable
3. Restart Claude Code
4. Start using GitHub through Claude!
