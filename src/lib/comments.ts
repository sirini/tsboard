import type { CommentItem } from "@/types/content"

export type CommentTreeItem = CommentItem & { children: CommentTreeItem[] }

export const buildCommentTree = (comments: CommentItem[]) => {
  const nodes = new Map<number, CommentTreeItem>()
  comments.forEach((item) => nodes.set(item.uid, { ...item, children: [] }))

  const roots: CommentTreeItem[] = []
  nodes.forEach((item) => {
    // replyUid is the thread root. Fall back to it when the direct parent is not in the list.
    const parent = [item.parentUid, item.replyUid]
      .filter((uid) => uid && uid !== item.uid)
      .map((uid) => nodes.get(uid))
      .find(Boolean)
    if (parent) parent.children.push(item)
    else roots.push(item)
  })
  return roots
}
