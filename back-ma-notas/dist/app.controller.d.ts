import { AppService } from './app.service.js';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getStatus(): {
        readonly name: "ma-reviews-api";
        readonly status: "ok";
    };
    getHealth(): {
        readonly name: "ma-reviews-api";
        readonly status: "ok";
    };
}
