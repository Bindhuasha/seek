// Mock AI Engine for "Seek"

export const askSeekAI = async (query, context = null) => {
  // Simulate network delay for AI thinking
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const q = query.toLowerCase();

  // 1. Context-Aware Mode (Invoked from a specific topic page)
  if (context) {
    const cleanContext = context.replace(/#/g, '').replace(/\*/g, '').trim();
    const sentences = cleanContext.split(/(?<=[.?!])\s+/);
    
    // Polite handlers
    if (q.includes("thank") || q.includes("ok") || q.includes("got it") || q.includes("understood")) {
      return `You're very welcome! I'm glad I could help. Let me know if you have any other doubts as you continue reading!`;
    }

    // Dynamic Keyword Matching Algorithm
    const ignoreWords = ['what', 'is', 'the', 'a', 'an', 'how', 'why', 'explain', 'tell', 'me', 'about', 'can', 'you', 'give', 'example', 'does', 'mean', 'in', 'of', 'for', 'to', 'and'];
    const queryWords = q.split(/[\s?.,]+/).filter(w => w.length > 2 && !ignoreWords.includes(w));
    
    let matchedSentence = null;
    if (queryWords.length > 0) {
      // Find the first sentence in the context that contains one of the key words
      matchedSentence = sentences.find(s => 
        queryWords.some(qw => s.toLowerCase().includes(qw))
      );
    }

    if (matchedSentence) {
      return `Great question! Based on what you are reading:\n\n*"${matchedSentence.trim()}"*\n\nTo put it briefly: It is a key part of this concept. Understanding this helps you grasp the bigger picture of the topic!`;
    }

    if (q.includes("example") || q.includes("give me an example") || q.includes("real world")) {
      return `Absolutely! Imagine you are building a simulation or analyzing data. You would use these exact methods to model real-world behavior inside a computer. It makes complex problems much easier to solve!`;
    }

    if (q.includes("explain") || q.includes("what does this mean") || q.includes("don't understand") || q.includes("confused") || q.includes("summary")) {
      const relevantSnippet = sentences.length > 2 ? `${sentences[1]} ${sentences[2]}` : sentences[0];
      return `Sure! Let's break down the core idea. The text mentions:\n\n*"${relevantSnippet.trim()}"*\n\nIn simple terms, this is the foundational concept of the topic. Rather than doing everything manually, this approach automates and simplifies the process. Does that make more sense?`;
    }
    
    return `Looking closely at this topic, the core idea is: "${sentences[0]}"\n\nIf you have a doubt about a specific word or bullet point on this page, try asking me about it directly!`;
  }

  // 2. Global Mode (Invoked from the main Seek tab)
  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return "Hello there! I am Seek, your personal AI. I have read all your course PDFs and materials. What would you like to learn today?";
  } 
  
  if (q.includes("who are you") || q.includes("seek")) {
    return "I am Seek, an AI assistant trained specifically on your curriculum. I analyze your PDFs to give you instant answers. Try asking me 'What is Python?' or 'Explain variables'.";
  }

  if (q.includes("python") || q.includes("what is python")) {
    return "From your course materials: Python is a high-level, interpreted programming language known for its readability and huge ecosystem. It is heavily used in scientific computing and data science.";
  }
  
  if (q.includes("variable") || q.includes("data type")) {
    return "According to Unit 1: Variables in Python do not need explicit type declaration. They are created the moment you first assign a value to them. Standard types include integers, floats, strings, and booleans.";
  }

  // Fallback
  return "I searched your course PDFs but couldn't find a direct answer. Could you rephrase your question? Try asking about Python, Scientific Computing, or Variables.";
};
