export interface Message {
  id: string;
  role: 'user' | 'model';
  content: string;
  metadata?: {
    location: string;
    time: string;
    temp: string;
  };
}

export interface ChatState {
  messages: Message[];
  location: string;
  time: Date;
  temp: number;
}
