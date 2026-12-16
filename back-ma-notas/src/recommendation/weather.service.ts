import { Injectable, Logger } from '@nestjs/common';
import type { WeatherSnapshot } from './recommendation.types.js';

type OpenMeteoResponse = {
  current?: {
    temperature_2m?: number;
    weather_code?: number;
    is_day?: number;
  };
};

const WEATHER_CODE_LABELS: Array<[number[], string]> = [
  [[0], 'céu limpo'],
  [[1, 2], 'parcialmente nublado'],
  [[3], 'nublado'],
  [[45, 48], 'neblina'],
  [[51, 53, 55, 56, 57], 'garoa'],
  [[61, 63, 65, 66, 67, 80, 81, 82], 'chuva'],
  [[71, 73, 75, 77, 85, 86], 'neve'],
  [[95, 96, 99], 'tempestade'],
];

function describeWeatherCode(code: number): string {
  const match = WEATHER_CODE_LABELS.find(([codes]) => codes.includes(code));
  return match ? match[1] : 'tempo indefinido';
}

@Injectable()
export class WeatherService {
  private readonly logger = new Logger(WeatherService.name);

  async getCurrent(lat: number, lon: number): Promise<WeatherSnapshot | null> {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`;

    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as OpenMeteoResponse;
      const current = data.current;
      if (
        current?.temperature_2m === undefined ||
        current.weather_code === undefined
      ) {
        return null;
      }

      return {
        temperatureC: Math.round(current.temperature_2m),
        condition: describeWeatherCode(current.weather_code),
        isDay: current.is_day === 1,
      };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Open-Meteo failed: ${message}`);
      return null;
    }
  }
}
