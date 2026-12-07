
import { envs } from '../src/config/envs';
import { Server } from '../src/presentation/server';
import { describe, expect, jest, test } from '@jest/globals';

jest.mock('../src/presentation/server');

describe('should call server with arguments and start', () => {

  test('should work', async () => {

    await import('../src/app');
    
    expect(Server).toHaveBeenCalledTimes(1);
    expect(Server).toHaveBeenCalledWith({
      port: envs.PORT,
      public_path: envs.PUBLIC_PATH,
      routes: expect.any(Function),
    });

    expect(Server.prototype.start).toHaveBeenCalledWith();

  });

});