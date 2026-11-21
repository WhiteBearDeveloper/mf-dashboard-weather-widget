export type City = {
  value: string;
  label: string;
};

export const defaultCity: City = {
  value: "Barnaul",
  label: "Барнаул",
};

export const cities: City[] = [
  defaultCity,
  {
    value: "Novosibirsk",
    label: "Новосибирск",
  },
  {
    value: "Moscow",
    label: "Москва",
  },
];
