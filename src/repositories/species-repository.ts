import { Species } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class SpeciesRepository {
  private readonly TABLE: string = 'species'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<Species> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('s.id','s.name', 's.images', 's.status','s.description', 's.created', 's.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder', 'cs.name as section', 'ss.name as subSection', 'sf.name as superFamily','f.name as family','sbf.name as subFamily','g.name as genus','u.email as updatedBy')
        .from('species as s')
        .leftJoin('super_kingdom AS sk', 's.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 's.kingdom', 'k.id')
        .leftJoin('phylum AS p', 's.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 's.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 's.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 's.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 's.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 's.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 's.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 's.super_family', 'sf.id')
        .leftJoin('family AS f', 's.family', 'f.id')
        .leftJoin('sub_family AS sbf', 's.family', 'sbf.id')
        .leftJoin('genus AS g', 's.genus', 'g.id')
        .leftJoin('users AS u', 's.updated_by', 'u.id')
        .where('s.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('species does not exist')
    }
    return this.transform(row)
  }
  public async findByFamilyAndGenusId(familyId: number, genusId: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('name')
      .from(this.TABLE)
      .where({ "family": familyId, "genus": genusId })

    if (!row) {
      throw new NotFoundError('species does not exist')
    }
    return this.transformList(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('s.id','s.name', 's.images', 's.status','s.description', 's.created', 's.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder', 'cs.name as section', 'ss.name as subSection', 'sf.name as superFamily','f.name as family','sbf.name as subFamily','g.name as genus','u.email as updatedBy')
        .from('species as s')
        .leftJoin('super_kingdom AS sk', 's.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 's.kingdom', 'k.id')
        .leftJoin('phylum AS p', 's.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 's.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 's.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 's.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 's.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 's.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 's.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 's.super_family', 'sf.id')
        .leftJoin('family AS f', 's.family', 'f.id')
        .leftJoin('sub_family AS sbf', 's.family', 'sbf.id')
        .leftJoin('genus AS g', 's.genus', 'g.id')
        .leftJoin('users AS u', 's.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No species found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(species: Species): Promise<Species> {
    species.created = new Date()
    species.updated = new Date()
    species.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: species.name,
          images: species.images,
          description: species.description,
          status: species.status,
          super_kingdom: species.superKingdom,
          kingdom: species.kingdom,
          phylum: species.phylum,
          sub_phylum: species.subPhylum,
          crab_class: species.crabClass,
          crab_order: species.crabOrder,
        infra_order :species.infraOrder,
          crab_section: species.crabSection,
          sub_section: species.subSection,
          super_family: species.superFamily,
          family: species.family,
          sub_family: species.subFamily,
          genus: species.genus,
          created: species.created,
          updated: species.updated,
          updated_by: species.updated_by    
      })
      const response:Species = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${species.name} species already exists`, err)
      }
      throw err
    }
  }
 public async update(species: Species): Promise<Species> {
    species.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: species.name,
      images: species.images,
      description: species.description,
      super_kingdom: species.superKingdom,  
      kingdom: species.kingdom , 
      phylum: species.phylum , 
      sub_phylum: species.subPhylum , 
      crab_class: species.crabClass , 
      crab_order: species.crabOrder,
       infra_order :species.infraOrder,
      crab_section: species.crabSection,
      sub_section: species.subSection,
      super_family: species.superFamily,
      family: species.family,
      sub_family: species.subFamily,
      genus: species.genus,
      status: species.status,
      updated: species.updated,
      updated_by: species.updated_by
      
    }).where({id: species.id});
        return await this.findById(species.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${species.name} species already exists`, err)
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
              .from('crab_details')
              .delete()
              .where({'species':id});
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

  private transform(row: any): Species {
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
      subFamily: row.sub_family,
      genus: row.genus,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): Species[] {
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
        genus: row.genus,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
