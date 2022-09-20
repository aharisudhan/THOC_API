import { SubSection } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SubSectionRepository {
  private readonly TABLE: string = 'sub_section'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<SubSection> {
    const conn = await this.db.getConnection()
    const row = await conn
       .select('ss.id','ss.name', 'ss.images', 'ss.status','ss.descriptssn', 'ss.created', 'ss.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder', 'cs.name as section','u.email as updatedBy')
      .from('sub_section as ss')
      .leftJoin('super_kingdom AS sk', 'ss.super_kingdom', 'sk.id')
      .leftJoin('kingdom AS k', 'ss.kingdom', 'k.id')
      .leftJoin('phylum AS p', 'ss.phylum', 'p.id')
      .leftJoin('sub_phylum AS sp', 'ss.sub_phylum', 'sp.id')
      .leftJoin('crab_class AS cc', 'ss.crab_class', 'cc.id')
      .leftJoin('crab_order AS co', 'ss.crab_order', 'co.id')
      .leftJoin('infra_order AS io', 'ss.infra_order', 'io.id')
      .leftJoin('crab_section AS cs', 'ss.crab_section', 'cs.id')
      .leftJoin('users AS u', 'ss.updated_by', 'u.id')
        .where('ss.id', '=', id)
        .first()

    if (!row) {
      throw new NotFoundError('sub_section does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('ss.id','ss.name', 'ss.images', 'ss.status','ss.descriptssn', 'ss.created', 'ss.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder', 'cs.name as section','u.email as updatedBy')
      .from('sub_section as ss')
      .leftJoin('super_kingdom AS sk', 'ss.super_kingdom', 'sk.id')
      .leftJoin('kingdom AS k', 'ss.kingdom', 'k.id')
      .leftJoin('phylum AS p', 'ss.phylum', 'p.id')
      .leftJoin('sub_phylum AS sp', 'ss.sub_phylum', 'sp.id')
      .leftJoin('crab_class AS cc', 'ss.crab_class', 'cc.id')
      .leftJoin('crab_order AS co', 'ss.crab_order', 'co.id')
      .leftJoin('infra_order AS io', 'ss.infra_order', 'io.id')
      .leftJoin('crab_section AS cs', 'ss.crab_section', 'cs.id')
      .leftJoin('users AS u', 'ss.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No sub_section found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(subSection: SubSection): Promise<SubSection> {
    subSection.created = new Date()
    subSection.updated = new Date()
    subSection.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: subSection.name,
          images: subSection.images,
          description: subSection.description,
          status: subSection.status,
          super_kingdom: subSection.superKingdom,
          kingdom: subSection.kingdom,
          phylum: subSection.phylum,
          sub_phylum: subSection.subPhylum,
          crab_class: subSection.crabClass,
          crab_order: subSection.crabOrder,
          infra_order :subSection.infraOrder,
          crab_section: subSection.crabSection,
          created: subSection.created,
          updated: subSection.updated,
          updated_by: subSection.updated_by    
      })
      const response:SubSection = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${subSection.name} section already exists`, err)
      }
      throw err
    }
  }
 public async update(subSection: SubSection): Promise<SubSection> {
    subSection.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: subSection.name,
      images: subSection.images,
      description: subSection.description,
      super_kingdom: subSection.superKingdom,  
      kingdom: subSection.kingdom , 
      phylum: subSection.phylum , 
      sub_phylum: subSection.subPhylum , 
      crab_class: subSection.crabClass , 
      crab_order: subSection.crabOrder,
      infra_order :subSection.infraOrder,
      crab_section: subSection.crabSection,
      status: subSection.status,
      updated: subSection.updated,
      updated_by: subSection.updated_by
      
    }).where({id: subSection.id});
        return await this.findById(subSection.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${subSection.name} section already exists`, err)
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
              .from('super_family')
              .delete()
              .where({'sub_section':id});
      await trx
              .from('family')
              .delete()
              .where({'sub_section':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'sub_section':id});
      await trx
              .from('genus')
              .delete()
              .where({'sub_section':id});
      await trx
              .from('species')
              .delete()
              .where({'sub_section':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'sub_section':id});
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

  private transform(row: any): SubSection {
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
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): SubSection[] {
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
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
