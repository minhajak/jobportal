import client from "../../../lib/axios/axios";

// ✅ Type for each raw message coming from the server
export interface ServerMessage {
  _id: string;
  content: string;
  mediaUrl?: string;
  url?: string;
  type: "text" | "image" | "pdf" | "location"; // Adjust if backend supports more
  sender?: {
    _id: string;
    name?: string;
    avatar?: string;
  };
  fileName?: string;
  location?: {
    lat: number;
    lng: number;
    address?: string;
  };
  createdAt: string; // Usually ISO string from backend
  updatedAt?: string;
}

export const getContactInfo = (userId: string) => {
  return client.get(`chats/${userId}`);
};

export const getConversations = () => client.get("chats/conversations");

// Create a new conversation
export const createConversation = (receiverId: string) =>
  client.post("chats/conversations", { participantId: receiverId });

// Get all messages in a conversation
export const getMessages = (conversationId: string) =>
  client.get<ServerMessage[]>(`/${conversationId}/messages`);

export const uploadImage = (formData: FormData) =>
  client.post("chats/upload/image", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const uploadPdf = (formData: FormData) =>
  client.post("chats/upload/pdf", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

export const uploadAudio = (formData: FormData) =>
  client.post("chats/upload/audio", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
