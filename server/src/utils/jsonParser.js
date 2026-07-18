export const parseAIResponse =
  (responseText) => {

    try {

      // Remove markdown
      const cleanedText =
        responseText
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

      return JSON.parse(
        cleanedText
      );

    } catch (error) {

      console.log(
        "JSON Parse Error:"
      );

      console.log(error.message);

      console.log(
        "AI RESPONSE:"
      );

      console.log(responseText);

      return null;
    }
  };