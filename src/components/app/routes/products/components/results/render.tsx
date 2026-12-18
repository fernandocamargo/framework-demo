import BulkPriceLink from "@/components/app/routes/products/components/bulk-price-link";
import CreateLink from "@/components/app/routes/products/components/create-link";
import Filters from "@/components/app/routes/products/components/filters";
import { recorderRef } from "@/components/app/routes/products/helpers/recorder";

export default ({
  categories,
  category,
  className,
  filter,
  filters,
  query,
  summary,
  title,
  total,
}) => (
  <>
    <header className={className}>
      <hgroup>
        <h2 data-interim-static="" id="catalogue-title" itemProp="name">
          {title}
        </h2>
        <p>
          <output ref={recorderRef("products.status")}>
            <data itemProp="numberOfItems" value={total}>
              {summary({ category, count: total, filter, q: filters.q })}
            </data>
          </output>
        </p>
      </hgroup>
      <div>
        <CreateLink query={query} /> <BulkPriceLink query={query} />
      </div>
    </header>
    <Filters categories={categories} filters={filters} />
  </>
);
