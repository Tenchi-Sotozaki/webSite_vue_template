import type { AILayoutData } from '~/types';

export default defineEventHandler(async (event) => {
  const { url } = await readBody<{ url: string }>(event);
  const config = useRuntimeConfig();

  const response = await $fetch<{ choices: [{ message: { content: string } }] }>(
    'https://api.openai.com/v1/chat/completions',
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${config.openaiApiKey}`,
        'Content-Type': 'application/json',
      },
      body: {
        model: 'gpt-4o',
        max_tokens: 256,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: `Analyze this image and return ONLY a JSON object with these fields:
- col_span: number 3-12 (grid width, 12-column base)
- row_span: number 1-6 (grid height)
- margin_top: CSS value (e.g. "0", "2rem")
- margin_bottom: CSS value
- object_position: CSS object-position value (e.g. "center", "top", "50% 30%")
Respond with raw JSON only, no markdown.`,
              },
              { type: 'image_url', image_url: { url, detail: 'low' } },
            ],
          },
        ],
      },
    }
  );

  const raw = response.choices[0].message.content ?? '{}';
  const layout: AILayoutData = JSON.parse(raw);

  return { layout };
});
