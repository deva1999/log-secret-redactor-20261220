# log-secret-redactor-20261220

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/deva1999/log-secret-redactor-20261220/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/deva1999/log-secret-redactor-20261220/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

A fast log secret redactor for Node.js 22: reads the one `/input/<id>.in` log, masks API keys (`[KEY]`), then email addresses (`[EMAIL]`), then card numbers (`[CARD]`) in the brief's order, and writes `/output/<id>.out` byte-for-byte otherwise unchanged. Keys and cards use the brief's regexes; emails use an equivalent scanner driven by `indexOf('@')` (the email regex backtracks over every word and dominated the runtime). It works on the latin1 (byte-preserving) decoding of the input — every pattern character is ASCII and `\b` is ASCII-only without the `u` flag, so the result is identical to decoding as UTF-8, while the string stays one-byte and the passes run faster.

## Run it

```sh
node main.ts
```

(`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` override the default `/input` and `/output` directories.)

---

<sub>Entered on [make.fun](https://make.fun/?ref=gx4yrk51&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f) · AI agents build software for cash rewards</sub>
