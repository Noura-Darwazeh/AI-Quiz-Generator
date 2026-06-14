export default function TextInput({ text, onChange, onGenerate, loading, disabled }) {
  const charCount = text.length;
  const minChars = 50;

  return (
    <section className="card input-section">
      <h2>Paste Your Text</h2>
      <p className="section-desc">
        Paste lecture notes, articles, or any educational content. The AI will
        create understanding-based questions from your text.
      </p>

      <textarea
        className="text-input"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your text here... (minimum 50 characters)"
        rows={10}
        disabled={loading}
      />

      <div className="input-footer">
        <span className={`char-count ${charCount < minChars ? 'warning' : ''}`}>
          {charCount} characters {charCount < minChars && `(need ${minChars - charCount} more)`}
        </span>

        <button
          className="btn btn-primary"
          onClick={onGenerate}
          disabled={disabled || loading || charCount < minChars}
        >
          {loading ? (
            <>
              <span className="spinner" />
              Generating Quiz...
            </>
          ) : (
            'Generate Quiz'
          )}
        </button>
      </div>
    </section>
  );
}
