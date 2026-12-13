# Sign-Up Parity Review

**Source:** [Pesapal Sign-Up](https://developer.pesapal.com/sign-up)
**Local route:** `/sign-up`
**Inventory:** `docs/signup-content-inventory.md`

- Preserved the User Registration heading and six required fields in source order.
- The local page does not collect credentials or submit a simulated registration. Its Register action opens the official Pesapal sign-up form.
- `/sign-up` and its stylesheet returned HTTP 200 on port 8001. Corrected 390-pixel mobile emulation shows no page overflow. `server.py` compiled and `git diff --check` passed.
