import { CrabOfTheDay } from '../entities'
import { MySql } from '../lib/database'
import { NotFoundError, ValidationError } from '../errors'
import { crabOfTheDayModel } from '../server/crabOfTheDay/model'

export class CrabOfTheDayRepository {
  private readonly TABLE: string = 'crab_of_the_day'
  private db: MySql

  constructor(db: MySql) {
    this.db = db
  }
  public async findById(id: number): Promise<any> {
    const conn = await this.db.getConnection()
      const row = await conn
        .select('cd.*','c.name  as crab_name', 'c.images  as crab_images','c.description  as crab_description','u.email as updated_by_name ')
        .from('crab_of_the_day as cd')
        .leftJoin('crab_details AS c', 'cd.crab_id', 'c.id')
        .leftJoin('users AS u', 'cd.updated_by', 'u.id')
        .where('cd.id', '=', id)
      .first()
    if (!row) {
      throw new NotFoundError('crab_details does not exist')
    }
    return row;
  }


  public async findAll(): Promise<any> {
    const conn = await this.db.getConnection()
    const row = await conn
        .select('cd.*','c.name  as crab_name', 'c.images  as crab_images','c.description  as crab_description','u.email as updated_by_name ')
        .from('crab_of_the_day as cd')
        .leftJoin('crab_details AS c', 'cd.crab_id', 'c.id')
        .leftJoin('users AS u', 'cd.updated_by', 'u.id');
    if (!row) {
      throw new NotFoundError('No crab_details found')
    }  
    return row;
  }

  public async insert(crabOfTheDay: CrabOfTheDay): Promise<CrabOfTheDay> {
    crabOfTheDay.created = new Date()
    crabOfTheDay.updated = new Date()
    const conn = await this.db.getConnection()
    try{
      const result = await conn.table(this.TABLE).insert({
          crab_id: crabOfTheDay.crabId,
          created: crabOfTheDay.created,
          updated: crabOfTheDay.updated,
          updated_by: crabOfTheDay.updated_by    
      })
      const response:CrabOfTheDay = await this.findById(result[0]);
    return response;

    }catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        throw new ValidationError(` ${crabOfTheDay.id} crab_of_the_day already exists`, err)
      }
      throw err
    }
  }
 public async update(crabOfTheDay: crabOfTheDayModel): Promise<CrabOfTheDay> {
    crabOfTheDay.updated = new Date()
    const conn = await this.db.getConnection()
     try{ 
      console.log("Crab;;;;", crabOfTheDay);
      
      await conn.table(this.TABLE).update({
      crab_id: crabOfTheDay.crab_id,
      updated: crabOfTheDay.updated,
      updated_by: crabOfTheDay.updatedBy    
      
    }).where({id: crabOfTheDay.id});
        return await this.findById(crabOfTheDay.id);
      }catch (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            throw new ValidationError(` ${crabOfTheDay.id} crab_of_the_day already exists`, err)
          }
          throw err
        }
  }
  
}
