import { Genus } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class GenusRepository {
  private readonly TABLE: string = 'genus'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
    .select('g.*','sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','sp.name as sub_phylum_name','cc.name as crab_class_name','co.name as crab_order_name', 'io.name as infra_order_name', 'cs.name as crab_section_name', 'ss.name as sub_section_name', 'sf.name as super_family_name','f.name as family_name','sbf.name as sub_family_name','u.email as updated_by_name' )
        .from('genus as g')
        .leftJoin('super_kingdom AS sk', 'g.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'g.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'g.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'g.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'g.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'g.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'g.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'g.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'g.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'g.super_family', 'sf.id')
        .leftJoin('family AS f', 'g.family', 'f.id')
        .leftJoin('sub_family AS sbf', 'g.sub_family', 'sbf.id')
        .leftJoin('users AS u', 'g.updated_by', 'u.id')
        .where('g.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('genus does not exist')
    }
    this.transform(row)
    return row 
  }
  
  public async findBy(superKingdom: number, kingdom: number, phylum:number, subPhylum:number,  crabClass:number,  crabOrder:number, infraOrder:number, section:number, subSection:number, superFamily: number, family: number, subFamily:number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.id', 'p.name')
        .from('genus as p')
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
        .where('p.sub_family', '=', subFamily)
      .first()

    if (!row) {
      throw new NotFoundError(' genus does not exist')
    }
    return row;
  }

  public async findByFamilyId(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('name','id')
      .from(this.TABLE)
      .where({ "family": id })
    if (!row) {
      throw new NotFoundError('no genus found')
    }
    return this.transformList(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('g.*','sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','sp.name as sub_phylum_name','cc.name as crab_class_name','co.name as crab_order_name', 'io.name as infra_order_name', 'cs.name as crab_section_name', 'ss.name as sub_section_name', 'sf.name as super_family_name','f.name as family_name','sbf.name as sub_family_name','u.email as updated_by_name' )
        .from('genus as g')
        .leftJoin('super_kingdom AS sk', 'g.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'g.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'g.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'g.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'g.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'g.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'g.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'g.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'g.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'g.super_family', 'sf.id')
        .leftJoin('family AS f', 'g.family', 'f.id')
        .leftJoin('sub_family AS sbf', 'g.sub_family', 'sbf.id')
        .leftJoin('users AS u', 'g.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No genus found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(genus: Genus): Promise<Genus> {
    genus.created = new Date()
    genus.updated = new Date()
    genus.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: genus.name,
          images: genus.images,
          description: genus.description,
          status: genus.status,
          super_kingdom: genus.superKingdom,
          kingdom: genus.kingdom,
          phylum: genus.phylum,
          sub_phylum: genus.subPhylum,
          crab_class: genus.crabClass,
          crab_order: genus.crabOrder,
          infra_order :genus.infraOrder,
          crab_section:genus.crabSection,
          sub_section:genus.subSection,
          super_family:genus.superFamily,
          family:genus.family,
          sub_family:genus.subFamily,
          created:genus.created,
          updated:genus.updated,
          updated_by:genus.updated_by    
      })
      const response:Genus = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${genus.name} genus already exists`, err)
      }
      throw err
    }
  }
 public async update(genus: Genus): Promise<Genus> {
    genus.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: genus.name,
      images: genus.images,
      description: genus.description,
      super_kingdom: genus.superKingdom,  
      kingdom: genus.kingdom , 
      phylum: genus.phylum , 
      sub_phylum: genus.subPhylum , 
      crab_class: genus.crabClass , 
      crab_order: genus.crabOrder,
      infra_order :genus.infraOrder,
      crab_section: genus.crabSection,
      sub_section: genus.subSection,
      super_family: genus.superFamily,
      family: genus.family,
      sub_family: genus.subFamily,
      status: genus.status,
      updated: genus.updated,
      updated_by: genus.updated_by
      
    }).where({id: genus.id});
        return await this.findById(genus.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${genus.name} genus already exists`, err)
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
              .from('species')
              .delete()
              .where({'genus':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'genus':id});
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

  private transform(row: any): Genus {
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
        family: row.family,
        subFamily: row.sub_family,
        images: row.images,
        created: row.created,
        updated: row.updated
    }
  }
  
  private transformList(rows: any): Genus[] {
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
        subFamily: row.sub_family,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
