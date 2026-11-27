import { supabase } from '../supabase/client';
import {
  ChatMessage,
  SendTextMessageParams,
  SendLovePopParams,
  SendGameInviteParams,
  MessageReaction,
  PartnerPresence,
} from './types';

class ChatService {
  private activeChannel: any = null;

  /**
   * Subscribe to real-time chat messages and presence for a couple.
   */
  subscribeToCoupleChat(
    coupleId: string,
    currentUserId: string,
    onMessageReceived: (message: ChatMessage) => void,
    onReactionReceived: (reaction: MessageReaction) => void,
    onTypingStatus: (isTyping: boolean) => void,
    onPresenceChange?: (presence: PartnerPresence) => void
  ) {
    if (this.activeChannel) {
      supabase.removeChannel(this.activeChannel);
    }

    const channelName = `couple-chat:${coupleId}`;
    this.activeChannel = supabase.channel(channelName, {
      config: {
        broadcast: { ack: true },
        presence: { key: currentUserId },
      },
    });

    // 1. Listen for new messages inserted in DB
    this.activeChannel.on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'messages',
        filter: `couple_id=eq.${coupleId}`,
      },
      (payload: any) => {
        const row = payload.new;
        const formattedMessage: ChatMessage = {
          id: row.id,
          coupleId: row.couple_id,
          senderId: row.sender_id,
          messageType: row.message_type,
          content: row.content,
          mediaUrl: row.media_url,
          mediaDuration: row.media_duration,
          metadata: row.metadata || {},
          status: row.status,
          replyToId: row.reply_to_id,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
          reactions: [],
        };
        onMessageReceived(formattedMessage);
      }
    );

    // 2. Listen for message reactions
    this.activeChannel.on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'message_reactions',
      },
      (payload: any) => {
        const row = payload.new;
        onReactionReceived({
          id: row.id,
          messageId: row.message_id,
          userId: row.user_id,
          reaction: row.reaction,
          createdAt: row.created_at,
        });
      }
    );

    // 3. Listen for broadcast typing events
    this.activeChannel.on('broadcast', { event: 'typing' }, (payload: any) => {
      if (payload.payload?.userId !== currentUserId) {
        onTypingStatus(Boolean(payload.payload?.isTyping));
      }
    });

    // 4. Presence tracking
    this.activeChannel.on('presence', { event: 'sync' }, () => {
      const state = this.activeChannel.presenceState();
      const partnerPresent = Object.keys(state).some(
        (userId) => userId !== currentUserId
      );
      if (onPresenceChange) {
        onPresenceChange({
          userId: 'partner',
          isOnline: partnerPresent,
          lastSeen: new Date().toISOString(),
        });
      }
    });

    this.activeChannel.subscribe(async (status: string) => {
      if (status === 'SUBSCRIBED') {
        await this.activeChannel.track({
          online_at: new Date().toISOString(),
        });
      }
    });

    return () => {
      if (this.activeChannel) {
        supabase.removeChannel(this.activeChannel);
        this.activeChannel = null;
      }
    };
  }

  /**
   * Broadcast typing status to partner.
   */
  broadcastTyping(coupleId: string, userId: string, isTyping: boolean) {
    if (this.activeChannel) {
      this.activeChannel.send({
        type: 'broadcast',
        event: 'typing',
        payload: { userId, isTyping },
      });
    }
  }

  /**
   * Fetch recent messages history with reactions.
   */
  async getMessages(coupleId: string, limit = 50): Promise<ChatMessage[]> {
    const { data: messages, error } = await supabase
      .from('messages')
      .select(`
        *,
        reactions:message_reactions(*)
      `)
      .eq('couple_id', coupleId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !messages) return [];

    return messages.map((m: any) => ({
      id: m.id,
      coupleId: m.couple_id,
      senderId: m.sender_id,
      messageType: m.message_type,
      content: m.content,
      mediaUrl: m.media_url,
      mediaDuration: m.media_duration,
      metadata: m.metadata || {},
      status: m.status,
      replyToId: m.reply_to_id,
      reactions: (m.reactions || []).map((r: any) => ({
        id: r.id,
        messageId: r.message_id,
        userId: r.user_id,
        reaction: r.reaction,
        createdAt: r.created_at,
      })),
      createdAt: m.created_at,
      updatedAt: m.updated_at,
    }));
  }

  /**
   * Send a text message.
   */
  async sendTextMessage(params: SendTextMessageParams): Promise<ChatMessage | null> {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        couple_id: params.coupleId,
        sender_id: params.senderId,
        message_type: 'text',
        content: params.content,
        reply_to_id: params.replyToId || null,
        status: 'sent',
      })
      .select()
      .single();

    if (error || !data) return null;

    return {
      id: data.id,
      coupleId: data.couple_id,
      senderId: data.sender_id,
      messageType: data.message_type,
      content: data.content,
      mediaUrl: data.media_url,
      mediaDuration: data.media_duration,
      metadata: data.metadata || {},
      status: data.status,
      replyToId: data.reply_to_id,
      reactions: [],
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  /**
   * Send an interactive animated Love Pop.
   */
  async sendLovePop(params: SendLovePopParams): Promise<ChatMessage | null> {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        couple_id: params.coupleId,
        sender_id: params.senderId,
        message_type: 'love_pop',
        content: params.message || 'Sent you an intimate Love Pop! 💖',
        metadata: { popType: params.popType },
        status: 'sent',
      })
      .select()
      .single();

    if (error || !data) return null;

    return {
      id: data.id,
      coupleId: data.couple_id,
      senderId: data.sender_id,
      messageType: 'love_pop',
      content: data.content,
      metadata: data.metadata || {},
      status: data.status,
      reactions: [],
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  /**
   * Send a game invitation directly into chat.
   */
  async sendGameInvite(params: SendGameInviteParams): Promise<ChatMessage | null> {
    const { data, error } = await supabase
      .from('messages')
      .insert({
        couple_id: params.coupleId,
        sender_id: params.senderId,
        message_type: 'game_invite',
        content: `Challenged you to a game of ${params.gameTitle}! 🎮`,
        metadata: {
          gameId: params.gameId,
          gameTitle: params.gameTitle,
          gameRoute: params.gameRoute,
          gameIcon: params.gameIcon,
        },
        status: 'sent',
      })
      .select()
      .single();

    if (error || !data) return null;

    return {
      id: data.id,
      coupleId: data.couple_id,
      senderId: data.sender_id,
      messageType: 'game_invite',
      content: data.content,
      metadata: data.metadata || {},
      status: data.status,
      reactions: [],
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }

  /**
   * React to a message (toggle).
   */
  async addReaction(messageId: string, userId: string, reaction: string) {
    const { error } = await supabase.from('message_reactions').insert({
      message_id: messageId,
      user_id: userId,
      reaction,
    });
    return !error;
  }

  /**
   * Mark messages as read.
   */
  async markAsRead(coupleId: string, currentUserId: string) {
    await supabase
      .from('messages')
      .update({ status: 'read' })
      .eq('couple_id', coupleId)
      .neq('sender_id', currentUserId)
      .neq('status', 'read');
  }
}

export const chatService = new ChatService();
