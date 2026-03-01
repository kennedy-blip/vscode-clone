import React, { useEffect, useRef } from 'react';
import { FileNode } from '../types';

interface ContextMenuProps {
  x: number;
  y: number;
  node: FileNode | null;
  onClose: () => void;
  onNewFile: () => void;
  onNewFolder: () => void;
  onRename: () => void;
  onDelete: () => void;
  onCopy: () => void;
  onCut: () => void;
  onPaste: () => void;
  canPaste: boolean;
}

interface MenuItemProps {
  label: string;
  shortcut?: string;
  onClick: () => void;
  disabled?: boolean;
  divider?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({ label, shortcut, onClick, disabled, divider }) => (
  <>
    <button
      className={`w-full px-3 py-1.5 text-left text-sm flex justify-between items-center
        ${disabled 
          ? 'text-[#6e7681] cursor-not-allowed' 
          : 'text-[#cccccc] hover:bg-[#094771] cursor-pointer'
        } ${divider ? 'border-t border-[#3c3c3c] mt-1 pt-2' : ''}`}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
    >
      <span>{label}</span>
      {shortcut && <span className="text-[#6e7681] text-xs ml-8">{shortcut}</span>}
    </button>
  </>
);

export const ContextMenu: React.FC<ContextMenuProps> = ({
  x,
  y,
  node,
  onClose,
  onNewFile,
  onNewFolder,
  onRename,
  onDelete,
  onCopy,
  onCut,
  onPaste,
  canPaste,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Adjust position to keep menu in viewport
  useEffect(() => {
    if (menuRef.current) {
      const rect = menuRef.current.getBoundingClientRect();
      const windowWidth = window.innerWidth;
      const windowHeight = window.innerHeight;
      
      if (rect.right > windowWidth) {
        menuRef.current.style.left = `${x - rect.width}px`;
      }
      if (rect.bottom > windowHeight) {
        menuRef.current.style.top = `${y - rect.height}px`;
      }
    }
  }, [x, y]);

  return (
    <div
      ref={menuRef}
      className="fixed z-50 min-w-[180px] bg-[#252526] border border-[#454545] rounded shadow-lg py-1"
      style={{ left: x, top: y }}
    >
      {node?.type === 'folder' && (
        <>
          <MenuItem label="New File" shortcut="Ctrl+N" onClick={onNewFile} />
          <MenuItem label="New Folder" onClick={onNewFolder} />
          <div className="h-px bg-[#3c3c3c] my-1" />
        </>
      )}
      
      {node && (
        <>
          <MenuItem label="Copy" shortcut="Ctrl+C" onClick={onCopy} />
          <MenuItem label="Cut" shortcut="Ctrl+X" onClick={onCut} />
        </>
      )}
      
      <MenuItem label="Paste" shortcut="Ctrl+V" onClick={onPaste} disabled={!canPaste} />
      
      {node && (
        <>
          <div className="h-px bg-[#3c3c3c] my-1" />
          <MenuItem label="Rename" shortcut="F2" onClick={onRename} />
          <MenuItem label="Delete" shortcut="Delete" onClick={onDelete} divider />
        </>
      )}
      
      {!node && (
        <>
          <MenuItem label="New File" onClick={onNewFile} />
          <MenuItem label="New Folder" onClick={onNewFolder} />
        </>
      )}
    </div>
  );
};
