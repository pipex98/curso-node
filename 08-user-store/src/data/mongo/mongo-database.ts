import moongose from 'mongoose';

interface Options {
  mongoUrl: string;
  dbName: string;
}

export class MongoDatabase {

  static async connect(options: Options) {
    const { mongoUrl, dbName } = options;

    try {

      moongose.set("strictQuery", false);

      await moongose.connect(mongoUrl, { 
        dbName 
      });

      return true;

    } catch (error) {
      console.log('Mongo connection error');
      throw error;
    };

    
  };

  static async disconnect() {
    await moongose.disconnect();
  }

};