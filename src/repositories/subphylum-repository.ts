import { SubPhylum } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SubPhylumRepository {
  private readonly TABLE: string = 'sub_phylum'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('sp.*', 'sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','u.email as updated_by_name')
        .from('sub_phylum as sp')
        .leftJoin('super_kingdom AS sk', 'sp.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'sp.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'sp.phylum', 'p.id')
        .leftJoin('users AS u', 'sp.updated_by', 'u.id')
        .where('sp.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('sub_phylum does not exist')
    }
    this.transform(row)
    return row
  }

  public async findBy(superKingdom: number, kingdom: number, phylum:number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.id', 'p.name')
        .from('sub_phylum as p')
        .where('p.super_kingdom', '=', superKingdom)
        .where('p.kingdom', '=', kingdom)
        .where('p.phylum', '=', phylum)
      .first()

    if (!row) {
      throw new NotFoundError('sub phylum does not exist')
    }
    return row;
  }
  
  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('sp.*', 'sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','u.email as updated_by_name')
        .from('sub_phylum as sp')
        .leftJoin('super_kingdom AS sk', 'sp.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'sp.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'sp.phylum', 'p.id')
        .leftJoin('users AS u', 'sp.updated_by', 'u.id');
      if (!row) {
      throw new NotFoundError('No sub_phylum found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(subPhylum: SubPhylum): Promise<SubPhylum> {
    subPhylum.created = new Date()
    subPhylum.updated = new Date()
    subPhylum.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: subPhylum.name,
          images: subPhylum.images,
          description: subPhylum.description,
          status: subPhylum.status,
          super_kingdom: subPhylum.superKingdom,
          kingdom: subPhylum.kingdom,
          phylum: subPhylum.phylum,
          created: subPhylum.created,
          updated: subPhylum.updated,
          updated_by: subPhylum.updated_by    
      })
      const response:SubPhylum = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${subPhylum.name} sub-phylum already exists`, err)
      }
      throw err
    }
  }
 public async update(subPhylum: SubPhylum): Promise<SubPhylum> {
    subPhylum.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: subPhylum.name,
      images: subPhylum.images,
      description: subPhylum.description,
      status: subPhylum.status,
      updated: subPhylum.updated,
      updated_by: subPhylum.updated_by, 
      super_kingdom: subPhylum.superKingdom,  
      kingdom: subPhylum.kingdom , 
      phylum: subPhylum.phylum , 
    }).where({id: subPhylum.id});
        return await this.findById(subPhylum.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${subPhylum.name} sub-phylum already exists`, err)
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
              .from('crab_class')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('crab_order')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('infra_order')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('crab_section')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('super_family')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('family')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('genus')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('species')
              .delete()
              .where({'sub_phylum':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'sub_phylum':id});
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

  private transform(row: any): SubPhylum {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      updated_by: row.updated_by,
      superKingdom: row.super_kingdom,
      kingdom: row.kingdom,
      phylum: row.phylum,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): SubPhylum[] {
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
        phylum: row.phylum,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    phylumList.push(obj);
    }
    return phylumList;
  }
}
