import { Genus } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class GenusRepository {
  private readonly TABLE: string = 'genus'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<Genus> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ id })
      .first()

    if (!row) {
      throw new NotFoundError('genus does not exist')
    }
    return this.transform(row)
  }
  public async findByFamilyId(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ "family": id })
      .first()

    if (!row) {
      throw new NotFoundError('no genus found')
    }
    return this.transformList(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .table(this.TABLE).select('*');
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
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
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
