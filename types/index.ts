import { MouseEventHandler } from "react";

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
  city?: string;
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