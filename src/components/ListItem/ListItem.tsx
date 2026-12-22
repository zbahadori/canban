import type { ReactNode } from "react";

import type { ListItemType } from "@/types/list-item.ts";

import styles from "./ListItem.module.css";

type Props = {
  item: ListItemType;
  onClick?: (id: string) => void;
};

export default function ListItem({ item, onClick }: Props): ReactNode {
  return (
    <div className={styles["list-item"]} onClick={() => onClick?.(item.id)}>
      {item.title}
    </div>
  );
}
