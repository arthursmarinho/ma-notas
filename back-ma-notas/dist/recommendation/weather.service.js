var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var WeatherService_1;
import { Injectable, Logger } from '@nestjs/common';
const WEATHER_CODE_LABELS = [
    [[0], 'céu limpo'],
    [[1, 2], 'parcialmente nublado'],
    [[3], 'nublado'],
    [[45, 48], 'neblina'],
    [[51, 53, 55, 56, 57], 'garoa'],
    [[61, 63, 65, 66, 67, 80, 81, 82], 'chuva'],
    [[71, 73, 75, 77, 85, 86], 'neve'],
    [[95, 96, 99], 'tempestade'],
];
function describeWeatherCode(code) {
    const match = WEATHER_CODE_LABELS.find(([codes]) => codes.includes(code));
    return match ? match[1] : 'tempo indefinido';
}
let WeatherService = WeatherService_1 = class WeatherService {
    logger = new Logger(WeatherService_1.name);
    async getCurrent(lat, lon) {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = (await response.json());
            const current = data.current;
            if (current?.temperature_2m === undefined ||
                current.weather_code === undefined) {
                return null;
            }
            return {
                temperatureC: Math.round(current.temperature_2m),
                condition: describeWeatherCode(current.weather_code),
                isDay: current.is_day === 1,
            };
        }
        catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            this.logger.warn(`Open-Meteo failed: ${message}`);
            return null;
        }
    }
};
WeatherService = WeatherService_1 = __decorate([
    Injectable()
], WeatherService);
export { WeatherService };
//# sourceMappingURL=weather.service.js.map