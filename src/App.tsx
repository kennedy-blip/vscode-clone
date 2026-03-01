import { FileExplorer } from './components/FileExplorer';

function App() {
  return (
    <div className="h-screen w-screen bg-[#1e1e1e] overflow-hidden flex">
      {/* Sidebar / Activity Bar */}
      <div className="w-12 bg-[#333333] flex flex-col items-center py-2 gap-2">
        <button className="p-3 text-white hover:bg-[#2a2d2e] rounded" title="Explorer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.5 0h-9L7 1.5V6H2.5L1 7.5v15.07L2.5 24h12.07L16 22.57V18h4.7l1.3-1.43V4.5L17.5 0zm0 2.12l2.38 2.38H17.5V2.12zm-3 20.38h-12v-15H7v9.07L8.5 18h6v4.5zm6-6h-12v-15H16V6h4.5v10.5z" />
          </svg>
        </button>
        <button className="p-3 text-[#858585] hover:text-white hover:bg-[#2a2d2e] rounded" title="Search">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M15.25 0a8.25 8.25 0 0 0-6.18 13.72L1 22.88l1.12 1.12 8.05-9.12A8.251 8.251 0 1 0 15.25.01V0zm0 15a6.75 6.75 0 1 1 0-13.5 6.75 6.75 0 0 1 0 13.5z" />
          </svg>
        </button>
        <button className="p-3 text-[#858585] hover:text-white hover:bg-[#2a2d2e] rounded" title="Source Control">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M21.007 8.222A3.738 3.738 0 0 0 17.5 5.5a3.73 3.73 0 0 0-3.008 1.528 3.738 3.738 0 0 0-2.992-1.528 3.73 3.73 0 0 0-3.008 1.528A3.738 3.738 0 0 0 5.5 5.5a3.75 3.75 0 0 0-.75 7.428v3.572a3.75 3.75 0 1 0 1.5 0v-3.572a3.738 3.738 0 0 0 2.242-1.528A3.738 3.738 0 0 0 11.5 12.428v4.572a3.75 3.75 0 1 0 1.5 0v-4.572a3.738 3.738 0 0 0 3.008-1.528A3.738 3.738 0 0 0 20.25 12.928v.572a3.75 3.75 0 1 0 1.5 0v-.572a3.738 3.738 0 0 0-.743-4.706zM5.5 10.5a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5zm6 0a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5zm6 0a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5z" />
          </svg>
        </button>
        <button className="p-3 text-[#858585] hover:text-white hover:bg-[#2a2d2e] rounded" title="Extensions">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.5 1.5L15 0h7.5L24 1.5V9l-1.5 1.5H15L13.5 9V1.5zm1.5 0V9h7.5V1.5H15zM0 15l1.5-1.5H9L10.5 15v7.5L9 24H1.5L0 22.5V15zm1.5 0v7.5H9V15H1.5zm0-13.5L0 0h7.5L9 1.5V9L7.5 10.5H0L1.5 9V1.5zm0 0V9h6V1.5h-6zm13.5 12L13.5 12H21l1.5 1.5V21L21 22.5h-7.5L12 21v-7.5l1.5 0zm0 0V21H21v-7.5h-6z" />
          </svg>
        </button>
      </div>
      
      {/* File Explorer Panel */}
      <div className="w-72 min-w-[200px] max-w-[400px] border-r border-[#3c3c3c]">
        <FileExplorer />
      </div>
      
      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col">
        {/* Tabs */}
        <div className="h-9 bg-[#252526] flex items-center border-b border-[#3c3c3c]">
          <div className="flex items-center h-full px-3 bg-[#1e1e1e] text-[#cccccc] text-sm border-t-2 border-[#007fd4]">
            <span>Welcome</span>
            <button className="ml-3 p-0.5 hover:bg-[#3c3c3c] rounded">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                <path d="M8 8.707l3.646 3.647.708-.707L8.707 8l3.647-3.646-.707-.708L8 7.293 4.354 3.646l-.707.708L7.293 8l-3.646 3.646.707.708L8 8.707z" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Editor Content */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center p-8">
            <svg className="mx-auto mb-6 text-[#519aba] opacity-50" width="128" height="128" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 0h-9L7 1.5V6H2.5L1 7.5v15.07L2.5 24h12.07L16 22.57V18h4.7l1.3-1.43V4.5L17.5 0zm0 2.12l2.38 2.38H17.5V2.12zm-3 20.38h-12v-15H7v9.07L8.5 18h6v4.5zm6-6h-12v-15H16V6h4.5v10.5z" />
            </svg>
            <h2 className="text-xl text-[#cccccc] mb-2">VS Code File Explorer</h2>
            <p className="text-[#858585] mb-6">Explore files in the sidebar</p>
            <div className="text-sm text-[#6e7681] space-y-2">
              <p>📁 Click folders to expand/collapse</p>
              <p>🖱️ Click to select, Ctrl+Click to multi-select</p>
              <p>🔄 Shift+Click for range selection</p>
              <p>📋 Right-click for context menu</p>
              <p>✏️ Double-click or F2 to rename</p>
              <p>⌨️ Ctrl+C/X/V for copy/cut/paste</p>
              <p>🗑️ Delete key to remove items</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { App };
