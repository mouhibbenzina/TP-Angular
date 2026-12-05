import {Filter, FilterExcludingWhere, repository} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  put,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import {Livre} from '../models';
import {LivreRepository} from '../repositories';

export class LivreController {
  constructor(
    @repository(LivreRepository)
    public livreRepository: LivreRepository,
  ) {}

  @post('/livres')
  @response(200, {
    description: 'Livre model instance',
    content: {'application/json': {schema: getModelSchemaRef(Livre)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Livre, {
            title: 'NewLivre',
            exclude: ['id'],
          }),
        },
      },
    })
    livre: Omit<Livre, 'id'>,
  ): Promise<Livre> {
    return this.livreRepository.create(livre);
  }

  @get('/livres')
  @response(200, {
    description: 'Array of Livre model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Livre, {includeRelations: true}),
        },
      },
    },
  })
  async find(@param.filter(Livre) filter?: Filter<Livre>): Promise<Livre[]> {
    return this.livreRepository.find(filter);
  }

  @get('/livres/{id}')
  @response(200, {
    description: 'Livre model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Livre, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Livre, {exclude: 'where'})
    filter?: FilterExcludingWhere<Livre>,
  ): Promise<Livre> {
    return this.livreRepository.findById(id, filter);
  }

  @put('/livres/{id}')
  @response(204, {
    description: 'Livre PUT success',
  })
  async replaceById(
    @param.path.number('id') id: number,
    @requestBody() livre: Livre,
  ): Promise<void> {
    await this.livreRepository.replaceById(id, livre);
  }

  @del('/livres/{id}')
  @response(204, {
    description: 'Livre DELETE success',
  })
  async deleteById(@param.path.number('id') id: number): Promise<void> {
    await this.livreRepository.deleteById(id);
  }
}
