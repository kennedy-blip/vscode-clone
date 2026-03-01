export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  children?: FileNode[];
  extension?: string;
}

export interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  targetNode: FileNode | null;
}

export interface ClipboardState {
  nodes: FileNode[];
  operation: 'copy' | 'cut' | null;
}
