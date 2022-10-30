import { SuperKingdom } from '../entities'

import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SuperKingdomRepository {
  private readonly TABLE: string = 'super_kingdom'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('sk.*','u.email as updated_by_name')
        .from('super_kingdom as sk')
        .leftJoin('users AS u', 'sk.updated_by', 'u.id')
        .where('sk.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('SuperKingdom does not exist')
    }
    this.transform(row)
    return row;
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('sk.id','sk.name', 'sk.images', 'sk.status','sk.description', 'sk.created', 'sk.updated','u.email as updated_by')
      .from('super_kingdom as sk')
      .leftJoin('users AS u', 'sk.updated_by', 'u.id')
    if (!row) {
      throw new NotFoundError('No SuperKingdom found')
    }  
    this.transformList(row);  
    return row;
  }

  public async findBy(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('sk.id','sk.name')
      .from('super_kingdom as sk')
    if (!row) {
      throw new NotFoundError('No SuperKingdom found')
    }  
    return row;
  }

  public async insert(superKingdom: SuperKingdom): Promise<SuperKingdom> {
    superKingdom.created = new Date()
    superKingdom.updated = new Date()
    superKingdom.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: superKingdom.name,
          images: superKingdom.images,
          description: superKingdom.description,
          status: superKingdom.status,
          created: superKingdom.created,
          updated: superKingdom.updated,
          updated_by: superKingdom.updated_by    
      })
      const response:SuperKingdom = await this.findById(result[0]);
      console.log("response::: ",response);
        return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${superKingdom.name} SuperKingdom already exists`, err)
      }

      throw err
    }
  }
 public async update(superKingdom: SuperKingdom): Promise<SuperKingdom> {
    superKingdom.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: superKingdom.name,
      images: superKingdom.images,
      description: superKingdom.description,
      status: superKingdom.status,
      updated: superKingdom.updated,
      updated_by: superKingdom.updated_by  
    }).where({id: superKingdom.id});
        return await this.findById(superKingdom.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${superKingdom.name} SuperKingdom already exists`, err)
          }
    
          throw err
        }
  }
  
  
 public async updateStatus(id: number, status: string): Promise<void> {
    const conn = await this.db.getConnection()
    try {
       await conn
      .table(this.TABLE)
      .update({
        status: status,
        updated: new Date()
      })
      .where('id', id)
    } catch (error) {
      throw error
    }
  }
  public async delete(id: number): Promise<void> {
    const trx = await this.db.getTransaction()
    try {
      await trx
              .from('kingdom')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('phylum')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('sub_phylum')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('crab_class')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('crab_order')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('infra_order')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('crab_section')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('super_family')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('family')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('genus')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('species')
              .delete()
              .where({'super_kingdom':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'super_kingdom':id});
      await trx
        .from(this.TABLE)
        .delete()
        .where({ id: id })
      await trx.commit()
    } catch (error) {
      trx.rollback(error)
      throw error
    }
  }

  private transform(row: any): SuperKingdom {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      updated_by: row.updated_by,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated
    }
  }
  
  private transformList(rows: any): SuperKingdom[] {
    let superKingdomList:any = [];  
    for (let row of rows) {
      const obj = {
        id: row.id,
        name: row.name,
        description: row.description,
        updated_by: row.updated_by,
        status: row.status,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    superKingdomList.push(obj);
    }
    return superKingdomList;
  }
}
