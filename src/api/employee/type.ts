import type { MetaRequest } from "@/common/types/meta";

export interface IEmployee {
  id: string;
  name: string;
  phone: string;
  image: string;
  division: {
    id: string;
    name: string;
  };
  position: string;
}

export type PayloadEmployee = Partial<IEmployee>

export type QueryEmployee = MetaRequest<IEmployee>
