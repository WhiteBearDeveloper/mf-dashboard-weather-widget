import { create } from "zustand";
import { persist } from "zustand/middleware";
import { cities, type City } from "../data/cities";

type State = {
  location: City;
};

type Action = {
  updateLocation: (location: City) => void;
};

export const useWeatherLocationStore = create<State & Action>()(
  persist(
    set => ({
      location: cities[0],
      updateLocation: location => set(() => ({ location })),
    }),
    {
      name: "weather-storage",
    },
  ),
);
