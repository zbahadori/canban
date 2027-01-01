import {
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
  type RefObject,
} from "react";

import clsx from "clsx";

import IconButton from "@/components/IconButton/IconButton.tsx";

import MingcuteCloseLine from "@/icons/MingcuteCloseLine.tsx";

import styles from "./modal.module.css";

type Props = ComponentProps<"dialog"> & {
  ref: RefObject<HTMLDialogElement | null>;
  contentClassName?: string;
  heading: string;
};
export default function Modal({
  ref,
  className,
  heading,
  children,
  onClick,
  contentClassName,
  ...otherProps
}: Props): ReactNode {
  const handleDialogClick = (e: MouseEvent<HTMLDialogElement>): void => {
    // console.log("target", e.target);
    // console.log("current target", e.currentTarget);
    if (e.target === e.currentTarget) {
      ref.current?.close();
    }
    onClick?.(e);
  };
  const handleCloseButtonClick = (): void => {
    ref.current?.close();
  };
  return (
    <dialog
      ref={ref}
      className={clsx(styles.modal, className)}
      {...otherProps}
      onClick={handleDialogClick}
    >
      <header>
        <div className="heading">{heading}</div>
        <div className="actions">
          <IconButton onClick={handleCloseButtonClick}>
            <MingcuteCloseLine />
          </IconButton>
        </div>
      </header>
      <main className={contentClassName}>{children}</main>
    </dialog>
  );
}
