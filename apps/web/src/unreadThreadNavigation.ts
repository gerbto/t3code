export type UnreadThreadCommand = "thread.unread.next" | "thread.unread.previousInProject";

export function isUnreadThreadCommand(command: string | null): command is UnreadThreadCommand {
  return command === "thread.unread.next" || command === "thread.unread.previousInProject";
}

let navigateUnread: ((command: UnreadThreadCommand) => void) | null = null;

export function registerUnreadThreadNavigation(
  navigate: (command: UnreadThreadCommand) => void,
): () => void {
  navigateUnread = navigate;
  return () => {
    if (navigateUnread === navigate) navigateUnread = null;
  };
}

export function navigateUnreadThread(command: UnreadThreadCommand): void {
  navigateUnread?.(command);
}
