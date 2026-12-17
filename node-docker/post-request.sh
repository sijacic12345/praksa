#!/bin/bash
echo "Device(POST):"
curl -s -X POST http://localhost:8000/api/devices \
-H 'content-type:application/json' \
-d '{"device_id":"uredjaj_3","device_secret":"secret_3","name":"temp_sensor_1","public_key":"-----BEGIN PUBLIC KEY-----\nMCowBQYDK2VwAyEAGYkPA3gw3Ceo3TSsyygMYg6kmGjKYS4e30h8lazgrQc=\n-----END PUBLIC KEY-----"}'
echo -e "\n"
