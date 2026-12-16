import type { WeatherSnapshot } from './recommendation.types.js';
export declare class WeatherService {
    private readonly logger;
    getCurrent(lat: number, lon: number): Promise<WeatherSnapshot | null>;
}
