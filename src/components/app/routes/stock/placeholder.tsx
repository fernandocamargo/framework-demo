export default ({ className, i18n: { loading } }) => (
  <article className={className} aria-busy="true" aria-label={loading}>
    <header aria-hidden="true" inert>
      <hgroup>
        <h2>Stock summary headline placeholder</h2>
        <p>Inventory summary description line across categories</p>
      </hgroup>
      <time>Oct 16, 2026</time>
    </header>
    <dl aria-hidden="true" inert>
      <div>
        <dt>Products</dt>
        <dd>194</dd>
      </div>
      <div>
        <dt>Units</dt>
        <dd>9,420</dd>
      </div>
      <div>
        <dt>Value</dt>
        <dd>$148,200</dd>
      </div>
      <div>
        <dt>Low stock</dt>
        <dd>6</dd>
      </div>
      <div>
        <dt>Out</dt>
        <dd>2</dd>
      </div>
    </dl>
    <section aria-hidden="true" inert>
      <h3>Shortest stock</h3>
      <ul>
        <li>
          <span>Product name</span>
          <span>2 left</span>
        </li>
        <li>
          <span>Product name</span>
          <span>4 left</span>
        </li>
        <li>
          <span>Product name</span>
          <span>5 left</span>
        </li>
        <li>
          <span>Product name</span>
          <span>7 left</span>
        </li>
        <li>
          <span>Product name</span>
          <span>9 left</span>
        </li>
      </ul>
    </section>
  </article>
);
