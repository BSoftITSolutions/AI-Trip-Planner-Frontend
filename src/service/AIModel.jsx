const BACKEND_URL = "http://localhost:3001";

export const chatSession = {
  sendMessage: async (prompt) => {
    const response = await fetch(`${BACKEND_URL}/api/generate-trip`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error("AI backend unavailable");
    }

    const data = await response.json();

    return {
      response: {
        text: () => data.text,
      },
      source: data.source,
    };
  },
};
