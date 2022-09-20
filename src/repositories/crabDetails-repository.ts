import { CrabDetails } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class CrabDetailsRepository {
  private readonly TABLE: string = 'crab_details'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<CrabDetails> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('cd.id','cd.name', 'cd.images', 'cd.status','cd.description', 'cd.created', 'cd.updated','cd.identification','cd.anotomy','cd.lifecycle', 'cd.molting', 'cd.maling', 'cd.spawning','cd.spawning','cd.crab_dieseases','cd.hard_shell_crabing','cd.soft_shell_crabing','cd.crab_fossil','cd.regional_crabbing_info','cd.crabing_industry','cd.internet_links','cd.faq','cd.books_and_resources','cd.biological_information', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder', 'cs.name as section', 'ss.name as subSection', 'sf.name as superFamily','f.name as family','sbf.name as subFamily','g.name as genus','s.name as species','u.email as updatedBy')
        .from('crab_details as cd')
        .leftJoin('super_kingdom AS sk', 'cd.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'cd.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'cd.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'cd.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'cd.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'cd.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'cd.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'cd.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'cd.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'cd.super_family', 'sf.id')
        .leftJoin('family AS f', 'cd.family', 'f.id')
        .leftJoin('sub_family AS sbf', 'cd.family', 'sbf.id')
        .leftJoin('genus AS g', 'cd.genus', 'g.id')
        .leftJoin('species AS s', 'cd.species', 's.id')
        .leftJoin('users AS u', 'cd.updated_by', 'u.id')
        .where('cd.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('crab_details does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('cd.id','cd.name', 'cd.images', 'cd.status','cd.description', 'cd.created', 'cd.updated','cd.identification','cd.anotomy','cd.lifecycle', 'cd.molting', 'cd.maling', 'cd.spawning','cd.spawning','cd.crab_dieseases','cd.hard_shell_crabing','cd.soft_shell_crabing','cd.crab_fossil','cd.regional_crabbing_info','cd.crabing_industry','cd.internet_links','cd.faq','cd.books_and_resources','cd.biological_information', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','co.name as order', 'io.name as infraOrder', 'cs.name as section', 'ss.name as subSection', 'sf.name as superFamily','f.name as family','sbf.name as subFamily','g.name as genus','s.name as species','u.email as updatedBy')
        .from('crab_details as cd')
        .leftJoin('super_kingdom AS sk', 'cd.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'cd.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'cd.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'cd.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'cd.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'cd.crab_order', 'co.id')
        .leftJoin('infra_order AS io', 'cd.infra_order', 'io.id')
        .leftJoin('crab_section AS cs', 'cd.crab_section', 'cs.id')
        .leftJoin('sub_section AS ss', 'cd.sub_section', 'ss.id')
        .leftJoin('super_family AS sf', 'cd.super_family', 'sf.id')
        .leftJoin('family AS f', 'cd.family', 'f.id')
        .leftJoin('sub_family AS sbf', 'cd.family', 'sbf.id')
        .leftJoin('genus AS g', 'cd.genus', 'g.id')
        .leftJoin('species AS s', 'cd.species', 's.id')
        .leftJoin('users AS u', 'cd.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No crab_details found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(crabDetails: CrabDetails): Promise<CrabDetails> {
    crabDetails.created = new Date()
    crabDetails.updated = new Date()
    crabDetails.status = 'active'
    const conn = await this.db.getConnection()
    try{
       
      const result = await conn.table(this.TABLE).insert({
          name: crabDetails.name,
          images: crabDetails.images,
          description: crabDetails.description,
          status: crabDetails.status,
          super_kingdom: crabDetails.superKingdom,
          kingdom: crabDetails.kingdom,
          phylum: crabDetails.phylum,
          sub_phylum: crabDetails.subPhylum,
          crab_class: crabDetails.crabClass,
          crab_order: crabDetails.crabOrder,
          infra_order: crabDetails.infraOrder,
          crab_section: crabDetails.crabSection,
          sub_section: crabDetails.subSection,
          super_family: crabDetails.superFamily,
          family: crabDetails.family,
          sub_family: crabDetails.subFamily,
          genus: crabDetails.genus,
          species: crabDetails.species,
          identification: crabDetails.identification,
          anotomy: crabDetails.anotomy,
          lifecycle: crabDetails.lifecycle,
          molting: crabDetails.molting,
          maling: crabDetails.maling,
          spawning: crabDetails.spawning,
          crab_dieseases: crabDetails.crabDieseases,
          hard_shell_crabing: crabDetails.hardShellCrabing,
          soft_shell_crabing: crabDetails.softShellCrabing,
          crab_fossil: crabDetails.crabFossil,
          regional_crabbing_info: crabDetails.regionalCrabbingInfo,
          crabing_industry: crabDetails.crabingIndustry,
          internet_links: crabDetails.internetLinks,
          faq: crabDetails.faq,
          books_and_resources: crabDetails.booksAndResources,
          biological_information: crabDetails.biologicalInformation,
          created: crabDetails.created,
          updated: crabDetails.updated,
          updated_by: crabDetails.updated_by    
      })
      const response:CrabDetails = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${crabDetails.name} crab_details already exists`, err)
      }
      throw err
    }
  }
 public async update(crabDetails: CrabDetails): Promise<CrabDetails> {
    crabDetails.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: crabDetails.name,
      images: crabDetails.images,
      description: crabDetails.description,
      super_kingdom: crabDetails.superKingdom,  
      kingdom: crabDetails.kingdom , 
      phylum: crabDetails.phylum , 
      sub_phylum: crabDetails.subPhylum , 
      crab_class: crabDetails.crabClass , 
      crab_order: crabDetails.crabOrder,
      infra_order: crabDetails.infraOrder,
      crab_section: crabDetails.crabSection,
      sub_section: crabDetails.subSection,
      super_family: crabDetails.superFamily,
      family: crabDetails.family,
      sub_family: crabDetails.subFamily,
      genus: crabDetails.genus,
      species: crabDetails.species,
      identification: crabDetails.identification,
      anotomy: crabDetails.anotomy,
      lifecycle: crabDetails.lifecycle,
      molting: crabDetails.molting,
      maling: crabDetails.maling,
      spawning: crabDetails.spawning,
      crab_dieseases: crabDetails.crabDieseases,
      hard_shell_crabing: crabDetails.hardShellCrabing,
      soft_shell_crabing: crabDetails.softShellCrabing,
      crab_fossil: crabDetails.crabFossil,
      regional_crabbing_info: crabDetails.regionalCrabbingInfo,
      crabing_industry: crabDetails.crabingIndustry,
      internet_links: crabDetails.internetLinks,
      faq: crabDetails.faq,
      books_and_resources: crabDetails.booksAndResources,
      biological_information: crabDetails.biologicalInformation,
      status: crabDetails.status,
      updated: crabDetails.updated,
      updated_by: crabDetails.updated_by
      
    }).where({id: crabDetails.id});
        return await this.findById(crabDetails.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${crabDetails.name} crab_details already exists`, err)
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
        .from(this.TABLE)
        .delete()
        .where({ id: id })
      await trx.commit()
    } catch (error) {
      trx.rollback(error)
      throw error
    }
  }

  private transform(row: any): CrabDetails {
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
      species: row.species,
      identification: row.identification,
      anotomy: row.anotomy,
      lifecycle: row.lifecycle,
      molting: row.molting,
      maling: row.maling,
      spawning: row.spawning,
      crabDieseases: row.crab_dieseases,
      hardShellCrabing: row.hard_shell_crabing,
      softShellCrabing: row.soft_shell_crabing,
      crabFossil: row.crab_fossil,
      regionalCrabbingInfo: row.regional_crabbing_info,
      crabingIndustry: row.crabing_industry,
      internetLinks: row.internet_links,
      faq: row.faq,
      booksAndResources: row.books_and_resources,
      biologicalInformation: row.biological_information,
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated
    }
  }
  
  private transformList(rows: any): CrabDetails[] {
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
        species: row.species,
        identification: row.identification,
        anotomy: row.anotomy,
        lifecycle: row.lifecycle,
        molting: row.molting,
        maling: row.maling,
        spawning: row.spawning,
        crabDieseases: row.crab_dieseases,
        hardShellCrabing: row.hard_shell_crabing,
        softShellCrabing: row.soft_shell_crabing,
        crabFossil: row.crab_fossil,
        regionalCrabbingInfo: row.regional_crabbing_info,
        crabingIndustry: row.crabing_industry,
        internetLinks: row.internet_links,
        faq: row.faq,
        booksAndResources: row.books_and_resources,
        biologicalInformation: row.biological_information,
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
