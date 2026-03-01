import React, { useState, useRef, useEffect } from 'react';
import { FileNode } from '../types';
import { FolderIcon, FolderOpenIcon, getFileIcon } from './Icons';

interface FileTreeItemProps {
  node: FileNode;
  level: number;
  expandedFolders: Set<string>;
  selectedIds: Set<string>;
  onToggleExpand: (id: string) => void;
  onSelect: (id: string, event: React.MouseEvent) => void;
  onContextMenu: (e: React.MouseEvent, node: FileNode) => void;
  onRename: (id: string, newName: string) => void;
  isRenaming: string | null;
  onStartRename: (id: string) => void;
}

const ChevronIcon: React.FC<{ expanded: boolean; className?: string }> = ({ expanded, className = '' }) => (
  <svg 
    className={`transition-transform duration-150 ${expanded ? 'rotate-90' : ''} ${className}`}
    width="16" 
    height="16" 
    viewBox="0 0 16 16" 
    fill="currentColor"
  >
    <path d="M6 4l4 4-4 4V4z" />
  </svg>
);

export const FileTreeItem: React.FC<FileTreeItemProps> = ({
  node,
  level,
  expandedFolders,
  selectedIds,
  onToggleExpand,
  onSelect,
  onContextMenu,
  onRename,
  isRenaming,
  onStartRename,
}) => {
  const isExpanded = expandedFolders.has(node.id);
  const isSelected = selectedIds.has(node.id);
  const isFolder = node.type === 'folder';
  const inputRef = useRef<HTMLInputElement>(null);
  
  const [renameValue, setRenameValue] = useState(node.name);

  useEffect(() => {
    if (isRenaming === node.id && inputRef.current) {
      inputRef.current.focus();
      const dotIndex = node.name.lastIndexOf('.');
      if (dotIndex > 0) {
        inputRef.current.setSelectionRange(0, dotIndex);
      } else {
        inputRef.current.select();
      }
    }
  }, [isRenaming, node.id, node.name]);

  useEffect(() => {
    setRenameValue(node.name);
  }, [node.name]);

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isFolder) {
      onToggleExpand(node.id);
    }
    onStartRename(node.id);
  };

  const handleRenameSubmit = () => {
    if (renameValue.trim() && renameValue !== node.name) {
      onRename(node.id, renameValue.trim());
    } else {
      setRenameValue(node.name);
    }
    onStartRename('');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRenameSubmit();
    } else if (e.key === 'Escape') {
      setRenameValue(node.name);
      onStartRename('');
    }
  };

  const FileIcon = getFileIcon(node.name);
  
  const paddingLeft = level * 12 + 8;

  return (
    <div className="select-none">
      <div
        className={`flex items-center h-[22px] pr-2 cursor-pointer group
          ${isSelected 
            ? 'bg-[#094771]' 
            : 'hover:bg-[#2a2d2e]'
          }`}
        style={{ paddingLeft }}
        onClick={(e) => onSelect(node.id, e)}
        onDoubleClick={handleDoubleClick}
        onContextMenu={(e) => onContextMenu(e, node)}
      >
        {isFolder && (
          <span 
            className="flex items-center justify-center w-4 h-4 mr-0.5 opacity-60 hover:opacity-100"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(node.id);
            }}
          >
            <ChevronIcon expanded={isExpanded} />
          </span>
        )}
        
        {!isFolder && <span className="w-4 mr-0.5" />}
        
        <span className="flex-shrink-0 mr-1.5 flex items-center">
          {isFolder ? (
            isExpanded ? (
              <FolderOpenIcon className="text-[#dcb67a]" size={16} />
            ) : (
              <FolderIcon className="text-[dcb67a]" size={16} />
            )
          ) : (
            <FileIcon size={16} />
          )}
        </span>
        
        {isRenaming === node.id ? (
          <input
            ref={inputRef}
            type="text"
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-[#3c3c3c] border border-[#007fd4] text-[#cccccc] text-sm px-1 py-0.5 outline-none rounded min-w-0"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className="text-sm text-[#cccccc] truncate">{node.name}</span>
        )}
      </div>
      
      {isFolder && isExpanded && node.children && (
        <div>
          {node.children.map((child) => (
            <FileTreeItem
              key={child.id}
              node={child}
              level={level + 1}
              expandedFolders={expandedFolders}
              selectedIds={selectedIds}
              onToggleExpand={onToggleExpand}
              onSelect={onSelect}
              onContextMenu={onContextMenu}
              onRename={onRename}
              isRenaming={isRenaming}
              onStartRename={onStartRename}
            />
          ))}
        </div>
      )}
    </div>
  );
};
