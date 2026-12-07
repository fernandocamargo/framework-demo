import messages from "@/components/app/i18n";

export default ({ className }) => (
  <div className={className} aria-busy="true">
    <header>
      <h1>{messages.brand}</h1>
    </header>
    <main aria-label={messages.loading}>
      <output>
        <strong>{messages.loading}</strong>
        {messages.slow}
      </output>
    </main>
    <footer aria-hidden="true" />
  </div>
);
