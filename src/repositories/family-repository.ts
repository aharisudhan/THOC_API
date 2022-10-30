import { Family } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class FamilyRepository {
  private readonly TABLE: string = 'family'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
       .select('f.*','sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','sp.name as sub_phylum_name','cc.name as crab_class_name','co.name as crab_order_name', 'io.name as infra_order_name', 'cs.name as crab_section_name', 'ss.name as sub_section_name', 'sf.name as super_family_name','u.email as updated_by_name')
        .from('family as f')
        .leftJoin('super_kingdom AS sk', 'f.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'f.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'f.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'f.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'f.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'f.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'f.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'f.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'f.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'f.super_family', 'sf.id')
        .leftJoin('users AS u', 'f.updated_by', 'u.id')
        .where('f.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('family does not exist')
    }
    this.transform(row)
    return row
  }

  
  
  public async findBy(superKingdom: number, kingdom: number, phylum:number, subPhylum:number,  crabClass:number,  crabOrder:number, infraOrder:number, section:number, subSection:number, superFamily: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.id', 'p.name')
        .from('family as p')
        .where('p.super_kingdom', '=', superKingdom)
        .where('p.kingdom', '=', kingdom)
        .where('p.phylum', '=', phylum)
        .where('p.sub_phylum', '=', subPhylum)
        .where('p.crab_class', '=', crabClass)
        .where('p.crab_order', '=', crabOrder)
        .where('p.infra_order', '=', infraOrder)
        .where('p.crab_section', '=', section)
        .where('p.sub_section', '=', subSection)
        .where('p.super_family', '=', superFamily)
      .first()

    if (!row) {
      throw new NotFoundError(' family does not exist')
    }
    return row;
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('f.*','sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','sp.name as sub_phylum_name','cc.name as crab_class_name','co.name as crab_order_name', 'io.name as infra_order_name', 'cs.name as crab_section_name', 'ss.name as sub_section_name', 'sf.name as super_family_name','u.email as updated_by_name')
        .from('family as f')
        .leftJoin('super_kingdom AS sk', 'f.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'f.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'f.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'f.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'f.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'f.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'f.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'f.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'f.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'f.super_family', 'sf.id')
        .leftJoin('users AS u', 'f.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No family found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(family: Family): Promise<Family> {
    family.created = new Date()
    family.updated = new Date()
    family.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: family.name,
          images: family.images,
          description: family.description,
          status: family.status,
          super_kingdom: family.superKingdom,
          kingdom: family.kingdom,
          phylum: family.phylum,
          sub_phylum: family.subPhylum,
          crab_class: family.crabClass,
          crab_order: family.crabOrder,
           infra_order :family.infraOrder,
          crab_section: family.crabSection,
          sub_section: family.subSection,
          super_family: family.superFamily,
          created: family.created,
          updated: family.updated,
          updated_by: family.updated_by    
      })
      const response:Family = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${family.name} family already exists`, err)
      }
      throw err
    }
  }
 public async update(family: Family): Promise<Family> {
    family.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: family.name,
      images: family.images,
      description: family.description,
      super_kingdom: family.superKingdom,  
      kingdom: family.kingdom , 
      phylum: family.phylum , 
      sub_phylum: family.subPhylum , 
      crab_class: family.crabClass , 
      crab_order: family.crabOrder,
      infra_order :family.infraOrder,
      crab_section: family.crabSection,
      sub_section: family.subSection,
      super_family: family.superFamily,
      status: family.status,
      updated: family.updated,
      updated_by: family.updated_by
      
    }).where({id: family.id});
        return await this.findById(family.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${family.name} family already exists`, err)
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
              .from('sub_family')
              .delete()
              .where({'family':id});
      await trx
              .from('genus')
              .delete()
              .where({'family':id});
      await trx
              .from('species')
              .delete()
              .where({'family':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'family':id});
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

  private transform(row: any): Family {
    return {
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
        images: row.images,
        created: row.created,
        updated: row.updated
    }
  }
  
  private transformList(rows: any): Family[] {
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
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
