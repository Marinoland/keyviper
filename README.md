# Key Viper

Key Viper stores passwords in an encrypted vault. You can keep that vault on this device or in a Google Drive file named `passwords.keyviper`. Google receives the encrypted file, not the vault password.

## Building

This repository describes the application. It does not contain a native toolkit. [Marino Framework](https://github.com/Marinoland/marino-framework) reads `keyviper.mfproj` and builds the Linux, Windows, Android, and Web applications from these files. Clone that repository and set `MARINO_FRAMEWORK_HOME` to it.

From the framework directory:

```sh
./bin/marino build "$HOME/code/marino_apps/keyviper" linux
./bin/marino run "$HOME/code/marino_apps/keyviper" linux
```

Use `windows`, `android`, or `web` in place of `linux`. On Windows, run `bin\marino.bat build` and `bin\marino.bat run` the same way.
