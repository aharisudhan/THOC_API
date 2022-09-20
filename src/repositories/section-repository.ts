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
        .select('cs.id','cs.name', 'cs.images', 'cs.status','cs.descriptcsn', 'cs.created', 'cs.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder','u.email as updatedBy')
        .from('crab_section as cs')
        .leftJoin('super_kingdom AS sk', 'cs.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'cs.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'cs.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'cs.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'cs.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'cs.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'cs.infra_order', 'io.id')
        .leftJoin('users AS u', 'cs.updated_by', 'u.id')
        .where('cs.id', '=', id)
        .first()

    if (!row) {
      throw new NotFoundError('section does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('cs.id','cs.name', 'cs.images', 'cs.status','cs.descriptcsn', 'cs.created', 'cs.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder','u.email as updatedBy')
        .from('crab_section as cs')
        .leftJoin('super_kingdom AS sk', 'cs.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'cs.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'cs.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'cs.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'cs.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'cs.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'cs.infra_order', 'io.id')
        .leftJoin('users AS u', 'cs.updated_by', 'u.id');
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
