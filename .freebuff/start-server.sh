#!/bin/bash
export PATH="/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export HOME="/Users/dipadevice"
export NODE_ENV="production"
cd /Users/dipadevice/Documents/Claude_Code/new-resources-component
exec /usr/local/bin/node node_modules/next/dist/bin/next start -p 3000
