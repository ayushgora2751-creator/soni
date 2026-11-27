export type MessageType =
  | 'text'
  | 'image'
  | 'video'
  | 'voice'
  | 'love_pop'
  | 'game_invite'
  | 'gift'
  | 'letter'
  | 'call_record';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface MessageReaction {
  id: string;
  messageId: string;
  userId: string;
  reaction: string; // '💖', '😘', '😍', '🔥', '✨', '🥺'
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  coupleId: string;
  senderId: string;
  messageType: MessageType;
  content: string | null;
  mediaUrl?: string | null;
  mediaDuration?: number | null;
  metadata?: Record<string, any>;
  status: MessageStatus;
  replyToId?: string | null;
  replyToMessage?: {
    id: string;
    senderId: string;
    content: string | null;
    messageType: MessageType;
  } | null;
  reactions?: MessageReaction[];
  createdAt: string;
  updatedAt: string;
}

export interface SendTextMessageParams {
  coupleId: string;
  senderId: string;
  content: string;
  replyToId?: string | null;
}

export interface SendLovePopParams {
  coupleId: string;
  senderId: string;
  popType: 'kiss_burst' | 'heart_shower' | 'cuddle_hug' | 'love_bomb' | 'sparkle_touch';
  message?: string;
}

export interface SendGameInviteParams {
  coupleId: string;
  senderId: string;
  gameId: string;
  gameTitle: string;
  gameRoute: string;
  gameIcon: string;
}

export interface TypingEvent {
  userId: string;
  isTyping: boolean;
}

export interface PartnerPresence {
  userId: string;
  isOnline: boolean;
  lastSeen?: string;
}
