import moongose from 'mongoose';

export class Validators {

  static isMongoID( id: string ) {
    return moongose.isValidObjectId(id);
  };

};