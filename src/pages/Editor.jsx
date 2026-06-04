import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

export default function Editor() {
  const editor = useEditor({
    extensions: [StarterKit],
    content: '<p>Use the rich text editor to compose product updates, proposals, and reports.</p>'
  });

  return (
    <main data-testid="editor-page" className="page editor-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">Editor</p>
          <h1>Rich text editor</h1>
        </div>
      </div>
      <div className="editor-card">
        <EditorContent editor={editor} />
      </div>
    </main>
  );
}
