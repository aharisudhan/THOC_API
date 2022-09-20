import { CrabOrder } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class CrabOrderRepository {
  private readonly TABLE: string = 'crab_order'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<CrabOrder> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('co.id','co.name', 'co.images', 'co.status','co.description', 'co.created', 'co.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','u.email as updatedBy')
        .from('crab_order as co')
        .leftJoin('super_kingdom AS sk', 'co.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'co.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'co.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'co.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'co.crab_class', 'cc.id')
        .leftJoin('users AS u', 'co.updated_by', 'u.id')
        .where('co.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('order does not exist')
    }
    return this.transform(row)
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('co.id','co.name', 'co.images', 'co.status','co.description', 'co.created', 'co.updated', 'sk.name as superKingdom', 'k.name as kingdom','p.name as phylum','sp.name as subPhylum','cc.name as class','u.email as updatedBy')
        .from('crab_order as co')
        .leftJoin('super_kingdom AS sk', 'co.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'co.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'co.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'co.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'co.crab_class', 'cc.id')
        .leftJoin('users AS u', 'co.updated_by', 'u.id');
      if (!row) {
      throw new NotFoundError('No order found')
    }  
    this.transformList(row);  
    return row;
  }

  public async insert(crabOrder: CrabOrder): Promise<CrabOrder> {
    crabOrder.created = new Date()
    crabOrder.updated = new Date()
    crabOrder.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: crabOrder.name,
          images: crabOrder.images,
          description: crabOrder.description,
          status: crabOrder.status,
          super_kingdom: crabOrder.superKingdom,
          kingdom: crabOrder.kingdom,
          phylum: crabOrder.phylum,
          sub_phylum: crabOrder.subPhylum,
          crab_class: crabOrder.crabClass,
          created: crabOrder.created,
          updated: crabOrder.updated,
          updated_by: crabOrder.updated_by    
      })
      const response:CrabOrder = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${crabOrder.name} order already exists`, err)
      }
      throw err
    }
  }
 public async update(crabOrder: CrabOrder): Promise<CrabOrder> {
    crabOrder.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: crabOrder.name,
      images: crabOrder.images,
      description: crabOrder.description,
      status: crabOrder.status,
      updated: crabOrder.updated,
      updated_by: crabOrder.updated_by, 
      super_kingdom: crabOrder.superKingdom,  
      kingdom: crabOrder.kingdom , 
      phylum: crabOrder.phylum , 
      sub_phylum: crabOrder.subPhylum , 
      crab_class: crabOrder.crabClass , 
    }).where({id: crabOrder.id});
        return await this.findById(crabOrder.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${crabOrder.name} order already exists`, err)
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
              .from('infra_order')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('crab_section')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('super_family')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('family')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('genus')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('species')
              .delete()
              .where({'crab_order':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'crab_order':id});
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

  private transform(row: any): CrabOrder {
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
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): CrabOrder[] {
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
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
