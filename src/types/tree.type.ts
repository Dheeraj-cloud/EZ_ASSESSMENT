export interface TreeNode {
  id: string;
  name: string;
  parentId: string | null;
  hasChildren: boolean;
  children?: TreeNode[];
  isExpanded?: boolean;
  isLoading?: boolean;
}
