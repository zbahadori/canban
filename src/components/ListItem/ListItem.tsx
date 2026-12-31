import { type MouseEvent, type ReactNode, use } from "react";

import { toast } from "react-toastify";

import clsx from "clsx";

import IconButton from "@/components/IconButton/IconButton.tsx";

import { ActiveItemContext } from "@/context/active-item-contex.ts";
import { BoardContext } from "@/context/board-context.ts";

import MingcuteDelete2Line from "@/icons/MingcuteDelete2Line.tsx";

import type { ListItemType } from "@/types/list-item.ts";

import styles from "./ListItem.module.css";

type Props = {
  listId: string;
  item: ListItemType;
};

export default function ListItem({ listId, item }: Props): ReactNode {
  const { remove } = use(BoardContext); // use is equal useContext
  const { activate, deactivate, activeItemId } = use(ActiveItemContext);

  const handleRemoveButtonClick = (e: MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();

    remove(listId, item.id);
    toast.success("item removed successfully.");

    deactivate();
  };

  const handleListItemClick = (): void => {
    if (item.id === activeItemId) {
      deactivate();
    } else {
      activate(listId, item.id);
    }
  };

  return (
    <div
      className={clsx(
        styles["list-item"],
        item.id === activeItemId && styles.active,
      )}
      onClick={() => handleListItemClick}
    >
      {item.title}
      <IconButton onClick={handleRemoveButtonClick}>
        <MingcuteDelete2Line />
      </IconButton>
    </div>
  );
}
