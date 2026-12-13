# Key Viper

Key Viper stores passwords in an encrypted vault. You can keep that vault on this device or in a Google Drive file named `passwords.keyviper`. Google receives the encrypted file, not the vault password.

The panels live under `ui/`. The vault format is `ui/ui/vault.js`, and the Drive connection is `ui/ui/gdrive.js`.

## Building

This repository describes the application. It does not contain a native toolkit. [Marino Framework](https://github.com/Marinoland/marino-framework) reads `keyviper.mfproj` and builds the Linux, Windows, Android, and Web applications from these files. Clone that repository and set `MARINO_FRAMEWORK_HOME` to it.

From the framework directory:

```sh
./bin/marino_build linux "$HOME/code/marino_apps/keyviper"
./bin/marino_run linux "$HOME/code/marino_apps/keyviper"
```

Use `windows`, `android`, or `web` in place of `linux`. On Windows, run `bin\marino_build.bat` and `bin\marino_run.bat` the same way.
