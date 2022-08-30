import { SuperFamily } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SuperFamilyRepository {
  private readonly TABLE: string = 'super_family'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<SuperFamily> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ id })
      .first()

    if (!row) {
      throw new NotFoundError('super_family does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .table(this.TABLE).select('*');
    if (!row) {
      throw new NotFoundError('No super_family found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(superFamily: SuperFamily): Promise<SuperFamily> {
    superFamily.created = new Date()
    superFamily.updated = new Date()
    superFamily.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: superFamily.name,
          images: superFamily.images,
          description: superFamily.description,
          status: superFamily.status,
          super_kingdom: superFamily.superKingdom,
          kingdom: superFamily.kingdom,
          phylum: superFamily.phylum,
          sub_phylum: superFamily.subPhylum,
          crab_class: superFamily.crabClass,
          crab_order: superFamily.crabOrder,
           infra_order :superFamily.infraOrder,
          crab_section: superFamily.crabSection,
          sub_section: superFamily.subSection,
          created: superFamily.created,
          updated: superFamily.updated,
          updated_by: superFamily.updated_by    
      })
      const response:SuperFamily = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${superFamily.name} super_family already exists`, err)
      }
      throw err
    }
  }
 public async update(superFamily: SuperFamily): Promise<SuperFamily> {
    superFamily.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: superFamily.name,
      images: superFamily.images,
      description: superFamily.description,
      super_kingdom: superFamily.superKingdom,  
      kingdom: superFamily.kingdom , 
      phylum: superFamily.phylum , 
      sub_phylum: superFamily.subPhylum , 
      crab_class: superFamily.crabClass , 
      crab_order: superFamily.crabOrder,
       infra_order :superFamily.infraOrder,
      crab_section: superFamily.crabSection,
      sub_section: superFamily.subSection,
      status: superFamily.status,
      updated: superFamily.updated,
      updated_by: superFamily.updated_by
      
    }).where({id: superFamily.id});
        return await this.findById(superFamily.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${superFamily.name} super_family already exists`, err)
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
              .from('family')
              .delete()
              .where({'super_family':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'super_family':id});
      await trx
              .from('genus')
              .delete()
              .where({'super_family':id});
      await trx
              .from('species')
              .delete()
              .where({'super_family':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'super_family':id});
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

  private transform(row: any): SuperFamily {
    return {
      id: row.id,
      name: row.name,
      description: row.description,
      updated_by: row.updated_by,
      superKingdom: row.super_kingdom,
      kingdom: row.kingdom,
      phylum: row.phylum,
      subPhylum: row.sub_phylum,
      crabClass: row.crab_class,
      crabOrder: row.crab_order,
      infraOrder: row.infra_order,
      crabSection: row.crab_section,
      subSection: row.sub_section,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): SuperFamily[] {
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
        crabClass: row.crab_class,
        crabOrder: row.crab_order,
        infraOrder: row.infra_order,
        crabSection: row.crab_section,
        subSection: row.sub_section,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
