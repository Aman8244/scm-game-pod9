
import React from 'react';
import type { SCMStage } from './types';
import { SCMStageEnum } from './types';
import { PlanningIcon, SourcingIcon, ManufacturingIcon, DeliveryIcon, ReturnsIcon } from './components/Icons';

export const SCM_STAGES: SCMStage[] = [
  {
    id: SCMStageEnum.PLANNING,
    name: 'Planning',
    description: 'Forecast demand and plan production.',
    icon: <PlanningIcon className="w-5 h-5 mr-3" />,
  },
  {
    id: SCMStageEnum.SOURCING,
    name: 'Sourcing',
    description: 'Find suppliers and procure raw materials.',
    icon: <SourcingIcon className="w-5 h-5 mr-3" />,
  },
  {
    id: SCMStageEnum.MANUFACTURING,
    name: 'Manufacturing',
    description: 'Produce, test, and package the final product.',
    icon: <ManufacturingIcon className="w-5 h-5 mr-3" />,
  },
  {
    id: SCMStageEnum.DELIVERY,
    name: 'Delivery & Logistics',
    description: 'Manage orders, warehousing, and transportation.',
    icon: <DeliveryIcon className="w-5 h-5 mr-3" />,
  },
  {
    id: SCMStageEnum.RETURNS,
    name: 'Returns & Service',
    description: 'Handle returns, repairs, and customer support.',
    icon: <ReturnsIcon className="w-5 h-5 mr-3" />,
  },
];

export const BOT_GREETING = "Hello! I'm ChainMaster, your guide to the world of Supply Chain Management. Let's play a game to learn the ropes. Select a stage from the left to begin, or ask me a question!";
