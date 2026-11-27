import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../../../services/supabase/client';
import { Couple, Profile, CoupleInvitation } from '../../../types/common';
import { useAuth } from '../../auth/providers/AuthProvider';
import { API_CONFIG } from '../../../constants/config';
import { daysTogether, daysUntilNextAnniversary } from '../../../utils/date';

interface CoupleContextType {
  couple: Couple | null;
  partner: Profile | null;
  invitation: CoupleInvitation | null;
  isConnected: boolean;
  daysCount: number;
  anniversaryCountdown: number;
  anniversaryDate: string;
  createInvitation: () => Promise<string>;
  joinWithCode: (code: string) => Promise<{ success: boolean; error?: string }>;
  bondWithPartner: (code: string, partnerName?: string, customAnniversary?: string) => Promise<{ success: boolean; days: number }>;
  setAnniversary: (date: string) => void;
  disconnectCouple: () => Promise<void>;
  sendHeartPulse: () => void;
}

const CoupleContext = createContext<CoupleContextType>({} as CoupleContextType);

const DEMO_PARTNER: Profile = {
  id: 'usr-9999-8888-7777-6666',
  user_id: 'usr-9999-8888-7777-6666',
  display_name: 'Jordan',
  nickname: 'My Love',
  avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  birthday: '1997-09-21',
  anniversary: '2022-10-15',
  created_at: new Date().toISOString(),
};

const DEMO_COUPLE: Couple = {
  id: 'cpl-1234-5678-9012-3456',
  name: 'Alex & Jordan',
  anniversary: '2022-10-15',
  status: 'active',
  created_at: '2022-10-15T00:00:00Z',
};

export const CoupleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, profile } = useAuth();
  const [couple, setCouple] = useState<Couple | null>(null);
  const [partner, setPartner] = useState<Profile | null>(null);
  const [invitation, setInvitation] = useState<CoupleInvitation | null>(null);

  const isDemo = !API_CONFIG.supabaseUrl || API_CONFIG.supabaseUrl.includes('demo.supabase.co');

  useEffect(() => {
    if (isDemo && user) {
      setCouple(DEMO_COUPLE);
      setPartner(DEMO_PARTNER);
      return;
    }

    if (!user) {
      setCouple(null);
      setPartner(null);
      return;
    }

    fetchCoupleData();
  }, [user, isDemo]);

  const fetchCoupleData = async () => {
    if (!user) return;
    try {
      const { data: memberData } = await supabase
        .from('couple_members')
        .select('couple_id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (memberData?.couple_id) {
        const { data: coupleData } = await supabase
          .from('couples')
          .select('*')
          .eq('id', memberData.couple_id)
          .single();

        if (coupleData) setCouple(coupleData as Couple);

        const { data: partnerMember } = await supabase
          .from('couple_members')
          .select('user_id')
          .eq('couple_id', memberData.couple_id)
          .neq('user_id', user.id)
          .maybeSingle();

        if (partnerMember?.user_id) {
          const { data: partnerProfile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', partnerMember.user_id)
            .single();

          if (partnerProfile) setPartner(partnerProfile as Profile);
        }
      }
    } catch {}
  };

  const createInvitation = async (): Promise<string> => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = '';
    for (let i = 0; i < 8; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    if (isDemo) {
      return code;
    }

    if (!user || !couple) return code;

    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    await supabase.from('couple_invitations').insert({
      couple_id: couple.id,
      inviter_id: user.id,
      code,
      expires_at: expiresAt,
    });

    return code;
  };

  const joinWithCode = async (code: string) => {
    if (isDemo) {
      setCouple(DEMO_COUPLE);
      setPartner(DEMO_PARTNER);
      return { success: true };
    }

    if (!user) return { success: false, error: 'User not signed in' };

    try {
      const { data: invite, error } = await supabase
        .from('couple_invitations')
        .select('*')
        .eq('code', code.trim().toUpperCase())
        .eq('status', 'pending')
        .gt('expires_at', new Date().toISOString())
        .single();

      if (error || !invite) {
        return { success: false, error: 'Invalid or expired invitation code' };
      }

      await supabase.from('couple_members').insert({
        couple_id: invite.couple_id,
        user_id: user.id,
        role: 'partner',
      });

      await supabase
        .from('couple_invitations')
        .update({ status: 'accepted' })
        .eq('id', invite.id);

      await fetchCoupleData();
      return { success: true };
    } catch (e: any) {
      return { success: false, error: e.message || 'Failed to join' };
    }
  };

  const disconnectCouple = async () => {
    if (isDemo) {
      setCouple(null);
      setPartner(null);
      return;
    }
    if (!user || !couple) return;
    await supabase.from('couple_members').delete().eq('user_id', user.id);
    setCouple(null);
    setPartner(null);
  };

  const sendHeartPulse = () => {
    if (isDemo) return;
    if (!couple || !user) return;
    const channel = supabase.channel(`couple:${couple.id}`);
    channel.send({
      type: 'broadcast',
      event: 'heart_tap',
      payload: { senderId: user.id, timestamp: Date.now() },
    });
  };

  const bondWithPartner = async (
    code: string,
    partnerName?: string,
    customAnniversary?: string
  ): Promise<{ success: boolean; days: number }> => {
    const chosenAnniversary = customAnniversary || new Date().toISOString().split('T')[0];
    const bondedPartner: Profile = {
      ...DEMO_PARTNER,
      display_name: partnerName || 'Jordan',
      nickname: 'My Love',
      anniversary: chosenAnniversary,
    };

    const bondedCouple: Couple = {
      id: `cpl-${Date.now()}`,
      name: `${profile?.display_name || 'Alex'} & ${partnerName || 'Jordan'}`,
      anniversary: chosenAnniversary,
      status: 'active',
      created_at: new Date().toISOString(),
    };

    setCouple(bondedCouple);
    setPartner(bondedPartner);

    const calculatedDays = daysTogether(chosenAnniversary);

    if (!isDemo && user) {
      try {
        await supabase.from('couples').upsert({
          id: bondedCouple.id,
          name: bondedCouple.name,
          anniversary: chosenAnniversary,
          status: 'active',
        });
        await supabase.from('couple_members').upsert({
          couple_id: bondedCouple.id,
          user_id: user.id,
          role: 'creator',
        });
      } catch {}
    }

    return { success: true, days: calculatedDays };
  };

  const setAnniversary = (date: string) => {
    if (couple) {
      setCouple({ ...couple, anniversary: date });
    }
  };

  const anniversaryDate = couple?.anniversary || profile?.anniversary || '2022-10-15';
  const daysCount = daysTogether(anniversaryDate);
  const anniversaryCountdown = daysUntilNextAnniversary(anniversaryDate);

  return (
    <CoupleContext.Provider
      value={{
        couple,
        partner,
        invitation,
        isConnected: !!partner,
        daysCount,
        anniversaryCountdown,
        anniversaryDate,
        createInvitation,
        joinWithCode,
        bondWithPartner,
        setAnniversary,
        disconnectCouple,
        sendHeartPulse,
      }}
    >
      {children}
    </CoupleContext.Provider>
  );
};

export const useCouple = () => useContext(CoupleContext);
