import { Kingdom } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class KingdomRepository {
  private readonly TABLE: string = 'kingdom'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('k.*', 'sk.name as super_kingdom_name','u.email as updated_by_name')
        .from('kingdom as k')
        .leftJoin('super_kingdom AS sk', 'k.super_kingdom', 'sk.id')
        .leftJoin('users AS u', 'k.updated_by', 'u.id')
        .where('k.id', '=', id)
        .first() 
    if (!row) {
      throw new NotFoundError('Kingdom does not exist')
    }
    this.transform(row);
    return row; 
  }

  
  public async findBy(superKingdom: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('k.id', 'k.name')
        .from('kingdom as k')
        .where('k.super_kingdom', '=', superKingdom)
        .first() 
    if (!row) {
      throw new NotFoundError('Kingdom does not exist')
    }
    this.transform(row);
    return row; 
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('k.*', 'sk.name as super_kingdom_name','u.email as updated_by_name')
        .from('kingdom as k')
        .leftJoin('super_kingdom AS sk', 'k.super_kingdom', 'sk.id')
        .leftJoin('users AS u', 'k.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No Kingdom found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(Kingdom: Kingdom): Promise<Kingdom> {
    Kingdom.created = new Date()
    Kingdom.updated = new Date()
    Kingdom.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: Kingdom.name,
          images: Kingdom.images,
          description: Kingdom.description,
          status: Kingdom.status,
          super_kingdom: Kingdom.superKingdom,
          created: Kingdom.created,
          updated: Kingdom.updated,
          updated_by: Kingdom.updated_by    
      })
      const response:Kingdom = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${Kingdom.name} Kingdom already exists`, err)
      }
      throw err
    }
  }
 public async update(kingdom: Kingdom): Promise<Kingdom> {
    kingdom.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: kingdom.name,
      images: kingdom.images,
      description: kingdom.description,
      status: kingdom.status,
      updated: kingdom.updated,
      updated_by: kingdom.updated_by, 
      super_kingdom: kingdom.superKingdom  
    }).where({id: kingdom.id});
        return await this.findById(kingdom.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${kingdom.name} Kingdom already exists`, err)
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
              .from('phylum')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('sub_phylum')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('crab_class')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('crab_order')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('infra_order')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('crab_section')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('super_family')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('family')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('genus')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('species')
              .delete()
              .where({'kingdom':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'kingdom':id});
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

  private transform(row: any): Kingdom {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      updated_by: row.updated_by,
      superKingdom: row.super_kingdom,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): Kingdom[] {
    let KingdomList:any = [];  
    for (let row of rows) {
      const obj = {
        id: row.id,
        name: row.name,
        description: row.description,
        updated_by: row.updated_by,
        status: row.status,
        superKingdom: row.super_kingdom,
        images: row.images,
        created: row.created,
        updated: row.updated,
      }
    KingdomList.push(obj);
    }
    return KingdomList;
  }
}
