# EMBERWILD validation

Verified during this build on 2026-12-01.

- Headless Google Chrome, 1280×800, loaded the local static server without JavaScript errors. Every observed request stayed on the local origin.
- Real keyboard movement and held E gathered wood and stone. Crafting the axe changed its inventory status. Further gathering earned a shelter and campfire; both rendered in the clearing. F consumed a berry.
- Advancing normal animation frames reached night with health 100, hunger 91, thirst 73 and warmth 100 near the fire. P paused the simulation; its displayed clock remained unchanged over three simulated seconds. Resume worked.
- The run reached day two, ended with 30 resources gathered, two refuges and score 130, then restarted successfully through the play-again button.
- Separate survival-rule assertions passed for recipe costs and construction, cooking raw food, eating meals, pond drinking, day-two animal escalation, fire recovery and axe combat.
- All four unedited JPEG screenshots decode at 1280×800 and are individually below 256 KiB. The cover shows the night camp, player, inventory, four meters and a prowler outside the light.
- The vendored dossier helper matches the kit byte for byte. All four game JavaScript modules passed Node syntax checks. The README's three badge URLs and competition links match the requirements template; the wallet claim matches the requested JSON object.
- Ran main.ts twice with /root/autodl-tmp/node22/bin/node (v22.21.1), separate MAKEFUN_OUTPUT_DIR directories and a 10-second timeout. Both exited successfully: 0.255 and 0.274 seconds. Each produced game/, screenshots/ and a 458450-byte dossier.json. diff -r reported no differences.

The packaging entrypoint exits; only the separate serve.ts starts a local server. No dependency installation or game build is needed. No public repository was created, no push was performed and no competition submission was sent.
