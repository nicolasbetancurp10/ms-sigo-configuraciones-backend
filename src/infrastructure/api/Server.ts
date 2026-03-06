import dotenv from 'dotenv';
import 'module-alias/register';
dotenv.config();
import { application } from './Application';
import { createDependencyContainer } from '@configuration';

class Server {
    public async runServer(): Promise<void> {
        const port = process.env.PORT || 8080;
        try {
            await application.listen({ port: Number(port), host: '0.0.0.0' });
            createDependencyContainer();
        } catch (error) {
            console.error(error);
            await application.close();
        }
    }
}

export default new Server().runServer();
