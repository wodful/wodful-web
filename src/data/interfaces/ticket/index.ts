export interface ITicket {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  enabled: boolean;
  price: number;
  passFeeToAthlete?: boolean;
  feePercent?: number;
  athleteFeeAmount?: number;
  athleteTotal?: number;
  quantity: number;
  includesTshirt: boolean;
  inUse: number;
  subscriptions?: {
    id: string;
    nickname: string;
    responsibleName: string;
    status: 'APPROVED' | 'WAITING' | 'DECLINED';
  }[];
  category: {
    id: string;
    members: number;
    name: string;
  };
}

export interface TicketDTO {
  id?: string;
  name: string;
  description: string;
  startDate: Date | string;
  endDate: Date | string;
  price: number;
  quantity: number;
  categoryId: string;
  includesTshirt: boolean;
}
