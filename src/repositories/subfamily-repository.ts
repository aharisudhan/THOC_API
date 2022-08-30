import { SubFamily } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SubFamilyRepository {
  private readonly TABLE: string = 'sub_family'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<SubFamily> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ id })
      .first()

    if (!row) {
      throw new NotFoundError('sub_family does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .table(this.TABLE).select('*');
    if (!row) {
      throw new NotFoundError('No sub_family found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(subFamily: SubFamily): Promise<SubFamily> {
    subFamily.created = new Date()
    subFamily.updated = new Date()
    subFamily.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: subFamily.name,
          images: subFamily.images,
          description: subFamily.description,
          status: subFamily.status,
          super_kingdom: subFamily.superKingdom,
          kingdom: subFamily.kingdom,
          phylum: subFamily.phylum,
          sub_phylum: subFamily.subPhylum,
          crab_class: subFamily.crabClass,
          crab_order: subFamily.crabOrder,
            infra_order :subFamily.infraOrder,
          crab_section: subFamily.crabSection,
          sub_section: subFamily.subSection,
          super_family: subFamily.superFamily,
          family: subFamily.family,
          created: subFamily.created,
          updated: subFamily.updated,
          updated_by: subFamily.updated_by    
      })
      const response:SubFamily = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${subFamily.name} sub_family already exists`, err)
      }
      throw err
    }
  }
 public async update(subFamily: SubFamily): Promise<SubFamily> {
    subFamily.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: subFamily.name,
      images: subFamily.images,
      description: subFamily.description,
      super_kingdom: subFamily.superKingdom,  
      kingdom: subFamily.kingdom , 
      phylum: subFamily.phylum , 
      sub_phylum: subFamily.subPhylum , 
      crab_class: subFamily.crabClass , 
      crab_order: subFamily.crabOrder,
      infra_order :subFamily.infraOrder,
      crab_section: subFamily.crabSection,
      sub_section: subFamily.subSection,
      super_family: subFamily.superFamily,
      family: subFamily.family,
      status: subFamily.status,
      updated: subFamily.updated,
      updated_by: subFamily.updated_by
      
    }).where({id: subFamily.id});
        return await this.findById(subFamily.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${subFamily.name} sub_family already exists`, err)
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
              .from('genus')
              .delete()
              .where({'sub_family':id});
      await trx
              .from('species')
              .delete()
              .where({'sub_family':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'sub_family':id});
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

  private transform(row: any): SubFamily {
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
      superFamily: row.super_family,
      family: row.family,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): SubFamily[] {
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
        superFamily: row.super_family,
        family: row.family,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
