export interface Emotion {
  label: string;
  confidence: number;
}

export interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  emotions?: Emotion[];
}

export type ChatMessage = Message;

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  messageCount: number;
  inputValue: string;
}

export interface PromptInputProps {
  onSubmit: (message: string) => void;
  disabled?: boolean;
  placeholder?: string;
}
