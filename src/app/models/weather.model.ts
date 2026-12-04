export interface CityOption {
  id: string;
  nameEn: string;
  nameZh: string;
  pinyin: string;
  regionZh: string;
  latitude: number;
  longitude: number;
  timezone: string;
}

export interface WeatherConditionInfo {
  code: number;
  labelZh: string;
  pinyin: string;
  labelEn: string;
  icon: string;
  qiNote: string;
}

export interface WeatherState {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  windSpeed: number;
  isDay: boolean;
  condition: WeatherConditionInfo;
  updatedAt: string;
}

export interface OpenMeteoResponse {
  timezone?: string;
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    is_day: number;
  };
}
