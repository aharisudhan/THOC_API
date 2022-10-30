import { SubFamily } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SubFamilyRepository {
  private readonly TABLE: string = 'sub_family'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('sbf.*','sk.name as super_kingdom_name', 'k.name as kingdom','p.name as phylum','sp.name as sub_phylum ','cc.name as crab_class','co.name as crab_order_name', 'io.name as infra_order _name', 'cs.name as crab_section_name', 'ss.name as sub_section_name', 'sbf.name as super_family _name', 'f.name as family ','u.email as updated_by_name' )
        .from('sub_family as sbf')
        .leftJoin('super_kingdom AS sk', 'sbf.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'sbf.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'sbf.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'sbf.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'sbf.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'sbf.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'sbf.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'sbf.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'sbf.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'sbf.super_family', 'sf.id')
        .leftJoin('family AS f', 'sbf.family', 'f.id')
        .leftJoin('users AS u', 'sbf.updated_by', 'u.id')
        .where('sbf.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('sub_family does not exist')
    }
    this.transform(row)
    return row; 
  }

  
  public async findBy(superKingdom: number, kingdom: number, phylum:number, subPhylum:number,  crabClass:number,  crabOrder:number, infraOrder:number, section:number, subSection:number, superFamily: number, family: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.id', 'p.name')
        .from('sub_family as p')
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
        .where('p.family', '=', family)
      .first()

    if (!row) {
      throw new NotFoundError(' sub family does not exist')
    }
    return row;
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('sbf.*','sk.name as super_kingdom_name', 'k.name as kingdom','p.name as phylum','sp.name as sub_phylum ','cc.name as crab_class','co.name as crab_order_name', 'io.name as infra_order _name', 'cs.name as crab_section_name', 'ss.name as sub_section_name', 'sbf.name as super_family _name', 'f.name as family ','u.email as updated_by_name' )
        .from('sub_family as sbf')
        .leftJoin('super_kingdom AS sk', 'sbf.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'sbf.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'sbf.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'sbf.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'sbf.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'sbf.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'sbf.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'sbf.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'sbf.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'sbf.super_family', 'sf.id')
        .leftJoin('family AS f', 'sbf.family', 'f.id')
        .leftJoin('users AS u', 'sbf.updated_by', 'u.id');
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
