import {Entity, model, property} from '@loopback/repository';

@model()
export class Livre extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
  })
  titre: string;

  @property({
    type: 'string',
    required: true,
  })
  auteur: string;

  @property({
    type: 'number',
    required: true,
  })
  prix: number;

  constructor(data?: Partial<Livre>) {
    super(data);
  }
}

export interface LivreRelations {}

export type LivreWithRelations = Livre & LivreRelations;
