import { CrabClass } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class CrabClassRepository {
  private readonly TABLE: string = 'crab_class'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<CrabClass> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ id })
      .first()

    if (!row) {
      throw new NotFoundError('class does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .table(this.TABLE).select('*');
    if (!row) {
      throw new NotFoundError('No class found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(crabClass: CrabClass): Promise<CrabClass> {
    crabClass.created = new Date()
    crabClass.updated = new Date()
    crabClass.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: crabClass.name,
          images: crabClass.images,
          description: crabClass.description,
          status: crabClass.status,
          super_kingdom: crabClass.superKingdom,
          kingdom: crabClass.kingdom,
          phylum: crabClass.phylum,
          sub_phylum: crabClass.subPhylum,
          created: crabClass.created,
          updated: crabClass.updated,
          updated_by: crabClass.updated_by    
      })
      const response:CrabClass = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${crabClass.name} class already exists`, err)
      }
      throw err
    }
  }
 public async update(crabClass: CrabClass): Promise<CrabClass> {
    crabClass.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: crabClass.name,
      images: crabClass.images,
      description: crabClass.description,
      status: crabClass.status,
      updated: crabClass.updated,
      updated_by: crabClass.updated_by, 
      super_kingdom: crabClass.superKingdom,  
      kingdom: crabClass.kingdom , 
      phylum: crabClass.phylum , 
      sub_phylum: crabClass.subPhylum , 
    }).where({id: crabClass.id});
        return await this.findById(crabClass.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${crabClass.name} class already exists`, err)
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
              .from('crab_order')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('infra_order')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('crab_section')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('super_family')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('family')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('genus')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('species')
              .delete()
              .where({'crab_class':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'crab_class':id});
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

  private transform(row: any): CrabClass {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      updated_by: row.updated_by,
      superKingdom: row.super_kingdom,
      kingdom: row.kingdom,
      phylum: row.phylum,
      subPhylum: row.sub_phylum,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): CrabClass[] {
    let classList:any = [];  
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
        subPhylum: row.sub_phylum,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
