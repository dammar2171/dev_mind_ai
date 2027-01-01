import { api } from "./api";

export type ConversationStatus = "ACTIVE" | "ARCHIVED";
export type ConversationPreset = "GENERAL" | "CODING" | "DEBUGGING";
export type MessageRole = "USER" | "ASSISTANT" | "SYSTEM";
export type MessageStatus = "PENDING" | "COMPLETED" | "FAILED";

export type Conversation = {
  id: string;
  userId: string;
  defaultModelId: string | null;
  title: string;
  preset: ConversationPreset;
  status: ConversationStatus;
  createdAt: string;
  updatedAt: string;
};

export type ChatMessage = {
  id: string;
  conversationId: string;
  modelId: string | null;
  role: MessageRole;
  content: string;
  status: MessageStatus;
  metadata: unknown;
  createdAt: string;
  updatedAt: string;
};

export type ConversationWithMessages = Conversation & {
  messages: ChatMessage[];
};

export type CreateMessageResult = {
  userMessage: ChatMessage;
  assistantMessage: ChatMessage;
};

export function createConversation(input?: {
  title?: string;
  preset?: ConversationPreset;
  defaultModelId?: string | null;
}) {
  return api.post<Conversation>("/conversations", input ?? {});
}

export function getConversation(id: string) {
  return api.get<ConversationWithMessages>(`/conversations/${id}`);
}

export function createMessage(conversationId: string, content: string) {
  return api.post<CreateMessageResult>(`/conversations/${conversationId}/messages`, { content });
}
