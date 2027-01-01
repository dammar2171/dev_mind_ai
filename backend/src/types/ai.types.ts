// ai.types.ts
export type ChatMessage = { role: "user" | "assistant"; content: string };

export interface AIProvider {
  generate(model: string, messages: ChatMessage[]): Promise<string>;
}