import { Phylum } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class PhylumRepository {
  private readonly TABLE: string = 'phylum'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.*', 'sk.name as super_kingdom_name', 'k.name as kingdom_name','u.email as updated_by_name')
        .from('phylum as p')
        .leftJoin('super_kingdom AS sk', 'p.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'p.kingdom', 'k.id')
        .leftJoin('users AS u', 'p.updated_by', 'u.id')
        .where('p.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('phylum does not exist')
    }
    this.transform(row)
    return row;
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.*', 'sk.name as super_kingdom_name', 'k.name as kingdom_name','u.email as updated_by_name')
        .from('phylum as p')
        .leftJoin('super_kingdom AS sk', 'p.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'p.kingdom', 'k.id')
        .leftJoin('users AS u', 'p.updated_by', 'u.id');
            if (!row) {
      throw new NotFoundError('No phylum found')
    }  
    this.transformList(row);  
    return row;
  }

  public async findBy(superKingdom: number, kingdom: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.id', 'p.name')
        .from('phylum as p')
        .where('p.super_kingdom', '=', superKingdom)
        .where('p.kingdom', '=', kingdom)
      .first()

    if (!row) {
      throw new NotFoundError('phylum does not exist')
    }
    return row;
  }

  public async insert(phylum: Phylum): Promise<Phylum> {
    phylum.created = new Date()
    phylum.updated = new Date()
    phylum.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: phylum.name,
          images: phylum.images,
          description: phylum.description,
          status: phylum.status,
          super_kingdom: phylum.superKingdom,
          kingdom: phylum.kingdom,
          created: phylum.created,
          updated: phylum.updated,
          updated_by: phylum.updated_by    
      })
      const response:Phylum = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${phylum.name} phylum already exists`, err)
      }
      throw err
    }
  }
 public async update(phylum: Phylum): Promise<Phylum> {
    phylum.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: phylum.name,
      images: phylum.images,
      description: phylum.description,
      status: phylum.status,
      updated: phylum.updated,
      updated_by: phylum.updated_by, 
      super_kingdom: phylum.superKingdom,  
      kingdom: phylum.kingdom  
    }).where({id: phylum.id});
        return await this.findById(phylum.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${phylum.name} phylum already exists`, err)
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
              .from('sub_phylum')
              .delete()
              .where({'phylum':id});
      await trx
              .from('crab_class')
              .delete()
              .where({'phylum':id});
      await trx
              .from('crab_order')
              .delete()
              .where({'phylum':id});
      await trx
              .from('infra_order')
              .delete()
              .where({'phylum':id});
      await trx
              .from('crab_section')
              .delete()
              .where({'phylum':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'phylum':id});
      await trx
              .from('super_family')
              .delete()
              .where({'phylum':id});
      await trx
              .from('family')
              .delete()
              .where({'phylum':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'phylum':id});
      await trx
              .from('genus')
              .delete()
              .where({'phylum':id});
      await trx
              .from('species')
              .delete()
              .where({'phylum':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'phylum':id});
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

  private transform(row: any): Phylum {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      updated_by: row.updated_by,
      superKingdom: row.super_kingdom,
      kingdom: row.kingdom,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): Phylum[] {
    let phylumList:any = [];  
    for (let row of rows) {
      const obj = {
        id: row.id,
        name: row.name,
        description: row.description,
        updated_by: row.updated_by,
        status: row.status,
        superKingdom: row.super_kingdom,
        kingdom: row.kingdom,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    phylumList.push(obj);
    }
    return phylumList;
  }
}
