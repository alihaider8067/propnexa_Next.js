"use client";
import {CustomButtonProps} from '@/types';

export default function CustomButton({
  title,
  containerStyles = "",
  handleClicked,
  btnType,

}: CustomButtonProps) {
  return (
    <button
     type={btnType ||"button"}
      className={`custom-btn ${containerStyles}`}
      onClick={handleClicked}
    >
      <span className={`flex-1`}>{title}</span>
    </button>
  );
}