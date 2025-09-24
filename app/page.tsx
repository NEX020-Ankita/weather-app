"use client";

import Image from "next/image";
import NavBar from "./Component/NavBar";
import Container from "./Component/Container";

import { useEffect, useState } from "react";
import axios from "axios";
import {
  QueryClient,
  QueryClientProvider,
  useQuery,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

interface WeatherDetail {
  dt: number;
  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
    humidity: number;
    temp_kf: number;
  };
  weather: {
    id: number;
    main: string;
    description: string;
    icon: string;
  }[];
  clouds: {
    all: number;
  };
  wind: {
    speed: number;
    deg: number;
    gust: number;
  };
  visibility: number;
  pop: number;
  sys: {
    pod: string;
  };
  dt_txt: string;
}

interface WeatherData {
  cod: string;
  message: number;
  cnt: number;
  list: WeatherDetail[];
  city: {
    id: number;
    name: string;
    coord: {
      lat: number;
      lon: number;
    };
    country: string;
    population: number;
    timezone: number;
    sunrise: number;
    sunset: number;
  };
}

function Home() {
  const [place, setPlace] = useState("india");
  const [searchValue, setSearchValue] = useState("");
  const [loadingCity] = useState(false);

  const { isLoading, error, data, refetch } = useQuery<WeatherData>({
    queryKey: ["weatherData", place],
    queryFn: async () => {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${place}&appid=${process.env.NEXT_PUBLIC_API}&cnt=56`
      );
      const data = response.data;
      console.log("data", data);
      return data;
    },
  });

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchValue.trim()) {
      setPlace(searchValue.trim());
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const firstData = data?.list[0];

  console.log("data", data);

  const uniqueDates = [
    ...new Set(
      data?.list.map(
        (entry) => new Date(entry.dt * 1000).toISOString().split("T")[0]
      )
    ),
  ];

  // Filtering data to get the first entry after 6 AM for each unique date
  const firstDataForEachDate = uniqueDates.map((date) => {
    return data?.list.find((entry) => {
      const entryDate = new Date(entry.dt * 1000).toISOString().split("T")[0];
      const entryTime = new Date(entry.dt * 1000).getHours();
      return entryDate === date && entryTime >= 6;
    });
  });

  if (isLoading)
    return (
      <div className="flex items-center min-h-screen justify-center">
        <p className="animate-bounce">Loading...</p>
      </div>
    );
  if (error)
    return (
      <div className="flex items-center min-h-screen justify-center">
        {/* @ts-ignore */}
        <p className="text-red-400">{error.message}</p>
      </div>
    );

  return (
    <div className="flex flex-col gap-4 bg-gray-100 min-h-screen">
      <NavBar
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearch}
        currentLocation={data?.city?.name || place}
      />
      <main className="px-3 max-w-7xl w-full gap-4 mx-auto flex flex-col">
        {/* today */}
        {/* Current Weather */}
        <section className="space-y-4">
          <div>
            <h2 className="flex gap-1 text-2xl items-end">
              <p>Current Weather in {data?.city?.name}</p>
            </h2>
          </div>
          {firstData && (
            <div className="bg-blue-200 rounded-lg p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-bold">
                    {Math.round(firstData.main.temp - 273.15)}°C
                  </h3>
                  <p className="text-gray-600 capitalize">
                    {firstData.weather[0].description}
                  </p>
                  <p className="text-sm text-gray-500">
                    Feels like {Math.round(firstData.main.feels_like - 273.15)}
                    °C
                  </p>
                </div>
                <div className="text-right">
                  <img
                    src={`https://openweathermap.org/img/wn/${firstData.weather[0].icon}@2x.png`}
                    alt={firstData.weather[0].description}
                    className="w-16 h-16"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t">
                <div>
                  <p className="text-sm text-gray-500">Humidity</p>
                  <p className="font-semibold">{firstData.main.humidity}%</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Wind Speed</p>
                  <p className="font-semibold">{firstData.wind.speed} m/s</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Pressure</p>
                  <p className="font-semibold">{firstData.main.pressure} hPa</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Visibility</p>
                  <p className="font-semibold">
                    {firstData.visibility / 1000} km
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* 5-day forecast */}
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">5-Day Forecast</h2>
          <div className="grid gap-4">
            {firstDataForEachDate.slice(0, 5).map((dayData, index) => {
              if (!dayData) return null;
              const date = new Date(dayData.dt * 1000);
              return (
                <div
                  key={dayData.dt}
                  className="bg-yellow-200 rounded-lg p-4 shadow-sm flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold">
                      {index === 0
                        ? "Today"
                        : date.toLocaleDateString("en-US", { weekday: "long" })}
                    </p>
                    <p className="text-sm text-gray-500">
                      {date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="text-sm capitalize text-gray-600">
                      {dayData.weather[0].description}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img
                      src={`https://openweathermap.org/img/wn/${dayData.weather[0].icon}.png`}
                      alt={dayData.weather[0].description}
                      className="w-10 h-10"
                    />
                    <div className="text-right">
                      <p className="font-semibold">
                        {Math.round(dayData.main.temp_max - 273.15)}°
                      </p>
                      <p className="text-sm text-gray-500">
                        {Math.round(dayData.main.temp_min - 273.15)}°
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Home />
    </QueryClientProvider>
  );
}
