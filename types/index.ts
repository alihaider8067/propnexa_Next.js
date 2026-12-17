import { MouseEventHandler } from "react";
export const CITIES = [
  "Lahore", "Karachi", "Islamabad", "Rawalpindi", "Faisalabad",
  "Multan", "Peshawar", "Quetta", "Sialkot", "Gujranwala",
  "Hyderabad", "Bahawalpur", "Sargodha", "Sukkur", "Abbottabad",
  "Murree", "Okara",
] as const;

export type City = (typeof CITIES)[number];
export interface CustomButtonProps {
  isDisabled?: boolean;
  btnType?: "button" | "submit";
  containerStyles?: string;
  textStyles?: string;
  title: string;
  rightIcon?: string;
  handleClicked?: MouseEventHandler<HTMLButtonElement>;
}
export interface Properties {
  id?: string;
  area?: number;
  city: City;
  room?: number;
  price?: number;
  slug?: string;
  imageUrl?: string;
}
export interface PropertyTableProps {
  properties: Properties[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}