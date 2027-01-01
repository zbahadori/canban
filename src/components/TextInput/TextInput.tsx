import {
  type ComponentProps,
  // type HTMLInputTypeAttribute,
  type ReactNode,
  useId,
} from "react";

import clsx from "clsx";

import styles from "./TextInput.module.css";

// type TypeAttribute =
//   | "date"
//   | "datetime-local"
//   | "email"
//   | "month"
//   | "number"
//   | "password"
//   | "search"
//   | "tel"
//   | "text"
//   | "time"
//   | "url"
//   | "week";
type Props = ComponentProps<"input"> & {
  label: string;
  // type?: HTMLInputTypeAttribute;
  // type?: TypeAttribute;
};

export default function TextInput({
  className,
  label,
  ...otherProps
}: Props): ReactNode {
  const id = useId();
  return (
    <div className={clsx(styles["text-input"], className)}>
      <label htmlFor={id}>{label}</label>
      <input id={id} {...otherProps} />
    </div>
  );
}
