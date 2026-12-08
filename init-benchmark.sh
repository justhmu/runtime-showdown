#!/usr/bin/env bash

# Raise the system-wide soft and hard limit on max files
sudo launchctl limit maxfiles 65536 200000

# Raise the max file limit for the active terminal session
ulimit -n 65536
