
import { ReactNode } from 'react';

export enum Sender {
  User = 'user',
  Bot = 'bot',
}

export interface Message {
  id: string;
  text: string;
  sender: Sender;
}

export interface User {
  username: string;
}

export enum SCMStageEnum {
  PLANNING = 'Planning',
  SOURCING = 'Sourcing',
  MANUFACTURING = 'Manufacturing',
  DELIVERY = 'Delivery & Logistics',
  RETURNS = 'Returns & Service',
}

export interface SCMStage {
  id: SCMStageEnum;
  name: string;
  description: string;
  icon: ReactNode;
}
