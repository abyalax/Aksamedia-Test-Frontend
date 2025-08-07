import type { MetaRequest } from "@/common/types/meta"

export interface IDivision {
  id: string
  name: string
}

export type PayloadDivision = Partial<IDivision>

export type QueryEmployee = MetaRequest<IDivision>
