import { OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
export declare class RedisService implements OnModuleInit, OnModuleDestroy {
    private readonly configService;
    private readonly logger;
    private ioClient;
    private upstashClient;
    constructor(configService: ConfigService);
    onModuleInit(): void;
    onModuleDestroy(): Promise<void>;
    isReady(): boolean;
    get(key: string): Promise<string | null>;
    getJson<T>(key: string): Promise<T | null>;
    set(key: string, value: string, ttlSeconds?: number): Promise<void>;
    setJson(key: string, value: unknown, ttlSeconds?: number): Promise<void>;
    del(key: string): Promise<void>;
    private logCommandFailure;
}
