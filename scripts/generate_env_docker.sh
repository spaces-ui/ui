#!/bin/bash

rm -f .env.docker
touch .env.docker

# Prints the dependency version as a string like: '└─ @playwright/test@npm:1.44.1'
YARN_INFO_OUTPUT=$(yarn info @playwright/test --all --name-only);

# Splits the string by the delimiter and takes the right part.
#
# In JavaScript it would look like this:
#
# ```js
# const PLAYWRIGHT_VERSION = '└─ @playwright/test@npm:1.44.1'.split(':')[1];
# ```
PLAYWRIGHT_VERSION=$(echo $YARN_INFO_OUTPUT | cut -f 2 -d :);

# see https://github.com/microsoft/playwright/blob/main/utils/docker/Dockerfile.noble
echo "IMAGE=mcr.microsoft.com/playwright:v${PLAYWRIGHT_VERSION}-noble" >> .env.docker;


while getopts "ur:" option; do
   case "$option" in
       u)
        echo "UPDATE_SNAPSHOTS_FLAG=-u" >> .env.docker
        ;;
       r)
        # lets you override the argument for the node --run command
        echo "RUN_SCRIPT_COMMAND=${OPTARG}" >> .env.docker
        ;;
   esac
done
