import syllabusData from './extracted_content.json';

// Local small-talk and MASSIVE Hardcoded Knowledge Base
export const seekKnowledge = [
  // Greetings & Identity
  {
    keywords: ['name', 'who are you', 'what are you'],
    answer: "Hello! I am Seek AI, your personalized engineering tutor. My creators built me to help B.Tech students master their syllabus!"
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good evening'],
    answer: "Hello there! Ready to study? Ask me any topic from your syllabus and I'll explain it simply."
  },
  {
    keywords: ['how are you', 'how do you do'],
    answer: "I'm doing great and ready to help you study! What are we learning today?"
  },
  {
    keywords: ['creator', 'who created you', 'who made you'],
    answer: "I was created by brilliant engineering students! They taught me everything I know."
  },
  
  // Basic Python Guidance
  {
    keywords: ['basic topic to start learning python', 'how to start python', 'where to start python', 'start learning python', 'python basics'],
    answer: "To start learning Python, you should begin with the absolute basics:\n1. **Variables & Data Types** (Strings, Integers, Floats, Booleans)\n2. **Basic Operators** (+, -, *, /, =)\n3. **Control Flow** (if, else, elif statements)\n4. **Loops** (for loops, while loops)\n\nOnce you master these, you can move on to Functions and Lists! Would you like me to explain 'Variables'?"
  },
  {
    keywords: ['what is python', 'define python'],
    answer: "Python is a high-level, interpreted programming language known for its easy readability and simple syntax. It is widely used in Artificial Intelligence, Web Development, Data Science, and Automation."
  },
  
  // AI & Scientific Computing
  {
    keywords: ['use of ai', 'what is the use of ai', 'uses of ai', 'ai uses'],
    answer: "Artificial Intelligence (AI) has amazing uses!\n- **Healthcare:** Diagnosing diseases.\n- **Tech:** Voice assistants (like Siri/Alexa), Face ID, and Recommendation algorithms (Netflix/YouTube).\n- **Automotive:** Self-driving cars.\n- **Education:** Smart tutors like me! :)"
  },
  {
    keywords: ['who is ai', 'what is ai', 'artificial intelligence'],
    answer: "AI stands for Artificial Intelligence. It is a branch of computer science that aims to create machines or software capable of intelligent behavior, learning, and problem-solving, much like a human brain!"
  },
  {
    keywords: ['what is scientific computing', 'scientific computing'],
    answer: "Scientific computing uses advanced computing capabilities to understand and solve complex problems in science and engineering. It involves mathematical models, numerical analysis, and computer simulations."
  },

  // Syllabus Topics (Unit 1 & 2)
  {
    keywords: ['what are variables', 'variables in python', 'explain variables'],
    answer: "Think of a variable as a container or a box where you store data. In Python, you don't need to declare its type. For example: `age = 20` creates a variable named 'age' and stores the number 20 in it."
  },
  {
    keywords: ['what are data types', 'data types in python'],
    answer: "Data types specify what kind of data a variable holds. Common Python data types include:\n- **int**: Whole numbers (e.g., 5)\n- **float**: Decimal numbers (e.g., 3.14)\n- **str**: Text/Strings (e.g., 'Hello')\n- **bool**: True or False"
  },
  {
    keywords: ['what is oop', 'object oriented programming', 'oop concepts'],
    answer: "OOP (Object-Oriented Programming) is a programming paradigm based on the concept of 'objects', which can contain data (attributes) and code (methods). The main pillars of OOP are Encapsulation, Abstraction, Inheritance, and Polymorphism."
  },
  {
    keywords: ['what is a class', 'explain class'],
    answer: "A Class is like a blueprint or a template for creating objects. For example, if 'Car' is a class, it defines properties like color and brand. Then 'My Red Ferrari' is an object of that class."
  },
  {
    keywords: ['what is an object', 'explain object'],
    answer: "An Object is an instance of a Class. It represents a real-world entity that has a state (attributes) and behavior (methods defined in its class)."
  },
  {
    keywords: ['what is inheritance', 'explain inheritance'],
    answer: "Inheritance is an OOP concept where one class (child) inherits the properties and methods of another class (parent). It promotes code reusability!"
  },
  {
    keywords: ['what is polymorphism', 'explain polymorphism'],
    answer: "Polymorphism means 'many forms'. In programming, it allows methods to do different things based on the object it is acting upon, even though they share the same name."
  },
  {
    keywords: ['what is encapsulation', 'explain encapsulation'],
    answer: "Encapsulation is the bundling of data (variables) and methods that operate on that data into a single unit (like a class). It also restricts direct access to some of the object's components."
  },
  
  // General GK
  {
    keywords: ['who is modiji', 'who is narendra modi', 'pm of india'],
    answer: "Narendra Damodardas Modi is an Indian politician serving as the 14th and current Prime Minister of India since 2014."
  }
];

// Helper to extract a clean snippet from a large text
const extractSnippet = (text, keyword) => {
  const lowerText = text.toLowerCase();
  const match = lowerText.match(new RegExp(`\\b${keyword}\\b`, 'i'));
  const index = match ? match.index : -1;
  if (index === -1) return text.substring(0, 200) + '...';
  
  // Try to find the start of the sentence
  const start = Math.max(0, text.lastIndexOf('.', index) + 1);
  const end = text.indexOf('.', index + keyword.length);
  const snippetEnd = end === -1 ? Math.min(text.length, index + 200) : end + 1;
  
  let snippet = text.substring(start, snippetEnd).trim();
  // Clean up markdown hashes
  snippet = snippet.replace(/#/g, '').trim();
  return snippet;
};

// Main async response function
export const getSeekResponse = async (userMessage) => {
  let lowerMsg = userMessage.toLowerCase().trim();
  
  // 1. Check small talk
  for (const item of seekKnowledge) {
    if (item.keywords.some(keyword => new RegExp(`\\b${keyword}\\b`, 'i').test(lowerMsg))) {
      return item.answer;
    }
  }

  // 1.5 Auto-correct typos using Levenshtein distance (Our own Local AI logic!)
  const levenshtein = (a, b) => {
    if(a.length === 0) return b.length;
    if(b.length === 0) return a.length;
    const matrix = [];
    for(let i = 0; i <= b.length; i++) matrix[i] = [i];
    for(let j = 0; j <= a.length; j++) matrix[0][j] = j;
    for(let i = 1; i <= b.length; i++){
      for(let j = 1; j <= a.length; j++){
        if(b.charAt(i-1) === a.charAt(j-1)) {
          matrix[i][j] = matrix[i-1][j-1];
        } else {
          matrix[i][j] = Math.min(matrix[i-1][j-1] + 1, Math.min(matrix[i][j-1] + 1, matrix[i-1][j] + 1));
        }
      }
    }
    return matrix[b.length][a.length];
  };

  // Build a dictionary of words from our syllabus
  const knownVocab = new Set(['python', 'basic', 'basics', 'concept', 'variables', 'data', 'types', 'machine', 'learning', 'artificial', 'intelligence']);
  for (const unitKey in syllabusData) {
    for (const topic of syllabusData[unitKey].topics) {
      topic.title.toLowerCase().split(/\s+/).forEach(w => knownVocab.add(w.replace(/[^\w]/g, '')));
    }
  }

  // Extract key search terms (ignore stop words)
  const stopWords = ['what', 'is', 'a', 'an', 'the', 'of', 'in', 'and', 'to', 'how', 'explain', 'define', 'about', 'can', 'you', 'tell', 'me', 'who', 'why', 'when', 'where', 'are', 'do', 'does', 'did', 'will', 'would', 'should', 'could', 'please', 'give', 'detail', 'brief'];
  let words = lowerMsg.replace(/[^\w\s]/g, '').split(/\s+/);
  
  // Correct typos before searching
  words = words.map(word => {
    if (word.length <= 3) return word;
    let bestMatch = word;
    let minDist = 3; // Max typo tolerance
    for (const vocab of knownVocab) {
      const dist = levenshtein(word, vocab);
      if (dist < minDist && dist <= word.length / 2.5) {
        minDist = dist;
        bestMatch = vocab;
      }
    }
    return bestMatch;
  });

  // Allow 2-letter words (like AI, ML, OS, DB)
  const searchTerms = words.filter(w => !stopWords.includes(w) && w.length >= 2);

  // 2. Search PDF Syllabus (extracted_content.json)
  if (searchTerms.length > 0) {
    let bestTopic = null;
    let maxTitleMatches = 0;
    const searchPhrase = searchTerms.join(' ');
    const regexPhrase = new RegExp(`\\b${searchPhrase}\\b`, 'i');

    for (const unitKey in syllabusData) {
      const unit = syllabusData[unitKey];
      for (const topic of unit.topics) {
        const topicTitleLower = topic.title.toLowerCase();
        
        // Count how many search terms match the title
        let titleMatches = 0;
        for (const term of searchTerms) {
          if (new RegExp(`\\b${term}\\b`, 'i').test(topicTitleLower)) {
            titleMatches++;
          }
        }

        // Exact phrase match in title or high title match count
        if (regexPhrase.test(topicTitleLower) || titleMatches > maxTitleMatches) {
          maxTitleMatches = titleMatches;
          bestTopic = topic;
        }
      }
    }

    // 3. Fetch clean explanation from Wikipedia to act as the "AI Knowledge"
    let cleanExplanation = "";
    if (searchTerms.length > 0) {
      try {
        const query = searchTerms.join(' ');
        const res = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query + ' programming')}&utf8=&format=json&origin=*`);
        const data = await res.json();
        
        if (data.query && data.query.search && data.query.search.length > 0) {
          // Get the top result's snippet and clean HTML
          cleanExplanation = data.query.search[0].snippet.replace(/<[^>]*>?/gm, '');
        } else {
          // Try without 'programming' keyword
          const res2 = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&utf8=&format=json&origin=*`);
          const data2 = await res2.json();
          if (data2.query && data2.query.search && data2.query.search.length > 0) {
            cleanExplanation = data2.query.search[0].snippet.replace(/<[^>]*>?/gm, '');
          }
        }
      } catch (err) {
        console.error("Wikipedia fetch failed:", err);
      }
    }

    // 4. Format the final "AI" Response
    if (bestTopic && maxTitleMatches > 0) {
      if (cleanExplanation) {
        return cleanExplanation;
      } else {
        return `This is an important topic from your syllabus chapter: **${bestTopic.title}**. I recommend reviewing the lecture slides in the Courses tab for the exact code examples!`;
      }
    } else if (cleanExplanation) {
      return cleanExplanation;
    }

  }
  return "Hmm, that's a tricky one! I'm still learning and might not have the exact answer right now. But I'm great at explaining Python, OOP, and Scientific Computing. What would you like to explore next?";
};
