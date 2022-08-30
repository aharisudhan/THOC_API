import { CrabSection } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SectionRepository {
  private readonly TABLE: string = 'crab_section'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<CrabSection> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ id })
      .first()

    if (!row) {
      throw new NotFoundError('section does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .table(this.TABLE).select('*');
    if (!row) {
      throw new NotFoundError('No section found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(section: CrabSection): Promise<CrabSection> {
    section.created = new Date()
    section.updated = new Date()
    section.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: section.name,
          images: section.images,
          description: section.description,
          status: section.status,
          super_kingdom: section.superKingdom,
          kingdom: section.kingdom,
          phylum: section.phylum,
          sub_phylum: section.subPhylum,
          crab_class: section.crabClass,
          crab_order: section.crabOrder,
          infra_order :section.infraOrder,
          created: section.created,
          updated: section.updated,
          updated_by: section.updated_by    
      })
      const response:CrabSection = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${section.name} section already exists`, err)
      }
      throw err
    }
  }
 public async update(section: CrabSection): Promise<CrabSection> {
    section.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: section.name,
      images: section.images,
      description: section.description,
      status: section.status,
      updated: section.updated,
      updated_by: section.updated_by, 
      super_kingdom: section.superKingdom,  
      kingdom: section.kingdom , 
      phylum: section.phylum , 
      sub_phylum: section.subPhylum , 
      crab_class: section.crabClass , 
      crab_order: section.crabOrder,
      infra_order :section.infraOrder
    }).where({id: section.id});
        return await this.findById(section.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${section.name} section already exists`, err)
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
              .from('sub_section')
              .delete()
              .where({'crab_section':id});
      await trx
              .from('super_family')
              .delete()
              .where({'crab_section':id});
      await trx
              .from('family')
              .delete()
              .where({'crab_section':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'crab_section':id});
      await trx
              .from('genus')
              .delete()
              .where({'crab_section':id});
      await trx
              .from('species')
              .delete()
              .where({'crab_section':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'crab_section':id});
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

  private transform(row: any): CrabSection {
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
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): CrabSection[] {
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
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
