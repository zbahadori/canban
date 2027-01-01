import { type ReactNode, useRef } from "react";

import clsx from "clsx";

import Board from "@/components/Board/Board.tsx";
import Button from "@/components/Button/Button.tsx";
import CreateListItemModal from "@/components/CreateListItemModal/CreateListItemModal.tsx";
import Modal from "@/components/Modal/modal.tsx";

import ActiveItemProvider from "@/providers/ActiveItemProvider.tsx";
import BoardProvider from "@/providers/BoardProvider.tsx";

import styles from "./BoardPage.module.css";

export default function BoardPage(): ReactNode {
  const ref = useRef<HTMLDialogElement>(null);
  const handleOpenButtonClick = (): void => {
    ref.current?.showModal();
  };
  return (
    <BoardProvider>
      <ActiveItemProvider>
        <div className={styles["board-page"]}>
          {/*<Board />*/}
          <Button color="primary" onClick={handleOpenButtonClick}>
            Open
          </Button>
          <CreateListItemModal ref={ref} />
        </div>
      </ActiveItemProvider>
    </BoardProvider>
  );
}
