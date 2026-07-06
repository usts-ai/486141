export interface Creator {
  id: string;
  name: string;
  avatar: string;
  viewers: number;
  gifts: number;
  isLive: boolean;
}

export interface Gift {
  id: string;
  name: string;
  price: number;
  emoji: string;
  color: string;
}

export interface ChatMessage {
  id: string;
  user: string;
  message: string;
  isCreator?: boolean;
  isGift?: boolean;
}

export interface LiveBattle {
  id: string;
  creator1: Creator;
  creator2: Creator;
  timeLeft: string;
  totalViewers: number;
  score1: number;
  score2: number;
  thumbnail1: string;
  thumbnail2: string;
}

export const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Battles', href: '#battles' },
  { label: 'Cadeaux', href: '#cadeaux' },
  { label: 'Chat', href: '#chat' },
  { label: 'Lives', href: '#lives' },
];

export const CREATORS: Creator[] = [
  {
    id: '1',
    name: 'Luna Velvet',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=face',
    viewers: 4820,
    gifts: 12450,
    isLive: true,
  },
  {
    id: '2',
    name: 'Nova Blaze',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    viewers: 3910,
    gifts: 9870,
    isLive: true,
  },
  {
    id: '3',
    name: 'Scarlet Rose',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
    viewers: 2150,
    gifts: 5430,
    isLive: false,
  },
  {
    id: '4',
    name: 'Phoenix Storm',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face',
    viewers: 1780,
    gifts: 3210,
    isLive: true,
  },
];

export const GIFTS: Gift[] = [
  { id: '1', name: 'Cœur', price: 0.01, emoji: '❤️', color: '#FF4081' },
  { id: '2', name: 'Étoile', price: 1, emoji: '⭐', color: '#FFD700' },
  { id: '3', name: 'Diamant', price: 10, emoji: '💎', color: '#40E0D0' },
  { id: '4', name: 'Couronne', price: 50, emoji: '👑', color: '#7B1FA2' },
  { id: '5', name: 'Fusée', price: 100, emoji: '🚀', color: '#007BFF' },
  { id: '6', name: 'Légende', price: 500, emoji: '🔥', color: '#FF6600' },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  { id: '1', user: 'Spectateur42', message: 'Quelle battle incroyable ce soir !' },
  { id: '2', user: 'Luna Velvet', message: 'Merci pour votre soutien, vous êtes incroyables !', isCreator: true },
  { id: '3', user: 'FanDuLive', message: 'a envoye un Diamant 💎', isGift: true },
  { id: '4', user: 'Nova Blaze', message: 'On ne lâche rien, la battle continue !', isCreator: true },
  { id: '5', user: 'MaxViewer', message: 'Team Luna jusqu\'au bout !' },
  { id: '6', user: 'Sophie_L', message: 'a envoyé une Couronne 👑', isGift: true },
];

export const FEATURED_BATTLE: LiveBattle = {
  id: 'battle-1',
  creator1: CREATORS[0],
  creator2: CREATORS[1],
  timeLeft: '12:34',
  totalViewers: 8730,
  score1: 6240,
  score2: 5890,
  thumbnail1: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop',
  thumbnail2: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop',
};

export const STATS = [
  { label: 'Lives actifs', value: '128', suffix: '+' },
  { label: 'Spectateurs', value: '45K', suffix: '' },
  { label: 'Cadeaux envoyés', value: '2.4M', suffix: '' },
  { label: 'Créateurs', value: '890', suffix: '+' },
];
