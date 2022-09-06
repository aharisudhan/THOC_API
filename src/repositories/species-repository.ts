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
      .select()
      .from(this.TABLE)
      .where({ id })
      .first()

    if (!row) {
      throw new NotFoundError('species does not exist')
    }
    return this.transform(row)
  }
  public async findByFamilyAndGenusId(familyId: number, genusId: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select()
      .from(this.TABLE)
      .where({ "family": familyId, "genus": genusId })
      .first()

    if (!row) {
      throw new NotFoundError('species does not exist')
    }
    return this.transformList(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .table(this.TABLE).select('*');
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
