import { InfraOrder } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'

export class InfraOrderRepository {
  private readonly TABLE: string = 'infra_order'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }

  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('io.*','sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','sp.name as sub_phylum_name','cc.name as crab_class_name','co.name as crab_order_name','u.email as updated_by_name')
        .from('infra_order as io')
        .leftJoin('super_kingdom AS sk', 'io.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'io.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'io.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'io.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'io.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'io.crab_order', 'co.id')
        .leftJoin('users AS u', 'io.updated_by', 'u.id')
        .where('io.id', '=', id)
      .first()

    if (!row) {
      throw new NotFoundError('infra_order does not exist')
    }
    this.transform(row)
    return row 
  }

  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
      .select('io.*','sk.name as super_kingdom_name', 'k.name as kingdom_name','p.name as phylum_name','sp.name as sub_phylum_name','cc.name as crab_class_name','co.name as crab_order_name','u.email as updated_by_name')
        .from('infra_order as io')
        .leftJoin('super_kingdom AS sk', 'io.super_kingdom', 'sk.id')
        .leftJoin('kingdom AS k', 'io.kingdom', 'k.id')
        .leftJoin('phylum AS p', 'io.phylum', 'p.id')
        .leftJoin('sub_phylum AS sp', 'io.sub_phylum', 'sp.id')
        .leftJoin('crab_class AS cc', 'io.crab_class', 'cc.id')
        .leftJoin('crab_order AS co', 'io.crab_order', 'co.id')
        .leftJoin('users AS u', 'io.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No infra_order found')
    }  
    this.transformList(row);  
    return row;
  }

  public async findBy(superKingdom: number, kingdom: number, phylum:number, subPhylum:number,  crabClass:number,  crabOrder:number): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('p.id', 'p.name')
        .from('infra_order as p')
        .where('p.super_kingdom', '=', superKingdom)
        .where('p.kingdom', '=', kingdom)
        .where('p.phylum', '=', phylum)
        .where('p.sub_phylum', '=', subPhylum)
        .where('p.crab_class', '=', crabClass)
        .where('p.crab_order', '=', crabOrder)
      .first()

    if (!row) {
      throw new NotFoundError('infra order does not exist')
    }
    return row;
  }
  public async insert(infraOrder: InfraOrder): Promise<InfraOrder> {
    infraOrder.created = new Date()
    infraOrder.updated = new Date()
    infraOrder.status = 'active'
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          name: infraOrder.name,
          images: infraOrder.images,
          description: infraOrder.description,
          status: infraOrder.status,
          super_kingdom: infraOrder.superKingdom,
          kingdom: infraOrder.kingdom,
          phylum: infraOrder.phylum,
          sub_phylum: infraOrder.subPhylum,
          crab_class: infraOrder.crabClass,
          crab_order: infraOrder.crabOrder,
          created: infraOrder.created,
          updated: infraOrder.updated,
          updated_by: infraOrder.updated_by    
      })
      const response:InfraOrder = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${infraOrder.name} infra_order already exists`, err)
      }
      throw err
    }
  }
 public async update(infraOrder: InfraOrder): Promise<InfraOrder> {
    infraOrder.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      await conn.table(this.TABLE).update({
      name: infraOrder.name,
      images: infraOrder.images,
      description: infraOrder.description,
      status: infraOrder.status,
      updated: infraOrder.updated,
      updated_by: infraOrder.updated_by, 
      super_kingdom: infraOrder.superKingdom,  
      kingdom: infraOrder.kingdom , 
      phylum: infraOrder.phylum , 
      sub_phylum: infraOrder.subPhylum , 
      crab_class: infraOrder.crabClass , 
      crab_order: infraOrder.crabOrder
    }).where({id: infraOrder.id});
        return await this.findById(infraOrder.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${infraOrder.name} infra_order already exists`, err)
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
              .from('crab_section')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('sub_section')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('super_family')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('family')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('sub_family')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('genus')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('species')
              .delete()
              .where({'infra_order':id});
      await trx
              .from('crab_details')
              .delete()
              .where({'infra_order':id});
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

  private transform(row: any): InfraOrder {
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
      status: row.status,
      images: row.images,
      created: row.created,
      updated: row.updated,
    }
  }
  
  private transformList(rows: any): InfraOrder[] {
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
        images: row.images,
        created: row.created,
        updated: row.updated
      }
    classList.push(obj);
    }
    return classList;
  }
}
