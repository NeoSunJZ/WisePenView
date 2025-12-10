import React from 'react';
import { useCreateBlockNote } from "@blocknote/react";
import { BlockNoteView } from "@blocknote/mantine";
import "@blocknote/mantine/style.css"; 

const ReactEditor = (props) => {
  const { initialContent, onContentChange } = props;

  const editor = useCreateBlockNote({
    initialContent: initialContent ? JSON.parse(initialContent) : undefined,
  });

  const handleChange = () => {
    if (onContentChange && editor) {
      onContentChange(editor.document);
    }
  };

  return (
    <div className="react-editor-wrapper" style={{ height: '100%' }}>
      <BlockNoteView 
        editor={editor} 
        onChange={handleChange} 
        theme="light" 
      />
    </div>
  );
};

export default ReactEditor;