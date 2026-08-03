# NexToken API examples

Minimal examples for the live, OpenAI-compatible [NexToken API](https://nextoken.biz).

## Get an API key

Create an account at [nextoken.biz/login.html](https://nextoken.biz/login.html), then export the key shown in the dashboard:

```bash
export NEXTOKEN_API_KEY="nex_live_..."
```

## Python

```bash
pip install openai
python python/quickstart.py
```

## JavaScript

```bash
npm install openai
node javascript/quickstart.mjs
```

The public model catalogue is available at [`GET /v1/models`](https://api.nextoken.biz/v1/models). See the [documentation](https://nextoken.biz/docs.html), [pricing](https://nextoken.biz/pricing.html), and [live status](https://nextoken.biz/status.html).

Never commit an API key. These examples read `NEXTOKEN_API_KEY` from the environment.
