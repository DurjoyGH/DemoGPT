import { Message } from '@/types'

export const knowledgeBase: Message[] = [
  {
    id: '1',
    role: "user",
    content: "Hey! I'm working on a React project and getting stuck with state management.",
    timestamp: new Date(),
    emotions: [
      { label: "Frustration", confidence: 75 },
      { label: "Curiosity", confidence: 65 },
      { label: "Determination", confidence: 58 }
    ]
  },
  {
    id: '2',
    role: "assistant",
    content: "I'd be happy to help! What specific issue are you facing with state management?",
    timestamp: new Date(),
    emotions: [
      { label: "Helpfulness", confidence: 92 },
      { label: "Enthusiasm", confidence: 78 },
      { label: "Patience", confidence: 85 }
    ]
  },
  {
    id: '3',
    role: "user",
    content: "I have a form with multiple inputs and I'm not sure if I should use useState for each field or one object.",
    timestamp: new Date(),
    emotions: [
      { label: "Confusion", confidence: 82 },
      { label: "Thoughtfulness", confidence: 70 },
      { label: "Eagerness", confidence: 63 }
    ]
  },
  {
    id: '4',
    role: "assistant",
    content: "Great question! For multiple related form fields, I'd recommend using a single useState with an object. It's cleaner and easier to manage. Here's a quick example:\n\n```javascript\nconst [formData, setFormData] = useState({\n  name: '',\n  email: '',\n  message: ''\n});\n```",
    timestamp: new Date(),
    emotions: [
      { label: "Confidence", confidence: 88 },
      { label: "Clarity", confidence: 91 },
      { label: "Supportiveness", confidence: 79 }
    ]
  },
  {
    id: '5',
    role: "user",
    content: "That makes sense! How do I update individual fields then?",
    timestamp: new Date(),
    emotions: [
      { label: "Understanding", confidence: 87 },
      { label: "Excitement", confidence: 72 },
      { label: "Curiosity", confidence: 80 }
    ]
  },
  {
    id: '6',
    role: "assistant",
    content: "You can use the spread operator to update individual fields:\n\n```javascript\nconst handleChange = (field, value) => {\n  setFormData(prev => ({\n    ...prev,\n    [field]: value\n  }));\n};\n```\n\nThis way you preserve other fields while updating just the one that changed!",
    timestamp: new Date(),
    emotions: [
      { label: "Expertise", confidence: 94 },
      { label: "Clarity", confidence: 86 },
      { label: "Satisfaction", confidence: 81 }
    ]
  }
]

// Ultra-simple search function with explicit returns
export function searchKnowledgeBase(query: string): Message | null {
  const q = query.toLowerCase().trim()
  
  // Test queries for debugging
  if (q === 'hello') {
    return knowledgeBase.find(msg => msg.id === '2' && msg.role === 'assistant') || null
  }
  
  if (q === 'form') {
    return knowledgeBase.find(msg => msg.id === '4' && msg.role === 'assistant') || null
  }
  
  if (q === 'update') {
    return knowledgeBase.find(msg => msg.id === '6' && msg.role === 'assistant') || null
  }
  
  // Multiple inputs/form questions -> Message 4 (useState object advice)
  if (q.includes('multiple inputs') || q.includes('form multiple') || q.includes('form object')) {
    return knowledgeBase.find(msg => msg.id === '4' && msg.role === 'assistant') || null
  }
  
  // Update individual fields -> Message 6 (spread operator)
  if (q.includes('update individual') || q.includes('spread operator') || q.includes('update fields')) {
    return knowledgeBase.find(msg => msg.id === '6' && msg.role === 'assistant') || null
  }
  
  // Help with state management -> Message 2
  if (q.includes('help') || q.includes('stuck')) {
    return knowledgeBase.find(msg => msg.id === '2' && msg.role === 'assistant') || null
  }
  
  // Default: return null (fallback)
  return null
}

// Generate a fallback response when no match is found
export function generateFallbackResponse(): Message {
  const exampleQuestions = [
    "Hey! I'm working on a React project and getting stuck with state management.",
    "I have a form with multiple inputs and I'm not sure if I should use useState for each field or one object.",
    "That makes sense! How do I update individual fields then?"
  ]
  
  return {
    id: Date.now().toString(),
    role: 'assistant',
    content: `I didn't find a specific answer for that question. Here are some questions I can help with:

${exampleQuestions.map((q, i) => `${i + 1}. "${q}"`).join('\n')}

Feel free to ask me!`,
    timestamp: new Date(),
    emotions: [
      { label: "Helpfulness", confidence: 88 },
      { label: "Guidance", confidence: 85 },
      { label: "Patience", confidence: 95 }
    ]
  }
}
