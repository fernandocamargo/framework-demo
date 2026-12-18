import { Form } from "react-router";

import { recorderRef } from "@/components/app/routes/products/helpers/recorder";

import { create } from "./helpers/options";

export default ({
  categories,
  className,
  filters: { category, order, q, sort },
  i18n: {
    apply,
    category: { all, label: categoryLabel },
    search: { label: searchLabel, placeholder },
    sort: {
      label: sortLabel,
      price: { asc, desc },
      rating,
      ratingAscending,
      stock,
      stockDescending,
      title,
      titleDescending,
    },
  },
}) => (
  <search
    className={className}
    itemProp="potentialAction"
    itemType="https://schema.org/SearchAction"
    itemScope
  >
    <meta content={q} itemProp="query" />
    <Form
      key={`${category}:${q}:${sort}:${order}`}
      action="/products"
      method="get"
    >
      <label>
        <span data-interim-static="">{searchLabel}</span>
        <input
          ref={recorderRef("products.search")}
          placeholder={placeholder}
          defaultValue={q}
          name="q"
          type="search"
        />
      </label>
      <label>
        <span data-interim-static="">{categoryLabel}</span>
        <select defaultValue={category} name="category">
          <option value="">{all}</option>
          {!!categories.length && (
            <optgroup label={categoryLabel}>{categories.map(create)}</optgroup>
          )}
        </select>
      </label>
      <label>
        <span data-interim-static="">{sortLabel}</span>
        <select defaultValue={`${sort}:${order}`} name="sort">
          <option value="title:asc">{title}</option>
          <option value="title:desc">{titleDescending}</option>
          <option value="price:asc">{asc}</option>
          <option value="price:desc">{desc}</option>
          <option value="rating:desc">{rating}</option>
          <option value="rating:asc">{ratingAscending}</option>
          <option value="stock:asc">{stock}</option>
          <option value="stock:desc">{stockDescending}</option>
        </select>
      </label>
      <button ref={recorderRef("products.applyFilters")} type="submit">
        {apply}
      </button>
    </Form>
  </search>
);
