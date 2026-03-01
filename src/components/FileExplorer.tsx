import React, { useState, useCallback, useRef, useEffect } from 'react';
import { FileNode, ContextMenuState, ClipboardState } from '../types';
import { FileTreeItem } from './FileTreeItem';
import { ContextMenu } from './ContextMenu';
import { FolderIcon } from './Icons';

// Sample file tree data
const initialFileTree: FileNode[] = [
  {
    id: '1',
    name: 'src',
    type: 'folder',
    children: [
      {
        id: '1-1',
        name: 'components',
        type: 'folder',
        children: [
          { id: '1-1-1', name: 'Button.tsx', type: 'file' },
          { id: '1-1-2', name: 'Card.tsx', type: 'file' },
          { id: '1-1-3', name: 'Modal.tsx', type: 'file' },
          { id: '1-1-4', name: 'Input.tsx', type: 'file' },
        ],
      },
      {
        id: '1-2',
        name: 'hooks',
        type: 'folder',
        children: [
          { id: '1-2-1', name: 'useAuth.ts', type: 'file' },
          { id: '1-2-2', name: 'useLocalStorage.ts', type: 'file' },
        ],
      },
      {
        id: '1-3',
        name: 'utils',
        type: 'folder',
        children: [
          { id: '1-3-1', name: 'helpers.ts', type: 'file' },
          { id: '1-3-2', name: 'constants.ts', type: 'file' },
          { id: '1-3-3', name: 'api.ts', type: 'file' },
        ],
      },
      {
        id: '1-4',
        name: 'styles',
        type: 'folder',
        children: [
          { id: '1-4-1', name: 'globals.css', type: 'file' },
          { id: '1-4-2', name: 'variables.css', type: 'file' },
        ],
      },
      { id: '1-5', name: 'App.tsx', type: 'file' },
      { id: '1-6', name: 'main.tsx', type: 'file' },
      { id: '1-7', name: 'index.css', type: 'file' },
    ],
  },
  {
    id: '2',
    name: 'public',
    type: 'folder',
    children: [
      { id: '2-1', name: 'favicon.ico', type: 'file' },
      { id: '2-2', name: 'robots.txt', type: 'file' },
      {
        id: '2-3',
        name: 'images',
        type: 'folder',
        children: [
          { id: '2-3-1', name: 'logo.png', type: 'file' },
          { id: '2-3-2', name: 'hero.jpg', type: 'file' },
          { id: '2-3-3', name: 'icon.svg', type: 'file' },
        ],
      },
    ],
  },
  {
    id: '3',
    name: 'docs',
    type: 'folder',
    children: [
      { id: '3-1', name: 'README.md', type: 'file' },
      { id: '3-2', name: 'CHANGELOG.md', type: 'file' },
      { id: '3-3', name: 'CONTRIBUTING.md', type: 'file' },
    ],
  },
  {
    id: '4',
    name: 'config',
    type: 'folder',
    children: [
      { id: '4-1', name: 'jest.config.js', type: 'file' },
      { id: '4-2', name: 'webpack.config.js', type: 'file' },
      { id: '4-3', name: 'babel.config.js', type: 'file' },
    ],
  },
  { id: '5', name: 'package.json', type: 'file' },
  { id: '6', name: 'tsconfig.json', type: 'file' },
  { id: '7', name: 'vite.config.ts', type: 'file' },
  { id: '8', name: '.gitignore', type: 'file' },
  { id: '9', name: '.env', type: 'file' },
  { id: '10', name: 'README.md', type: 'file' },
];

// Helper to find node and its parent path
const findNodeById = (nodes: FileNode[], id: string): FileNode | null => {
  for (const node of nodes) {
    if (node.id === id) return node;
    if (node.children) {
      const found = findNodeById(node.children, id);
      if (found) return found;
    }
  }
  return null;
};

// Get all node IDs in a flat list
const getAllNodeIds = (nodes: FileNode[]): string[] => {
  const ids: string[] = [];
  const traverse = (nodeList: FileNode[]) => {
    for (const node of nodeList) {
      ids.push(node.id);
      if (node.children) traverse(node.children);
    }
  };
  traverse(nodes);
  return ids;
};

// Get ordered IDs for range selection
const getOrderedIds = (nodes: FileNode[]): string[] => {
  const ids: string[] = [];
  const traverse = (nodeList: FileNode[]) => {
    for (const node of nodeList) {
      ids.push(node.id);
      if (node.children) traverse(node.children);
    }
  };
  traverse(nodes);
  return ids;
};

export const FileExplorer: React.FC = () => {
  const [fileTree, setFileTree] = useState<FileNode[]>(initialFileTree);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set(['1', '1-1']));
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [lastSelectedId, setLastSelectedId] = useState<string | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    targetNode: null,
  });
  const [clipboard, setClipboard] = useState<ClipboardState>({ nodes: [], operation: null });
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Collapse all folders initially except the default expanded ones
  useEffect(() => {
    // Keyboard shortcuts
    const handleKeyDown = (e: KeyboardEvent) => {
      if (renamingId) return; // Don't handle shortcuts while renaming

      if (e.key === 'Delete' && selectedIds.size > 0) {
        handleDelete();
      } else if (e.key === 'F2' && selectedIds.size === 1) {
        const id = Array.from(selectedIds)[0];
        setRenamingId(id);
      } else if (e.ctrlKey || e.metaKey) {
        if (e.key === 'c') {
          handleCopy();
        } else if (e.key === 'x') {
          handleCut();
        } else if (e.key === 'v') {
          handlePaste();
        } else if (e.key === 'a') {
          e.preventDefault();
          const allIds = getAllNodeIds(fileTree);
          setSelectedIds(new Set(allIds));
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [selectedIds, renamingId, clipboard, fileTree]);

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const handleSelect = useCallback((id: string, event: React.MouseEvent) => {
    const orderedIds = getOrderedIds(fileTree);
    
    if (event.ctrlKey || event.metaKey) {
      // Toggle selection
      setSelectedIds((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else {
          next.add(id);
        }
        return next;
      });
      setLastSelectedId(id);
    } else if (event.shiftKey && lastSelectedId) {
      // Range selection
      const startIdx = orderedIds.indexOf(lastSelectedId);
      const endIdx = orderedIds.indexOf(id);
      if (startIdx !== -1 && endIdx !== -1) {
        const minIdx = Math.min(startIdx, endIdx);
        const maxIdx = Math.max(startIdx, endIdx);
        const rangeIds = orderedIds.slice(minIdx, maxIdx + 1);
        setSelectedIds((prev) => {
          const next = new Set(prev);
          rangeIds.forEach((rangeId) => next.add(rangeId));
          return next;
        });
      }
    } else {
      // Single selection
      setSelectedIds(new Set([id]));
      setLastSelectedId(id);
    }
  }, [lastSelectedId, fileTree]);

  const handleContextMenu = useCallback((e: React.MouseEvent, node: FileNode | null) => {
    e.preventDefault();
    e.stopPropagation();
    
    // If right-clicking on unselected item, select it
    if (node && !selectedIds.has(node.id)) {
      setSelectedIds(new Set([node.id]));
      setLastSelectedId(node.id);
    }
    
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      targetNode: node,
    });
  }, [selectedIds]);

  const handleContainerContextMenu = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      targetNode: null,
    });
  }, []);

  // Recursive function to update node in tree
  const updateNodeInTree = useCallback((
    nodes: FileNode[],
    id: string,
    updater: (node: FileNode) => FileNode | null
  ): FileNode[] => {
    return nodes
      .map((node) => {
        if (node.id === id) {
          return updater(node);
        }
        if (node.children) {
          return {
            ...node,
            children: updateNodeInTree(node.children, id, updater),
          };
        }
        return node;
      })
      .filter(Boolean) as FileNode[];
  }, []);

  // Recursive function to add node to parent
  const addNodeToTree = useCallback((
    nodes: FileNode[],
    parentId: string | null,
    newNode: FileNode
  ): FileNode[] => {
    if (parentId === null) {
      return [...nodes, newNode];
    }
    
    return nodes.map((node) => {
      if (node.id === parentId && node.type === 'folder') {
        return {
          ...node,
          children: [...(node.children || []), newNode],
        };
      }
      if (node.children) {
        return {
          ...node,
          children: addNodeToTree(node.children, parentId, newNode),
        };
      }
      return node;
    });
  }, []);

  // Recursive function to remove nodes from tree
  const removeNodesFromTree = useCallback((nodes: FileNode[], idsToRemove: Set<string>): FileNode[] => {
    return nodes
      .filter((node) => !idsToRemove.has(node.id))
      .map((node) => {
        if (node.children) {
          return {
            ...node,
            children: removeNodesFromTree(node.children, idsToRemove),
          };
        }
        return node;
      });
  }, []);

  const handleRename = useCallback((id: string, newName: string) => {
    setFileTree((prev) =>
      updateNodeInTree(prev, id, (node) => ({
        ...node,
        name: newName,
      }))
    );
    setRenamingId(null);
  }, [updateNodeInTree]);

  const handleNewFile = useCallback(() => {
    const parentId = contextMenu.targetNode?.type === 'folder' ? contextMenu.targetNode.id : null;
    const newId = `file-${Date.now()}`;
    const newNode: FileNode = {
      id: newId,
      name: 'untitled.txt',
      type: 'file',
    };
    
    setFileTree((prev) => addNodeToTree(prev, parentId, newNode));
    
    if (parentId) {
      setExpandedFolders((prev) => new Set([...prev, parentId]));
    }
    
    setSelectedIds(new Set([newId]));
    setRenamingId(newId);
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, [contextMenu.targetNode, addNodeToTree]);

  const handleNewFolder = useCallback(() => {
    const parentId = contextMenu.targetNode?.type === 'folder' ? contextMenu.targetNode.id : null;
    const newId = `folder-${Date.now()}`;
    const newNode: FileNode = {
      id: newId,
      name: 'new folder',
      type: 'folder',
      children: [],
    };
    
    setFileTree((prev) => addNodeToTree(prev, parentId, newNode));
    
    if (parentId) {
      setExpandedFolders((prev) => new Set([...prev, parentId]));
    }
    
    setSelectedIds(new Set([newId]));
    setRenamingId(newId);
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, [contextMenu.targetNode, addNodeToTree]);

  const handleDelete = useCallback(() => {
    if (selectedIds.size === 0) return;
    
    setFileTree((prev) => removeNodesFromTree(prev, selectedIds));
    setSelectedIds(new Set());
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, [selectedIds, removeNodesFromTree]);

  const handleCopy = useCallback(() => {
    const nodesToCopy: FileNode[] = [];
    selectedIds.forEach((id) => {
      const node = findNodeById(fileTree, id);
      if (node) nodesToCopy.push(node);
    });
    setClipboard({ nodes: nodesToCopy, operation: 'copy' });
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, [selectedIds, fileTree]);

  const handleCut = useCallback(() => {
    const nodesToCut: FileNode[] = [];
    selectedIds.forEach((id) => {
      const node = findNodeById(fileTree, id);
      if (node) nodesToCut.push(node);
    });
    setClipboard({ nodes: nodesToCut, operation: 'cut' });
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, [selectedIds, fileTree]);

  const handlePaste = useCallback(() => {
    if (clipboard.nodes.length === 0 || !clipboard.operation) return;
    
    const targetId = contextMenu.targetNode?.type === 'folder' ? contextMenu.targetNode.id : null;
    
    let newTree = fileTree;
    
    // Add copied nodes
    clipboard.nodes.forEach((node, index) => {
      const newId = `${clipboard.operation}-${Date.now()}-${index}`;
      const newNode: FileNode = {
        ...node,
        id: newId,
        name: node.name,
      };
      newTree = addNodeToTree(newTree, targetId, newNode);
    });
    
    // If cut, remove from original location
    if (clipboard.operation === 'cut') {
      const idsToRemove = new Set(clipboard.nodes.map((n) => n.id));
      newTree = removeNodesFromTree(newTree, idsToRemove);
      setClipboard({ nodes: [], operation: null });
    }
    
    setFileTree(newTree);
    
    if (targetId) {
      setExpandedFolders((prev) => new Set([...prev, targetId]));
    }
    
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, [clipboard, contextMenu.targetNode, fileTree, addNodeToTree, removeNodesFromTree]);

  const handleStartRename = useCallback((id: string) => {
    setRenamingId(id || null);
  }, []);

  const handleCloseContextMenu = useCallback(() => {
    setContextMenu((prev) => ({ ...prev, visible: false }));
  }, []);

  // Focus container to enable keyboard shortcuts
  const handleContainerClick = useCallback(() => {
    containerRef.current?.focus();
  }, []);

  const handleCollapseAll = useCallback(() => {
    setExpandedFolders(new Set());
  }, []);

  const handleExpandAll = useCallback(() => {
    const allFolderIds: string[] = [];
    const traverse = (nodes: FileNode[]) => {
      for (const node of nodes) {
        if (node.type === 'folder') {
          allFolderIds.push(node.id);
          if (node.children) traverse(node.children);
        }
      }
    };
    traverse(fileTree);
    setExpandedFolders(new Set(allFolderIds));
  }, [fileTree]);

  return (
    <div className="h-full flex flex-col bg-[#252526] text-[#cccccc]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 text-xs font-semibold uppercase tracking-wide text-[#bbbbbb] border-b border-[#3c3c3c]">
        <span>Explorer</span>
        <div className="flex items-center gap-1">
          <button
            onClick={handleNewFile}
            className="p-1 hover:bg-[#3c3c3c] rounded"
            title="New File"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M9 1v6h6v2H9v6H7V9H1V7h6V1h2z" />
            </svg>
          </button>
          <button
            onClick={handleNewFolder}
            className="p-1 hover:bg-[#3c3c3c] rounded"
            title="New Folder"
          >
            <FolderIcon size={16} />
          </button>
          <button
            onClick={handleCollapseAll}
            className="p-1 hover:bg-[#3c3c3c] rounded"
            title="Collapse All"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M1 3h14v1H1V3zm0 4h10v1H1V7zm0 4h6v1H1v-1z" />
            </svg>
          </button>
          <button
            onClick={handleExpandAll}
            className="p-1 hover:bg-[#3c3c3c] rounded"
            title="Expand All"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M1 3h14v1H1V3zm0 4h14v1H1V7zm0 4h14v1H1v-1z" />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Project name */}
      <div className="flex items-center px-2 py-1.5 text-sm font-semibold bg-[#2d2d2d]">
        <svg className="mr-1 text-[#519aba]" width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 0L1 3v10l7 3 7-3V3L8 0zm0 1.2l5.5 2.4L8 5.9 2.5 3.6 8 1.2zM2 4.5l5.5 2.4v6.7L2 11.2V4.5zm6.5 9.1V6.9L14 4.5v6.7l-5.5 2.4z" />
        </svg>
        <span>MY-PROJECT</span>
      </div>
      
      {/* File tree */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto outline-none"
        onClick={handleContainerClick}
        onContextMenu={handleContainerContextMenu}
        tabIndex={0}
      >
        {fileTree.map((node) => (
          <FileTreeItem
            key={node.id}
            node={node}
            level={0}
            expandedFolders={expandedFolders}
            selectedIds={selectedIds}
            onToggleExpand={handleToggleExpand}
            onSelect={handleSelect}
            onContextMenu={handleContextMenu}
            onRename={handleRename}
            isRenaming={renamingId}
            onStartRename={handleStartRename}
          />
        ))}
      </div>
      
      {/* Selection info */}
      {selectedIds.size > 0 && (
        <div className="px-3 py-1.5 text-xs text-[#6e7681] border-t border-[#3c3c3c]">
          {selectedIds.size} item{selectedIds.size !== 1 ? 's' : ''} selected
        </div>
      )}
      
      {/* Context menu */}
      {contextMenu.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          node={contextMenu.targetNode}
          onClose={handleCloseContextMenu}
          onNewFile={handleNewFile}
          onNewFolder={handleNewFolder}
          onRename={() => {
            if (contextMenu.targetNode) {
              setRenamingId(contextMenu.targetNode.id);
              setContextMenu((prev) => ({ ...prev, visible: false }));
            }
          }}
          onDelete={handleDelete}
          onCopy={handleCopy}
          onCut={handleCut}
          onPaste={handlePaste}
          canPaste={clipboard.nodes.length > 0}
        />
      )}
    </div>
  );
};
