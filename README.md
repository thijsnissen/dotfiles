# Dotfiles

My __.dotfiles__ along with shell scripts for [bootstrapping](init) and [maintaining](bin/dotfiles) a macOS environment.

## What's Included

| Category        | Tools                                                                                                              |
|-----------------|--------------------------------------------------------------------------------------------------------------------|
| Editors         | [Sublime Text](https://www.sublimetext.com), [IntelliJ IDEA](https://www.jetbrains.com/idea)                       |
| Shell           | [iTerm2](https://iterm2.com), [Oh My Zsh](https://ohmyz.sh)                                                        |
| Package Manager | [Homebrew](https://brew.sh)                                                                                        |
| Cloud Storage   | [OneDrive](https://www.microsoft.com/microsoft-365/onedrive/online-cloud-storage)                                   |
| JVM Toolchain   | [SDKMAN!](https://sdkman.io)                                                                                       |
| Coding Harness  | [Pi](https://pi.dev/)                                                                                              |
| Local AI        | [oMLX](https://github.com/jundot/omlx), [Hugging Face CLI](https://huggingface.co/docs/huggingface_hub/guides/cli) |
| Sandboxing      | [Microsandbox](https://github.com/superradcompany/microsandbox)                                                    |

## Getting Started

### Prerequisites

Use `Terminal.app` when working with this repository. The [dotfiles manager](bin/dotfiles) modifies files in protected
macOS directories. Running it with `Terminal.app` ensures macOS can prompt for the necessary permissions.
Some steps also require _System Settings → Privacy & Security → Full Disk Access_ for Terminal.

### Setup

Run the following command on a new machine to initialize the environment. This clones the repository and
executes the [init script](init), which runs the [dotfiles manager](bin/dotfiles) with the `load` command for all
steps.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/thijsnissen/dotfiles/HEAD/init)" [-- <branch-name>]
```

### Usage

Once initialized, use the [dotfiles manager](bin/dotfiles) to load or save configuration changes. The `.zshrc`
file adds the [dotfiles manager](bin/dotfiles) directory to the `$PATH`, making it globally accessible.

```
Usage: dotfiles [command] [options]

Commands:
  load   Load dotfiles configuration to the filesystem (default)
  save   Save dotfiles configuration from the filesystem
  list   List all available steps with their descriptions
  help   Show this help message

Options:
  --steps <step>...   Run only the specified steps (default: all)
                      Only valid when a command is specified.
  --unsafe            Skip confirmation prompts. Useful for non-interactive
                      environments such as CI or devcontainers.

Examples:
  dotfiles
  dotfiles load
  dotfiles load --steps homebrew ohmyzsh iterm2
  dotfiles load --unsafe
  dotfiles load --unsafe --steps sdkman
  dotfiles save
  dotfiles save --unsafe
  dotfiles save --steps homebrew safari
  dotfiles list
  dotfiles list --steps k9s github
  dotfiles help
```

### App Verification

Some applications that are installed through Homebrew may be blocked by macOS on first launch with a _cannot be
verified_ prompt. To resolve this, navigate to _System Settings → Privacy & Security_ and click _Open Anyway_.
