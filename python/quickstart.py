import os

from openai import OpenAI


client = OpenAI(
    api_key=os.environ["NEXTOKEN_API_KEY"],
    base_url="https://api.nextoken.biz/v1",
)

response = client.chat.completions.create(
    model="nex-pro",
    messages=[{"role": "user", "content": "Say hello in one sentence."}],
)

print(response.choices[0].message.content)
