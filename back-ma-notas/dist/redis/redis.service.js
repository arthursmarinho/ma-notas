var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var RedisService_1;
import { Injectable, Logger, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis } from 'ioredis';
let RedisService = RedisService_1 = class RedisService {
    configService;
    logger = new Logger(RedisService_1.name);
    client = null;
    constructor(configService) {
        this.configService = configService;
    }
    onModuleInit() {
        const redisUrl = this.configService.get('REDIS_URL');
        if (!redisUrl) {
            this.logger.warn('REDIS_URL is not set; Redis cache operations will be no-ops');
            return;
        }
        this.client = new Redis(redisUrl, {
            maxRetriesPerRequest: 3,
            enableOfflineQueue: false,
        });
        this.client.on('connect', () => {
            this.logger.log('Connected to Redis');
        });
        this.client.on('error', (error) => {
            this.logger.error(`Redis error: ${error.message}`);
        });
    }
    async onModuleDestroy() {
        if (!this.client) {
            return;
        }
        await this.client.quit();
        this.client = null;
    }
    isReady() {
        return this.client?.status === 'ready';
    }
    async get(key) {
        if (!this.client || this.client.status !== 'ready') {
            return null;
        }
        try {
            return await this.client.get(key);
        }
        catch (error) {
            this.logCommandFailure('get', error);
            return null;
        }
    }
    async getJson(key) {
        const value = await this.get(key);
        if (!value) {
            return null;
        }
        try {
            return JSON.parse(value);
        }
        catch {
            this.logger.warn(`Failed to parse Redis JSON for key: ${key}`);
            return null;
        }
    }
    async set(key, value, ttlSeconds) {
        if (!this.client || this.client.status !== 'ready') {
            return;
        }
        try {
            if (ttlSeconds !== undefined) {
                await this.client.set(key, value, 'EX', ttlSeconds);
                return;
            }
            await this.client.set(key, value);
        }
        catch (error) {
            this.logCommandFailure('set', error);
        }
    }
    async setJson(key, value, ttlSeconds) {
        await this.set(key, JSON.stringify(value), ttlSeconds);
    }
    async del(key) {
        if (!this.client || this.client.status !== 'ready') {
            return;
        }
        try {
            await this.client.del(key);
        }
        catch (error) {
            this.logCommandFailure('del', error);
        }
    }
    logCommandFailure(command, error) {
        const message = error instanceof Error ? error.message : String(error);
        this.logger.warn(`Redis ${command} failed: ${message}`);
    }
};
RedisService = RedisService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService])
], RedisService);
export { RedisService };
//# sourceMappingURL=redis.service.js.map