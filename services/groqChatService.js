import axios from 'axios';

export default async function groq(messages) {
  const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
  const DEFAULT_MODEL = "llama-3.1-8b-instant";
  const apiKey = process.env.EXPO_PUBLIC_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("找不到 Groq API Key，請檢查環境變數設定。");
  }

  try {
    const { data } = await axios.post(
      GROQ_URL,
      { 
        model: DEFAULT_MODEL, 
        messages: messages 
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 120_000,
      }
    );

    // 回傳 API 解析後的助理回傳文字
    return data.choices[0].message.content;
  } catch (error) {
    console.error("Groq API 呼叫失敗:", error);
    throw error; // 把錯誤丟給前端 UI 去捕捉並顯示
  }
}