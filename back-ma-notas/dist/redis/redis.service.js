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
import { Redis as UpstashRedis } from '@upstash/redis';
import { Redis as IoRedis } from 'ioredis';
let RedisService = RedisService_1 = class RedisService {
    configService;
    logger = new Logger(RedisService_1.name);
    ioClient = null;
    upstashClient = null;
    constructor(configService) {
        this.configService = configService;
    }
    onModuleInit() {
        const upstashUrl = this.configService.get('UPSTASH_REDIS_REST_URL');
        const upstashToken = this.configService.get('UPSTASH_REDIS_REST_TOKEN');
        if (upstashUrl && upstashToken) {
            this.upstashClient = new UpstashRedis({
                url: upstashUrl,
                token: upstashToken,
            });
            this.logger.log('Using Upstash Redis REST client');
            return;
        }
        const redisUrl = this.configService.get('REDIS_URL');
        if (!redisUrl) {
            this.logger.warn('REDIS_URL / Upstash REST credentials not set; Redis cache operations will be no-ops');
            return;
        }
        this.ioClient = new IoRedis(redisUrl, {
            maxRetriesPerRequest: 3,
            enableOfflineQueue: false,
        });
        this.ioClient.on('connect', () => {
            this.logger.log('Connected to Redis');
        });
        this.ioClient.on('error', (error) => {
            this.logger.error(`Redis error: ${error.message}`);
        });
    }
    async onModuleDestroy() {
        if (!this.ioClient) {
            return;
        }
        await this.ioClient.quit();
        this.ioClient = null;
    }
    isReady() {
        if (this.upstashClient) {
            return true;
        }
        return this.ioClient?.status === 'ready';
    }
    async get(key) {
        if (this.upstashClient) {
            try {
                const value = await this.upstashClient.get(key);
                if (value === null || value === undefined) {
                    return null;
                }
                return typeof value === 'string' ? value : JSON.stringify(value);
            }
            catch (error) {
                this.logCommandFailure('get', error);
                return null;
            }
        }
        if (!this.ioClient || this.ioClient.status !== 'ready') {
            return null;
        }
        try {
            return await this.ioClient.get(key);
        }
        catch (error) {
            this.logCommandFailure('get', error);
            return null;
        }
    }
    async getJson(key) {
        if (this.upstashClient) {
            try {
                const value = await this.upstashClient.get(key);
                return value ?? null;
            }
            catch (error) {
                this.logCommandFailure('getJson', error);
                return null;
            }
        }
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
        if (this.upstashClient) {
            try {
                if (ttlSeconds !== undefined) {
                    await this.upstashClient.set(key, value, { ex: ttlSeconds });
                    return;
                }
                await this.upstashClient.set(key, value);
            }
            catch (error) {
                this.logCommandFailure('set', error);
            }
            return;
        }
        if (!this.ioClient || this.ioClient.status !== 'ready') {
            return;
        }
        try {
            if (ttlSeconds !== undefined) {
                await this.ioClient.set(key, value, 'EX', ttlSeconds);
                return;
            }
            await this.ioClient.set(key, value);
        }
        catch (error) {
            this.logCommandFailure('set', error);
        }
    }
    async setJson(key, value, ttlSeconds) {
        if (this.upstashClient) {
            try {
                if (ttlSeconds !== undefined) {
                    await this.upstashClient.set(key, value, { ex: ttlSeconds });
                    return;
                }
                await this.upstashClient.set(key, value);
            }
            catch (error) {
                this.logCommandFailure('setJson', error);
            }
            return;
        }
        await this.set(key, JSON.stringify(value), ttlSeconds);
    }
    async del(key) {
        if (this.upstashClient) {
            try {
                await this.upstashClient.del(key);
            }
            catch (error) {
                this.logCommandFailure('del', error);
            }
            return;
        }
        if (!this.ioClient || this.ioClient.status !== 'ready') {
            return;
        }
        try {
            await this.ioClient.del(key);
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