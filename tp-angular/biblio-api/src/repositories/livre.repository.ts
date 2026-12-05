import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MemoryDataSource} from '../datasources';
import {Livre, LivreRelations} from '../models';

export class LivreRepository extends DefaultCrudRepository<
  Livre,
  typeof Livre.prototype.id,
  LivreRelations
> {
  constructor(@inject('datasources.memory') dataSource: MemoryDataSource) {
    super(Livre, dataSource);
  }
}
